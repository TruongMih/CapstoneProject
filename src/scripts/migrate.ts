import path from "node:path";
import { pool } from "../lib/db.js";
import fs from 'node:fs';
import { logger } from "../lib/logger.js";


const MIGRATIONS_DIR = path.join(process.cwd(), "migration");

const CREATE_MIGRATIONS_TABLE_SQL = `
CREATE TABLE IF NOT EXISTS migrations (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    executed_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
)
`;

type Migration = {
    name: string
}

async function getExecutedMigrations(): Promise<string[]> {
    const result = await pool.query<Migration>(
        "SELECT name FROM migrations ORDER BY executed_at ASC"
    )
    return result.rows.map((row: Migration) => row.name);
}

function getMigrationFiles(): string[]{
     return fs.readdirSync(MIGRATIONS_DIR).filter((file)=> file.endsWith('.sql')).sort();
}

async function runMigration(fileName: string): Promise<void>{
    const sql = fs.readFileSync(path.join(MIGRATIONS_DIR, fileName), 'utf-8');
    const client = await pool.connect();
    try{
        await client.query('BEGIN');
        await client.query(sql);
        await client.query('INSERT INTO migrations (name) VALUES ($1)', [fileName]);
        await client.query('COMMIT');
        console.log(`Migration ${fileName} executed successfully.`);
    }catch (error){
        await client.query('ROLLBACK');
        console.error(`Error executing migration ${fileName}:`, error);
        throw error;
    }finally{
        client.release();
    }
}

async function migrate(): Promise<void>{
    await pool.query(CREATE_MIGRATIONS_TABLE_SQL);

    const executed = new Set(await getExecutedMigrations());
    const pending = getMigrationFiles().filter((file)=> !executed.has(file));

    if(pending.length === 0){
        console.log("No pending migrations.");
        return;
    }

    for(const fileName of pending){
        await runMigration(fileName);
    }

    logger.info("All pending migrations executed successfully.");

}

migrate().catch((error)=>{
    console.error("Migration failed:", error);
    process.exit(1);
}).finally(()=>{
    pool.end();
});
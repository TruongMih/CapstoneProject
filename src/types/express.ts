import type { TokenPayLoad } from "./user.js";

declare global{
    namespace Express{
        interface Request{
            user?: TokenPayLoad;
        }
    }
}
export{};
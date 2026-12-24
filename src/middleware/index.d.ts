import { JwtPayload } from "jsonwebtoken";

declare global {
  namespace Express {
    interface Request {
        user?: JwtPayload;
        //authentication er somoy je payload ta diye token generate korechi setai
      }
  }
}

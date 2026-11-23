import { Router, Request, Response } from "express";
import { checkSupabaseConnection } from "../service/supabaseHealth";

const router = Router();

router.get("/supabase", async (_req: Request, res: Response) => {
  const result = await checkSupabaseConnection();
  const status = result.ok ? 200 : 500;
  res.status(status).json(result);
});

export default router;
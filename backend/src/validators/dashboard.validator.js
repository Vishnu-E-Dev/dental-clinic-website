import { z } from "zod";

export const dashboardQuerySchema = z.object({
  range: z.enum(["7d", "30d", "90d", "all"]).optional().default("7d"),
});

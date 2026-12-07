import * as dashboardService from "../services/dashboard.service.js";
import { success, fail } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { dashboardQuerySchema } from "../validators/dashboard.validator.js";

export const overview = asyncHandler(async (req, res) => {
  const parsed = dashboardQuerySchema.safeParse(req.query);
  if (!parsed.success) {
    return fail(res, 400, "Invalid query", parsed.error.flatten().fieldErrors);
  }
  const data = await dashboardService.getConsoleDashboard(parsed.data);
  return success(res, data);
});

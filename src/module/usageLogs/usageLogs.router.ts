import { Router } from "express";

import { usagelogController } from "./usageLogs.controller";

const route = Router();

route.post("/usageLogs", usagelogController.createUsageLogs);

export const usageLogsRouter = route;

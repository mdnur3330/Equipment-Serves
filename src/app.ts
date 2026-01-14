import express from "express";
import { userRouter } from "./module/user/user.router";
import { equipmentRouter } from "./module/equipment/equipment.router";
import { usageLogsRouter } from "./module/usageLogs/usageLogs.router";
const app = express();
app.use(express.json());

app.use("/api/v1", userRouter);
app.use("/api/v1", equipmentRouter);
app.use("/api/v1", usageLogsRouter);

export default app;

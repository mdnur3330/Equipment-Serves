import { Router } from "express";
import { equipmentController } from "./equipment.controller";

const route = Router()

route.post("/equipment",equipmentController.createEqupment)


export const equipmentRouter = route;
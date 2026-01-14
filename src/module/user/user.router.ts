import { Router } from "express";
import { userControler } from "./user.controller";

const route = Router()

route.post("/user", userControler.createUser)

export const userRouter = route;
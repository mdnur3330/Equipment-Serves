import { Request, Response } from "express";
import { userServes } from "./user.serves";

const createUser = async (req:Request,res:Response)=>{
    try{
        const {name,email,password,role} = req.body;
        const result = await userServes.createUser(name,email,password,role)
        res.status(201).json({
            success:true,
            message:"successfully created",
            data: result
        })
    }catch(err:any){
        res.status(500).json({
            message:"something went wring",
            data:err.message
        })
    }
}

export const userControler = {
    createUser
}
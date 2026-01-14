import { RequestHandler } from "express";
import { usagelogServes } from "./usageLogs.serves";


const createUsageLogs:RequestHandler = async (req,res)=>{
    try{
        const {userId,equipmentId,purpose,notes} = req.body
        const result = await usagelogServes.createUsageLogs (userId,equipmentId,purpose,notes);
        res.status(201).json({
            success:true,
            message: "successfully created",
            data: result
        })
    }catch(err:any){
        res.status(500).json({
            success:false,
            message :err.message
        })
    }
}

export const usagelogController = {
    createUsageLogs
}
import { RequestHandler } from "express";
import { equipmentServes } from "./equipment.serves";


const createEqupment:RequestHandler = async (req,res)=>{
    try{
        const {name,serialNumber,status,location,metadata} = req.body;
        const result = await equipmentServes.createEquipment(name,serialNumber,status,location,metadata)
        res.status(201).json({
            success: true,
            message: "successfully created",
            data: result
        })
    }catch(err){
        res.status(500).json({
            success: false,
            message: "equpment faild"
        })
    }
}

export const equipmentController = {
    createEqupment
}
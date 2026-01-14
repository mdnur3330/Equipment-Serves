import { EquipmentStatus } from "../../../generated/prisma/enums"
import { prisma } from "../../lib/prisma"

const createEquipment = async (name:string,serialNumber:string,status: EquipmentStatus,location:string,metadata:string)=>{
    console.log(name,serialNumber,location,"akane ase");
    const result = await prisma.equipment.create({
        data:{
            name,
            serialNumber,
            status,
            location,
            metadata
        }
    })
    return result;
}

export const equipmentServes ={
    createEquipment
}
import { Role } from "../../../generated/prisma/enums"
import { prisma } from "../../lib/prisma"

const createUser = async (name:string,email:string,password:string,role:Role)=>{
    const result = await prisma.user.create({
        data:{
            name,
            email,
            password,
            role
        }
    })
    return result
}

export const userServes = {
    createUser
}
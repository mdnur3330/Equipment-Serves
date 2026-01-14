import app from "./app";
import { prisma } from "./lib/prisma"


const port = process.env.PORT || 3000;
async function main (){
    try{
        await prisma.$connect();
        console.log("Connect to the database successfully");

        app.listen(port,()=>{
            console.log(`server is runnig on port ${port}`);
        })
    }catch(err){
        console.log("An error ocureed");
        await prisma.$disconnect();
        process.exit(1)
    }
}
main()
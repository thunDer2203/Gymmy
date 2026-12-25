import Router from "express";
import { prisma } from "../lib/prisma.js";

const router = Router();

router.post("/register",async (req,res)=>{
    const { email, password } = req.body;
    try{
        const user=await prisma.gymOwner.findUnique({
            where:{
                email:email,
            },
        });
        if(user){
            return res.status(400).json({ message: "User already exists" });
        }
    }catch(err){ 
        return res.status(500).json({ message: "Internal server error" });
    }
    
})
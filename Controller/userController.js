import UserModel from "../Model/userModel.js";

export const createUserController = async(req, res)=>{
    try{
        const{names, email,password}=req.body
            const response = await UserModel.createUserModel({names,email,password});
   
        res.status(201).json({
            message: "user has been created",
            userId: response
        })

        }
        catch(err){
            res.status(500).json({error:err.message})
        }
    }
        








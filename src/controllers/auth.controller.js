const userModel=require("../models/user.model");
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");


const register=async(req,res)=>{
    const {username, email,password ,role="user"}=req.body;

    const existingUser=await userModel.findOne({$or:[{username},{email}]});
    if(existingUser){
        return res.status(400).json({message:"Username or Email already exists"});
    }
    const hash=await bcrypt.hash(password,10);
    try{
        const User= await userModel.create({
            username,
            email,
            password:hash,
            role    
        });

        const token=jwt.sign({
            id:User._id,
            role:User.role
        },
             process.env.JWT_SECRET
         );

         res.cookie("token",token);
        res.status(201).json({message:"User created successfully",user:{
            id:User._id,
            username:User.username,
            email:User.email,
            role:User.role
        }});

    }catch(error){
        res.status(500).json({message:"Error creating user"});
    }
}

const login=async(req,res)=>{
    const {email,password}=req.body;

    const user=await userModel.findOne({
        email
    });
    if(!user){
        return res.status(400).json({message:"Invalid email"});
    }

    const isMatch=await bcrypt.compare(password,user.password);
    if(!isMatch){
        return res.status(400).json({message:"Invalid  password"});
    }   

    const token=jwt.sign({
        id:user._id,
        role:user.role
    },
         process.env.JWT_SECRET
     );

    res.cookie("token",token);
    res.status(200).json({message:"Login successful",user:{
        id:user._id,
        username:user.username,
        email:user.email,
        role:user.role
    }});
}

const logout=async(req,res)=>{
    res.clearCookie("token");
    res.status(200).send({message:"You are logged out"});
}

module.exports={register,login,logout};
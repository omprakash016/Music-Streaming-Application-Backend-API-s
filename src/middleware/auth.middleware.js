const JWT=require("jsonwebtoken");
require("dotenv").config();


const roleChecker=async(req,res,next)=>{
    if(!req.cookies || !req.cookies.token){
        return res.status(401).send({message:"token is undefined"});
    }

    const token=req.cookies.token;
    try{
        const decoded=JWT.verify(token,process.env.JWT_SECRET);
        if(!decoded){
            return res.status(401).send({message:"Invalid token"});
        }
        if(decoded.role!="artist"){
            return res.status(401).send({message:"unauthorized"});
        }
        req.user=decoded;
        next();
    }catch(err){
        res.status(400).send({message:"error to verify token",err});
    }
}

const authUser=async(req,res,next)=>{
    if(!req.cookies || !req.cookies.token){
        return res.status(401).send({message:"token is undefined"});
    }

    try{
        const decoded=JWT.verify(req.cookies.token,process.env.JWT_SECRET);
        if(decoded.role!="user"){
            return res.status(401).send({message:"unauthorized"});
        }
        req.user=decoded;
        next();
    }catch(err){
        res.status(400).send({message:"error to verify token",err});
    }
}

module.exports={roleChecker ,authUser};
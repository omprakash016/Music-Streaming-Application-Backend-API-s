const express=require("express");
const authController=require("../controllers/auth.controller");
const validateUser=require("../middleware/validation.middleware")
const router=express.Router();


router.post("/register",validateUser.registerUserValidationRules,authController.register);
router.post("/login",authController.login);
router.post("/logout",authController.logout);

module.exports=router;
const { body ,validationResult}=require('express-validator');

function validateresult(req, res, next){
    const error = validationResult(req);
    if(!error.isEmpty()){
        return res.status(400).json({error: error.array()});
    }

    next();
}
const registerUserValidationRules=[
    body("username")
        .isString()
        .withMessage("Username must be a string")
        .isLength({min:3 , max:20})
        .withMessage("length of userName should be min 3 & max 20"),

    body("email")
        .isEmail()
        .withMessage("Email should be Valid"),
    body("password")
        .isLength({min:6})
        .withMessage("Password must be at least 6 character long"),
    validateresult
]   

module.exports={registerUserValidationRules};
const app=require("./src/app");
const connectDB=require("./src/db/db.js");
require("dotenv").config();
connectDB();
const PORT=process.env.PORT;    

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})
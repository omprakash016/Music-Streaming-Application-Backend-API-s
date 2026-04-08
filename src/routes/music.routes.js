const express=require("express");
const musicController=require("../controllers/music.controller");  
const router=express.Router();
const multer=require('multer');
const authMiddleware=require("../middleware/auth.middleware");
const upload=multer({storage:multer.memoryStorage()});


router.post("/upload",authMiddleware.roleChecker,upload.single("file"),musicController.createMusic);

router.post("/album",authMiddleware.roleChecker,musicController.createAlbum);

router.get("/listenMusic",authMiddleware.authUser,musicController.getMusics);
router.get("/getAlbums",authMiddleware.authUser,musicController.getAlbums);
router.get("/album/:id",authMiddleware.authUser,musicController.getalbumMusic);
module.exports=router;
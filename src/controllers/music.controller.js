const musicModel=require("../models/music.model");
const jwt=require("jsonwebtoken");
const {uploadFile}=require("../service/storage.service");
const albumModel=require("../models/album.js");

const createMusic=async(req,res)=>{

        const {title}=req.body;
        const file=req.file;
         console.log('req.body',req.body);
        console.log('req.file:', req.file);


        if (!file) {
            return res.status(400).json({message: "No file uploaded"});
        }

        const result=await uploadFile(file.buffer.toString('base64'))
        const music=await musicModel.create({
            uri:result.url,
            title,
            artist:req.user.id
        })

        res.status(201).json({message:"Music is Created Successfully",music:{
            id:music._id,
            title:music.title,
            uri:music.uri  ,
            artist:music.artist 
        }});
}

const createAlbum=async(req,res)=>{
        const {title ,musicIds}=req.body;
        const album=await albumModel.create({
            title,
            artist:req.user.id,
            musics:musicIds,
        })
        res.status(201).json({
            message:"Album create Successfully",
            album:{
                id:album._id,
                title:album.title,
                artist:req.user.artist,
                music:album.musics,
            }
        })
}

const getMusics=async(req,res)=>{
    try{
          const musics=await musicModel.find().populate("artist","username").limit(2);
          res.status(201).send({message:"Enjoy your musics" ,musics:musics});

    }catch(err){
        console.log(err);
        res.status(401).send({message:"Error to get musics",err});
    }
}

const getAlbums=async(req,res)=>{
    const albums=await albumModel.find().select("title artist").populate("artist","username email");
    res.status(401).send({message:"----Albums--" ,albums})

}

const getalbumMusic=async(req,res)=>{
    const id =req.params.id
    const albums=await albumModel.findById(id).populate("artist","username").populate("musics");
    res.status(401).send({message:"AlbumMusic" ,albums})

}

module.exports={createMusic ,createAlbum ,getMusics ,getAlbums,getalbumMusic};
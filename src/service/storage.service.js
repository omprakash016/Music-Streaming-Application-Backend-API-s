const imageKit=require("@imagekit/nodejs");
require("dotenv").config();
const ImageKitClient=new imageKit({

    privateKey:process.env.IMAGEKIT_PRIVATE_KEY,

})

async function uploadFile(file){
    const result=await ImageKitClient.files.upload({
        file,
        fileName:"music_"+Date.now(),
        folder:"spotify_music/music"
    })
    return result;
}

module.exports={uploadFile};
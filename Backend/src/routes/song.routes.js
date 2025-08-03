const express = require('express');
const multer = require('multer');
const uploadFile = require('../service/storage.service');
const router = express.Router();
const songModel = require('../model/song.model');

const upload = multer({storage: multer.memoryStorage()});
/*
 title: Create a new song
 artist: Create a new song  
    audio: Create a new song 
*/

router.post('/song',upload.single('audio'),async (req,res)=>{
    console.log(req.body);
    console.log(req.file);
    
    const fileData = await uploadFile(req.file);
    
    const song = await songModel.create({
        title:req.body.title,
        artist:req.body.artist,
        audio:fileData.url,
        mood:req.body.mood
    })

    res.status(201).json({
        message: "Song created successfully",
        song: song
    });
})

router.get('/song',async (req,res)=>{
    const {mood} = req.query;
    if(mood){
        const songs = await songModel.find({mood:mood});
        res.status(200).json({
            message: "Songs fetched successfully",
            songs: songs
        });
    } else {
        const songs = await songModel.find();
        res.status(200).json({
            message: "All songs fetched successfully",
            songs: songs
        });
    }
})

module.exports=router;
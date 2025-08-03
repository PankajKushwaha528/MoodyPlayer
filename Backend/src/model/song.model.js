const mongoose = require('mongoose');

const SongSchema = new mongoose.Schema({
    title:String,
    artist:String,
    audio:String,
    mood:String,
})

const Song = mongoose.model('song',SongSchema);

module.exports=Song;

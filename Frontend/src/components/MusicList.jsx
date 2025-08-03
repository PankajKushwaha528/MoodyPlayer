import React, { useState } from 'react';
import './MusicList.css';
import { IoPlay } from "react-icons/io5";
import { IoPause } from "react-icons/io5";
const MusicList = ({ songs }) => {
  const [isPlaying, setIsPlaying] = useState(null); // track which index is playing

  const handlePlayPause = (index) => {
    if (isPlaying === index) {
      setIsPlaying(null); // pause if already playing
    } else {
      setIsPlaying(index); // play new one
    }
  };

  return (
    <div className="music-list">
      <h2>Music List According to Mood</h2>

      {songs && songs.length > 0 ? (
        songs.map((item, index) => (
          <div key={index} className="song-item">
            <div className="title">
              <h3>{item.title}</h3>
              <p>{item.artist}</p>
            </div>

            <div className="play-pause-btn">
              {isPlaying === index && (
                <audio src={item.audio} controls autoPlay 
                style ={{display:'none'} }/>
              )}
              <button onClick={() => handlePlayPause(index)}  className={`play-btn ${isPlaying === index ? 'playing' : ''}`}>
                {isPlaying === index ? (
                  <IoPause />
                ) : (
                  <IoPlay />
                )}
              </button>
            </div>
          </div>
        ))
      ) : (
        <p>No songs available. Try detecting a mood first.</p>
      )}
    </div>
  );
};

export default MusicList;

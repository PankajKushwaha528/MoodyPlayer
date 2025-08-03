import React, { useState } from 'react'
import './App.css'
import FaceDetector from './components/FaceDetector'
import MusicList from './components/MusicList'

const App = () => {

   const [songs, setsongs] = useState([

    ])
  return (
    <div className='main-container'>
      <h1 className='header'>🎶MoodyPlayer</h1>
      <FaceDetector setSongs={setsongs}/>
      <MusicList songs={songs}/>
    </div>
  )
}

export default App;
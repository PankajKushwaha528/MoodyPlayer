import React, { useRef, useEffect, useState } from "react";
import * as faceapi from "face-api.js";
import "./FaceDetector.css";
import axios from "axios";

export default function FaceExpressionDetector({ setSongs }) {
  const videoRef = useRef();
  const [expression, setExpression] = useState(""); // ✅ Define state to hold mood

  const loadModels = async () => {
    await Promise.all([
      faceapi.nets.tinyFaceDetector.loadFromUri("/models"),
      faceapi.nets.faceExpressionNet.loadFromUri("/models"),
    ]);
  };

  const startVideo = () => {
    navigator.mediaDevices
      .getUserMedia({ video: {} })
      .then((stream) => {
        videoRef.current.srcObject = stream;
      })
      .catch((err) => console.error("Error:", err));
  };

  const detectExpression = async () => {
    if (!videoRef.current) return;

    const detections = await faceapi
      .detectSingleFace(
        videoRef.current,
        new faceapi.TinyFaceDetectorOptions()
      )
      .withFaceExpressions();

    if (!detections) {
      console.log("No face detected");
      return;
    }

    let mostProableExpression = 0;
    let _expression = '';

    for (const exp of Object.keys(detections.expressions)) {
      if (detections.expressions[exp] > mostProableExpression) {
        mostProableExpression = detections.expressions[exp];
        _expression = exp;
      }
    }

    console.log("Detected Mood:", _expression);
    setExpression(_expression); // ✅ Update expression on UI

    axios.get(`http://localhost:3000/song?mood=${_expression}`)
      .then(response => {
        console.log("Songs fetched:", response.data);
        setSongs(response.data.songs);
      })
      .catch(error => {
        console.error("Error fetching songs:", error);
      });

     
  };

  useEffect(() => {
    loadModels().then(startVideo);
  }, []);

  return (
    <div className="hero-section">
      <video className="video" ref={videoRef} autoPlay muted />
      <div className="right-div">
        <button className="btn" onClick={detectExpression}>Find Mood</button>
        <h2 className="mood-text">Mood: {expression}</h2>
      </div>
    </div>
  );
};

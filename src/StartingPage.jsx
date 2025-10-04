import React, { useState } from "react";

import titleLogo from './assets/titlelogo.png';
import mikren from './assets/mikren.png';
import levai from './assets/levai.png';

function StartingPage(){
    const [visible, setVisible] = useState(true);
  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-900 text-white relative">
      {visible && (
        <>
          <div className="starting-page h-72 w-72 m-4"><img src={titleLogo} alt="Starting Page" /></div>
          <div className="start-button-container mb-4 bg-blue-800 hover:bg-blue-900 text-white font-bold rounded h-12 w-40 flex items-center justify-center mb-9">
            <button className="start-button" onClick={() => setVisible(false)}>Start Game</button>
          </div>
          <div className="instructions">
            <p>Instructions: Flip the cards to find matching AOT characters!</p>
          </div>
          <div className="character-images absolute bottom-10 right-10 flex space-x-4">
            <img src={mikren} alt="Mikren" className="h-40 w-40 m-2" />
          </div>
          <div className="character-images absolute bottom-10 left-10 flex space-x-4">
            <img src={levai} alt="Levai" className="h-40 w-40 m-2" />
          </div>
        </>
      )}
    </div>
  );
};

export default StartingPage;
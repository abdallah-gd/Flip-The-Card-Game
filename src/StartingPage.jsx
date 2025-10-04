import titleLogo from './assets/titlelogo.png';

function StartingPage(){
  return(
    <div className="flex justify-center flex-col items-center  bg-gray-900 text-white p-6">
      <div className="starting-page h-64 w-64 m-4"><img src={titleLogo} alt="Starting Page" /></div>
      <div className="start-button-container mb-4 bg-blue-800 hover:bg-blue-900 text-white font-bold py-2 px-4 rounded">
        <button className="start-button">Start Game</button>
      </div>
      <div className="instructions">
        <p>Instructions: Flip the cards to find matching pairs!</p>
      </div>

    </div>
  );
};

export default StartingPage;
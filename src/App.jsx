import { useState } from 'react'
import './App.css'
import DifficultyToggleSwitch from "./components/Difficulty_ToggleSwitch";
import ImageToggleSwitch from "./components/Image_ToggleSwitch";
import GameBoard from "./Game/GameBoard";
import EndScreen from "./EndScreen";

function App() {
  const [gameState, setGameState] = useState("welcome"); // welcome/playing/end
  const [gameOutcome, setGameOutcome] = useState(null); // success/fail
  const [isAdvancedDifficulty, setIsAdvancedDifficulty] = useState(false); // beginner by default
  const [isPlantCardType, setIsPlantCardType] = useState(false); // animal by default

  const handleDifficultyChange = () => {
    setIsAdvancedDifficulty(prev => !prev);
  };

  const handleCardTypeChange = () => {
    setIsPlantCardType(prev => !prev);
  };

  const handleLetsGoClick = () => {
    setGameState("playing");
  };

  const handleGameEnd = (outcome) => {
    setGameOutcome(outcome);
    setGameState("end");
  };

  const handleGoHome = () => {
    setGameState("welcome");
    setGameOutcome(null);
  };

  const handleRetry = () => {
    setGameState("playing");
    setGameOutcome(null);
  };

  if (gameState === "playing") {
    return (
      <GameBoard 
        difficulty={isAdvancedDifficulty ? "Advanced" : "Beginner"}
        cardType={isPlantCardType ? "Plant" : "Animal"}
        onGameEnd={handleGameEnd}
        onGoHome={handleGoHome}
      />
    );
  }

  if (gameState === "end") {
    return (
      <EndScreen
        outcome={gameOutcome}
        onGoHome={handleGoHome}
        onRetry={handleRetry}
      />
    );
  }

  return (
    <div className="App">
        <div className="welcome-container">
          <div className="welcome-column">
            <img src="/images/Logo.png" alt="Logo" className="welcome-logo" style={{ paddingTop: '15vh' }}/>
            <h1 className="welcome-text">The card-matching memory game for all!</h1>
            <button className="welcome-button" onClick={handleLetsGoClick}>
              <img src="/images/play-icon.png" alt="Play button" className="btn-icon" />
              Let's Go!
            </button>
          </div>
          <div className="welcome-column">
            <h1 className="welcome-text" style={{ paddingTop: '15vh' }}>Select your difficulty:</h1>
            <DifficultyToggleSwitch label="Difficulty" checked={!isAdvancedDifficulty} onChange={handleDifficultyChange} />
            <h1 className="welcome-text" style={{ paddingTop: '10vh' }}>Select a card type:</h1>
            <ImageToggleSwitch label="Image" checked={!isPlantCardType} onChange={handleCardTypeChange} />
          </div>
        </div>
      </div>
  )
}

export default App

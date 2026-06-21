import React, { useState, useEffect, useCallback } from "react";
import { beginnerPlantCards, beginnerAnimalCards, advancedPlantCards, advancedAnimalCards } from './CardData';
import Card from "./Card";
import '../App.css';

function GameBoard({ difficulty, cardType, onGameEnd, onGoHome }) {
    const isAdvanced = difficulty === 'Advanced';
    const targetPairs = isAdvanced ? 15 : 6;
    const initialTime = 180; // 3min

    const currentCardData = (difficulty === 'Beginner' && cardType === 'Plant') ? beginnerPlantCards : 
        (difficulty === 'Beginner' && cardType === 'Animal') ? beginnerAnimalCards : 
        (difficulty === 'Advanced' && cardType === 'Plant') ? advancedPlantCards :
        (difficulty === 'Advanced' && cardType === 'Animal') ? advancedAnimalCards : beginnerPlantCards; //default
    
    const [cardsArray, setCardsArray] = useState([]); 
    const [moves, setMoves] = useState(0);
    const [firstCard, setFirstCard] = useState(null);
    const [secondCard, setSecondCard] = useState(null);
    const [stopFlip, setStopFlip] = useState(false); 
    const [won, setWon] = useState(0);
    const [timeLeft, setTimeLeft] = useState(initialTime);
    const [timerActive, setTimerActive] = useState(false);

    // New Game
    const NewGame = useCallback(() => {
        const resetCards = currentCardData.map(card => ({ ...card, matched: false }));
        const randomOrderArray = resetCards.sort(() => 0.5 - Math.random());
        setCardsArray(randomOrderArray);
        setMoves(0);
        setFirstCard(null);
        setSecondCard(null);
        setWon(0);
        
        if (isAdvanced) {
            setTimeLeft(initialTime);
            setTimerActive(true);
        }
    }, [currentCardData, isAdvanced]);

    // Timer 
    useEffect(() => {
        let interval = null;
        if (isAdvanced && timerActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft(time => time - 1);
            }, 1000);
        } else if (isAdvanced && timeLeft === 0 && timerActive) {
            setTimerActive(false);
            if (onGameEnd) onGameEnd("fail");
        }
        return () => clearInterval(interval);
    }, [isAdvanced, timerActive, timeLeft, onGameEnd]);

    function handleSelectedCards(item) {
        if (stopFlip) return;
        if (firstCard !== null && firstCard.id !== item.id) {
            setSecondCard(item);
        } else if (!firstCard) {
            setFirstCard(item);
        }
    }

    useEffect(() => {
        if (firstCard && secondCard) {
            setStopFlip(true);
            if (firstCard.name === secondCard.name) {
                setCardsArray((prevArray) => {
                    return prevArray.map((unit) => {
                        if (unit.name === firstCard.name) {
                            return { ...unit, matched: true };
                        } else {
                            return unit;
                        }
                    });
                });
                
                const newWonCount = won + 1;
                setWon(newWonCount);
                
                if (newWonCount === targetPairs) {
                    setTimerActive(false);
                    setTimeout(() => {
                        if (onGameEnd) onGameEnd("success");
                    }, 500);
                }
                removeSelection();
            } else {
                setTimeout(() => {
                    removeSelection();
                }, 1000);
            }
        }
    }, [firstCard, secondCard]);

    function removeSelection() {
        setFirstCard(null);
        setSecondCard(null);
        setStopFlip(false);
        setMoves((prevValue) => prevValue + 1);
    }

    // Start
    useEffect(() => {
        NewGame();
    }, [NewGame]);

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    return (
        <>
            <div className="header-bar">
                <div className="header-inner">
                    <div className="header-left">
                        <img src="/images/Logo.png" alt="Logo" className="welcome-logo" />
                        
                        <button className="icon-btn home-btn" onClick={onGoHome}>
                            <img src="/images/home-icon.png" alt="Cartoon house" className="btn-icon" />
                            Home
                        </button>
                        <button className="icon-btn reset-btn" onClick={NewGame}>
                            <img src="/images/retry-icon.png" alt="Retry arrow" className="btn-icon" />
                            Reset
                        </button>
                    
                        {isAdvanced && (
                            <div className={`timer ${timeLeft <= 30 ? 'timer-danger' : ''}`}>
                                {formatTime(timeLeft)}
                            </div>
                        )}
                    </div>
                </div>
            </div>
            
            <div className="container">
            

            <div className={`board ${isAdvanced ? 'board-advanced' : 'board-beginner'}`}>
                {
                    cardsArray.map((item) => (
                        <Card
                            item={item}
                            key={item.id}
                            handleSelectedCards={handleSelectedCards}
                            toggled={
                                item === firstCard ||
                                item === secondCard ||
                                item.matched === true
                            }
                            stopflip={stopFlip}
                        />
                    ))
                }
            </div>
        </div>
        </>
    );
}

export default GameBoard;
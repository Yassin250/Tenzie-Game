import React from 'react'
import Die from './components/die.jsx';
import Confetti from 'react-confetti';
import { nanoid } from 'nanoid';
import './App.css'

function App() {
  const [dice, setDice] = React.useState(generateAllNewDice())
  const [showCongrats, setShowCongrats] = React.useState(false);





  const gameWon = dice.every(die => die.isHeld) &&
    dice.every(die => die.value === dice[0].value);

  React.useEffect(() => {
    if (gameWon)
      setShowCongrats(true);

  }, [gameWon])



  function generateAllNewDice() {
    const newDice = [];
    for (let i = 0; i < 10; i++) {

      const rand = ({
        value: Math.ceil(Math.random() * 6),
        isHeld: false,
        id: nanoid()
      })
      newDice.push(rand);
    }
    return newDice
  }

  const diceElements = dice.map(dieObje => <Die
    key={dieObje.id}
    value={dieObje.value}
    isHeld={dieObje.isHeld}
    hold={hold}
    id={dieObje.id} />)

  function rollDice() {
    if (gameWon) {
      setDice(generateAllNewDice());
      setShowCongrats(false);
    } else {

      setDice(prevDice =>
        prevDice.map(die =>
          die.isHeld
            ? die
            : { ...die, value: Math.ceil(Math.random() * 6) }
        )
      )
    }

  }

  function hold(id) {
    setDice(prevDice =>
      prevDice.map(die =>
        die.id === id
          ? { ...die, isHeld: !die.isHeld } : die

      ))

  }

  return (
    <>
      {gameWon && <Confetti />}
      <main>
        <h1 className='title'>Tenzies</h1>
        <p className='instructions'>Roll untill all dice are the same.click each die to freeze it at it's current value between rolls. </p>
        <div className='dice-container'>
          {diceElements}
        </div>
        {showCongrats && (
          <div className='congrats-message'>
            🎉 Congratulations! You completed the game! 🎉
          </div>
        )}
        <button className='roll-dice' onClick={rollDice}>{gameWon ? "New Game" : "Roll"}</button>
      </main>




    </>



  )
}

export default App

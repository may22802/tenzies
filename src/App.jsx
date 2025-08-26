import { useEffect, useRef, useState } from "react"
import Die from "./Die"
import { nanoid } from "nanoid"
import ReactConfetti from "react-confetti"

function App() {

  const [dies, setDies] = useState(() => generateAllNewDice())

  const gameWon = dies.every(die => die.isHeld === true && die.value === dies[0].value)

  function generateAllNewDice() {
    console.log('generate 10 dice')
    return new Array(10)
      .fill(0)
      .map(() => (
        {
          value: Math.ceil(Math.random() * 6),
          isHeld: false,
          id: nanoid()
        }
      )
      )
  }


  function hold(id) {
    setDies(prevDie => (
      prevDie.map(die => (
        die.id === id ? { ...die, isHeld: !die.isHeld } : die
      ))
    ))
  }

  const diesElements = dies.map((die) => (
    <Die key={die.id} value={die.value} isHeld={die.isHeld} hold={() => hold(die.id)} />
  ))

  function handleRoll() {
    if (gameWon) {
      setDies(() => generateAllNewDice())
    }
    setDies(prevDie => (
      prevDie.map(die => (
        die.isHeld ? die : { ...die, value: Math.ceil(Math.random() * 6) }
      ))
    ))
  }

  const newGameBtn = useRef(null)

  useEffect(() => {
    if (gameWon && newGameBtn.current) {
      newGameBtn.current.focus()
    }
  }, [gameWon])

  return (
    <>
      <main>
        {gameWon && <ReactConfetti />}
        <h1 className="title">Tenzies</h1>
        <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
        <div className="dies-container">
          {diesElements}
        </div>
        <button ref={newGameBtn} className="roll-btn" onClick={handleRoll}>{gameWon ? 'New Game' : 'Roll'}</button>
      </main>
    </>
  )
}

export default App

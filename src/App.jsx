import { useState } from 'react'
import Board from './Componenents/Board'
import Title from './Componenents/Title'
import Menu from './Componenents/Menu'
import SidePanel from './Componenents/SidePanle'

function App() {

  var boardDimentions = [7,7]
  var penelty = 50

  const generateMatrix = (rows,cols) => {
    const newMatrix = Array.from({ length: rows }, () => Array(cols).fill({letter:'',state:"empty"}))
    const randomNumber = (max) => Math.floor(Math.random() * max);
    for(var i = 0; i< 25; i++)
    {
      const letter = String.fromCharCode(randomNumber(26) + 97)
      newMatrix[randomNumber(rows)][randomNumber(cols)] = {letter,state:"active"}
    }
    
    return newMatrix
}
    

  const resetMatrix = () => { setMatrix(generateMatrix(...boardDimentions)) }
  
  const [matrix, setMatrix] = useState(generateMatrix(...boardDimentions))
  const [score, setScore] = useState(0)
  const [best, setBest] = useState(() => {
    return Number(localStorage.getItem("best")) || 0
  });
  const [mode, setMode] = useState(0)

  const addScore = (value) => 
  {
      const newScore = score + value*20
      setScore(newScore)
      if(newScore > best)
          setBest(newScore)
          localStorage.setItem("best", newScore)
  }

  const penelizeScore = () => {score >penelty ? setScore(score-penelty) : setScore(0) }

  const [showMobileHelp,setShowMobileHelp] = useState(false)

  return (
    <>
      <Title />
      <div className="board-container">
        <Board matrixState = {[matrix, setMatrix]} addScore = {addScore}  />
        <SidePanel modeState = {[mode, setMode]} best = {best} showHelp = {showMobileHelp} /> 
      </div> 
      <Menu score = {score} restart = {()=>{resetMatrix(); setScore(0)}} next = {()=>{resetMatrix(); penelizeScore() }} help = {()=>{setShowMobileHelp(!showMobileHelp)}}/>
    </>
  )
}

export default App











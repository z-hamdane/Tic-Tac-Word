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
  const [score2, setScore2] = useState(0)
  const [best, setBest] = useState(() => {
    return Number(localStorage.getItem("best")) || 0
  });
  const [mode, setMode] = useState(0)

  const changeMode = (x) =>
  {
    setMode(x)
    setScore(0)
    setScore2(0)
    resetMatrix()
  }

  const addScore = (value, turn) => 
  {
      
      const weighted = 20*value
      if(mode == 1 && turn % 2 == 0)
      {
        setScore2(score2 + weighted)
        return
      }
      const newScore = score + weighted
      setScore(newScore)
      if(mode == 0 && newScore > best)
      {
        setBest(newScore)
        localStorage.setItem("best", newScore)
      }
          
  }

  //score gets penelized when the board is reset on a continue
  const penelizeScore = () => {
    score > penelty
      ? setScore(score - penelty)
      : setScore(0);

    mode == 1 && score2 > penelty
      ? setScore2(score2 - penelty)
      : setScore2(0)
  }

  const [showMobileHelp,setShowMobileHelp] = useState(false)

  return (
    <>
      <Title />
      <div className="board-container">
        <Board matrixState = {[matrix, setMatrix]} addScore = {addScore} mode = {mode} />
        <SidePanel modeState = {[mode, changeMode]} best = {best} showHelp = {showMobileHelp} /> 
      </div> 
      <Menu score = {score} restart = {()=>{resetMatrix(); setScore(0); setScore2(0)}} next = {()=>{resetMatrix(); penelizeScore() }} help = {()=>{setShowMobileHelp(!showMobileHelp)}} score2 = {mode == 0? null : score2} />
    </>
  )
}

export default App











import { useEffect, useState } from "react";
import Keybord from "./Keyboard";
import { extractWords,findWord } from "../wordLogic";

const Board = (props) => {

    const [listening, setListening] = useState(null)
    const [matrix, setMatrix] = props.matrixState  
    const [turn, setTurn] = useState(0)
    

    //reset the turn counter on mode switch
    useEffect(()=>
    {
        setTurn(0)
    },[props.mode])


    //triggers substring extraction (horizontally, vertically and diagonaly) when a letter is entered then triggers word search in the dictionary
    useEffect( () =>
    {   
        if(!listening)
            return
        
        const [rowIndex, colIndex] = listening
        
        const diff = rowIndex-colIndex

        const rowArray = matrix[rowIndex]
        const wordlist = extractWords(rowArray, colIndex,"row")


        const colArray = matrix.map((row)=>row[colIndex])
        wordlist.push(...extractWords(colArray, rowIndex,"col"))

        const diagArray = matrix.map((row, i) => row[i - diff]).filter(value => value !== undefined)
        wordlist.push(...extractWords(diagArray, diff >= 0 ? colIndex : rowIndex,"diag"))
        wordlist.sort((a, b) => b[0].length - a[0].length)

        findWord(wordlist,validateWord)

        setListening(null)

    }, [matrix])


    //creates an input event listener when a cell is selected
    useEffect(
        ()=>
        {
            const handleInput = (e) =>
            {
                if (listening && /^[a-z]$/i.test(e.key)) {
                    updateCell(e.key.toLowerCase())
                    window.removeEventListener("keydown", handleInput)
                }
            }

            if (listening){
            window.addEventListener("keydown", handleInput)
            return () => window.removeEventListener("keydown", handleInput)
            }
        },
        [listening])
    
    //hilights a valid word in the board (by flaging each cell constituting it) and triggers score incrementation
    const validateWord = (word) => {
        const usedList = []

        let axisPath = null 

        props.addScore(word[0].length, turn)

        switch (word[2]) {
            case "row":
                axisPath = (i) => [listening[0],word[1]+i]
                break
            case "col":
                axisPath = (i) => [word[1]+i,listening[1]]
                break
            case "diag":
                const diff = listening[0]-listening[1]
                axisPath = (i) => {
                    const known = word[1]+i
                    return diff >= 0 ? [diff+known,known] : [known,known-diff]
                }
                break
        }
        if (!axisPath) return

        let i = 0
        while ( i < word[0].length){
            usedList.push(axisPath(i))
            i++
        } 
        setMatrix(
            prev => {
            const newMatrix = [...prev]
            for(const used of usedList)
            newMatrix[used[0]][used[1]].state = "used"
            return newMatrix
        })
    }


    //updates a cell's content on input
    const updateCell = (letter) => {
        const [rowIndex,colIndex] = listening
        setMatrix(prev => {
            const newMatrix = [...prev]
            newMatrix[rowIndex] = [...newMatrix[rowIndex]]
            newMatrix[rowIndex][colIndex] = {letter,state:"active"}
            return newMatrix
        });
        setTurn(turn+1)
    }
    

    return ( 
        <>
        <div className="board">
            {matrix?.map((row,rowIndex) => (
                <div key={rowIndex} className="board-row">
                    {row.map((cell,colIndex)=>
                    (
                        <button className="board-cell" key={colIndex} data-state= {cell.state} data-player= {props.mode == 1 && "P"+(turn%2+1)} onClick={()=>{cell.state == "active" || setListening([rowIndex,colIndex])}}> 
                            {cell.letter.toUpperCase()} 
                        </button>
                    )
                    )}
                </div>)
            )}
        </div> 
        <Keybord isDisplayed={Boolean(listening)} hideKeyboard={()=>setListening(null)} />
        </>
    );
}
 
export default Board;
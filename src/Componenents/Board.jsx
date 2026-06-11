import { useEffect, useState } from "react";
import words from "../words"
import Keybord from "./Keyboard";

const Board = (props) => {

    const [listening, setListening] = useState(null)
    const [matrix, setMatrix] = props.matrixState  
    const [turn, setTurn] = useState(0)
    
    useEffect(()=>
    {
        setTurn(0)
    },[props.mode])
    
    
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

    const extractWords = (array,index,axis) => {

        var [min,max] = [index-1,index+1]
        const wordlist = []

        var string = array[index].letter  
        const buffer = [[string,index,axis]]

        while(max < array.length && array[max].state == "active"){
            string = string + array[max].letter
            buffer.push([string,index,axis])
            max++
        }
        wordlist.push(...buffer)

        while(min >= 0 && array[min].state== "active"){
            for(const i in buffer){
                buffer[i]  = [array[min].letter+buffer[i][0],min,axis]  
            }
            wordlist.push(...buffer)
            min--
        }
        return wordlist.filter(w=>w[0].length > 1)
    }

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


    useEffect( () =>
    {   
        //stop interactions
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

        for(const word of wordlist)
            if(words.has(word[0]))
            {
                validateWord(word)
                break
            }
        setListening(null)

    }, [matrix])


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
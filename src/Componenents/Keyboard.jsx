import { useEffect, useState } from "react";

const keyClick = (letter) =>
{
    const event = new KeyboardEvent("keydown", { key: letter.toUpperCase(), bubbles: true });
    document.dispatchEvent(event);
}

const rows =[
    ['q','w','e','r','t','y','u','i','o','p'],
    ['a','s','d','f','g','h','j','k','l'],
    ['z','x','c','v','b','n','m']
] 




const KeyRow = (props) => {
    const row = props.row

    return (
        <div className="key-row">
            {
                row.map(letter=>
                (
                    <button className="key" onClick={()=>keyClick(letter)} key={letter}> {letter.toUpperCase()} </button>
                ))
            }
        </div>
        
    )
}





const Keybord = (props) => {

    const isDisplayed = props.isDisplayed
    
    
    return ( 
        isDisplayed ?
            <div className="keyboard">
                {
                    rows.map((row,index)=>(
                        <KeyRow row={row} key={index} />
                    ))
                }
                <button className="collapse-button" onClick={()=>props.hideKeyboard()}>\/</button>
            </div>
            :
            <>
            </>
     );
}
 
export default Keybord;
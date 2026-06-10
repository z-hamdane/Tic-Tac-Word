import restart from "../assets/restart.svg" 
import next from "../assets/next.svg" 
import question from "../assets/question.svg" 
import x from "../assets/x.svg" 
import { useState } from "react"

const Menu = (props) => {

    const [helpShown, setHelpShown] = useState (false)

    return ( 
        <div className="menu">
            <div> score : {props.score}  </div>
            <div>
                <button data-action="restart" onClick={props.restart}> <img src={restart} alt="" /> </button>
                <button data-action="continue" onClick={props.next}> <img src={next} alt="" /> </button>
                <button data-action="help" onClick={()=>{props.help(); setHelpShown(!helpShown)}} className="mobile-help"> <img src={helpShown? x: question} alt="" /> </button>
            </div>
        </div>
     );
}
 
export default Menu;
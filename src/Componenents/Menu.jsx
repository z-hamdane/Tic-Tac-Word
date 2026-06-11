import restart from "../assets/restart.svg" 
import next from "../assets/next.svg" 
import question from "../assets/question.svg" 
import x from "../assets/x.svg" 
import { useState } from "react"

const Menu = (props) => {

    const [helpShown, setHelpShown] = useState (false)
    const score2 = props.score2
    const local1v1 = score2!= null 
    

    return ( 
        <div className="menu">
            
            {
                local1v1? 
                    <div> P1 score : {props.score}, P2 score : {score2}  </div>
                :
                    <div> score : {props.score}  </div>
            }
            <div>
                <button data-action="restart" onClick={props.restart}> <img src={restart} alt="" /> </button>
                <button data-action="continue" onClick={props.next}> <img src={next} alt="" /> </button>
                <button data-action="help" onClick={()=>{props.help(); setHelpShown(!helpShown)}} className="mobile-help"> <img src={helpShown? x: question} alt="" /> </button>
            </div>
        </div>
     );
}
 
export default Menu;
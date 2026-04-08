import restart from "../assets/restart.svg" 
import next from "../assets/next.svg" 

const Menu = (props) => {
    return ( 
        <div className="menu">
            <div> score : {props.score}  </div>
            <div>
                <button data-action="restart" onClick={props.restart}> <img src={restart} alt="" /> </button>
                <button data-action="continue" onClick={props.next}> <img src={next} alt="" /> </button>
            </div>
        </div>
     );
}
 
export default Menu;
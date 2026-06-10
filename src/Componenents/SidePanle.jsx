import restart from "../assets/restart.svg" 
import next from "../assets/next.svg" 


const SidePanel = (props) => {

    const [mode,setMode] = props.modeState
    const showHelp = props.showHelp

    return ( 
        <div className= "side-panel" >
          
            <button className="mode-switcher" onClick={()=> setMode(1-mode)}>
                <div className="switch">
                    <div data-selected = {mode == 0}>1 Player</div>
                    <div data-selected = {mode == 1}>Local 1v1 </div>
                </div>  
            </button>

            <div className = {showHelp? "instructions" : "show-on-mobile" + " instructions"}>
                <h2>
                    How to play
                </h2>
                {
                mode == 0?
                (
                <ul>
                    <li>Play solo, use Continue strategically</li>
                    <li>Beat your best score</li>
                </ul>
                ):
                (
                <ul>
                    <li>Two players take turns on this device</li>
                    <li>No continue penalty</li>
                </ul>
                )
                }
                <ul>
                <li>Add letters to the board to make words horizontally, vertically or diagonally</li>
                <li>Each letter can only be used for one word</li>
                <li>Longer words = more points</li>
                </ul>     
            </div>
            <h3 style={{opacity:(1-mode)*100+"%"}}>
                Your best score : {props.best}
            </h3>
        </div>
     );
}
 
export default SidePanel;
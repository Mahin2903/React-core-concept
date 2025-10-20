import { useState } from "react"

export default function Batsman() {
    let[runs, setRun] = useState(0)
    const[six, setSix] = useState(0)



    const handsingle = () => {
        const updatedRuns = runs + 1;
        setRun(updatedRuns);
    }
    const handleSix = () =>{
        const updatedRuns = runs + 6;
        const updateSix = six + 1;
        setSix(updateSix);
        setRun(updatedRuns);

    }
    return (
        <div>
            <h3>player: Bangladeshi Batsman</h3>
            {
                runs >= 50 && <p>You score: 50</p>
            }
            <h1>Score: {runs} </h1>
            <h1>Six: {six}</h1>
            <div>
                <button onClick={handsingle}>Singles</button>
            <button>Four</button>
            <button onClick={handleSix}>Six</button>
            </div>
        </div>
    )
}
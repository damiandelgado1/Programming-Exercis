import { useState } from "react"

// Create a function for create 1 visor
export function Visor() {
    
    // Define visor state
    const [visor, setVisor] = useState(0);

    // Display the 2 visors with same value and 1 button for increases the visors value
    return (
        <div>
            <p className='big-visor'> { visor } </p>
            <p className='small-visor'> { visor } </p>

            <button onClick={() => setVisor(visor + 1)}> + </button>
        </div>
    )
}
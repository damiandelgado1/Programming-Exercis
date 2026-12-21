import { useEffect, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

// Define a component to display a text field, a number and 1 button
const ChangeName = () => {

    // Define the text field state
    const [textField, setTextField] = useState("");
    
    // Define the number state
    const [changeMessage, setChangeMessage] = useState(0);

    // Display a text field, a number to indicate how many times the name has changed and 1 button to increase the number that name changes
    return (
        <>
            <div>
                <input type="text" value={textField} onChange={(event) => setTextField(event.target.value)} />
                <p> { changeMessage } </p>

                <button type="submit" onClick={() => { setChangeMessage(changeMessage + 1), console.clear(), console.log(`El nombre ha cambiado: ${textField}`) }}> + </button>
            </div>
        </>
    )
}

export default ChangeName;
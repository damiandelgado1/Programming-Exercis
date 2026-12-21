import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { useEffect } from 'react'

// Define a component to display a text field and 1 button to read what the user wrote
const WriteMessageConsole = () => {
    
    // Define the text field state
    const [textField, setTextField] = useState("");
    
    // Define the effect to display what the user wrote in the console
    useEffect(() => {
        console.clear();
        console.log(textField);
    }, [textField]);

    // Display the text field and 1 button to display what the user wrote in the text field in the console
    return (
        <>
            <div>
                <input type="text" value={textField} onChange={(event) => setTextField(event.target.value)} />
            </div>
        </>
    )
}

export default WriteMessageConsole;
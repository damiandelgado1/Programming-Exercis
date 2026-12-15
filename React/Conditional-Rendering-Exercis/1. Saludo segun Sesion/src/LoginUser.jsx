import { useState } from 'react'

// Create a function for check the login state
function Login({ user }) {
    
    // If the user login
    if (user) {

        // Display a greeting with the name
        return <h1> Hola, { user } </h1>
    
    // If the user not login
    } else {

        // Indicate that must login
        return <h1> Por favor, inicia sesion </h1>
    }
}

// Create a function for login with the user
export function GreetingPerson() {

    // Define the username state
    const [user, setUser] = useState('');

    // Define the login state
    const [login, setLogin] = useState(null);

    // Enter the name of the user for login
    return (
        <>
            <div>
                <input type="text" value={user} onChange={(event) => setUser(event.target.value)}/>
                <button type="submit" onClick={() => setLogin(true)}> Iniciar Sesion </button>

                { login && <Login user={user} /> }
            </div>
        </>
    )
}
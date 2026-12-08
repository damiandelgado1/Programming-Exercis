import "./Persons.css"

// Create a list with the name of 3 persons
const persons = ["Pedro", "Matias", "Lucas"];

// Create a function for display a greeting with the name of the 3 persons
export function CustomGreeting() {
    
    // Loop through the list with the 3 persons
    return persons.map((person) => (
        
        // Display a greeting with the name of each person
        <p key={person} className="greeting-person"> Hola, {person} </p>
    ))
}
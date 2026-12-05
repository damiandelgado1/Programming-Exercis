import './GreetingPerson.css'

// Save the names of three persons
const persons = ["Mateo", "Jose", "Enrique"];

// Create a function to greeting the three persons
export function GreetingPersons() {
    
    // Loop through the list with the three persons names
    return persons.map(person => (
    
        // Display the greeting with the person name
        <p key={person} className="greeting-person"> Hola, {person} </p>
    ));
}
import "./InitialPersons.css"

// Create a list with the initials of names of 4 persons
const initialPersons = ["D", "C", "M", "P"];

// Create a function to display the initials of names of the 4 persons
export function InitialPersons() {

    // Loop through the list with the initials of names of the each person
    return initialPersons.map((initial, index) => (

        // Display the initial of name of the person
        <article>
            <p key={index} className={`initial-person-${index % 4}`}> { initial } </p>
        </article>
    ))
}
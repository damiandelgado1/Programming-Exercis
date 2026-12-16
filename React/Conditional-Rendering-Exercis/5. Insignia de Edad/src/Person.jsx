// Create a function for check if person is an adult or not
function PersonAge({ age }) {

    // If the person age is major to 18
    if (age >= 18) {

        // Indicate that is adult
        return <p> Mayor de edad </p>

    // If the person age is minor to 18
    } else {

        // Indicate that is minor
        return <p> Menor de edad </p>
    }
}    

// Create a function for display person name with their age
export function PersonInformation() {
    
    // Define the person age
    const age = 18;
    
    // Display the person name with their age and a message indicating if is an adult or not
    return (
        <>
            <div>
                <p> Leandro </p>
                <p> { age } </p>
            </div>

            <PersonAge age={age} />
        </>
    )
}
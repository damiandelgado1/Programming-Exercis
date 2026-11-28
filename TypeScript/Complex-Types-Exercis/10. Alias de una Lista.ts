// Create a alias for a the list of numbers
type Numbers = {
    numbers: number[]
};

// Create a alias for a pair list made up of a name and age
type PairsList = [string, number];

// Create a function for receive the second alias
function getYoungPerson(pairs: PairsList[]): [string, number] {

    // Create a variable to store the youngest person
    let youngPerson: PairsList = pairs[0];

    // Loop through the names of the list of persons
    pairs.forEach(pair => {

        // If the current person is younger than the previous person
        if (pair[1] < youngPerson[1]) {
            
            // Save the most young person
            youngPerson = pair;

        }        
    });
    
    // Indicate who is the most young person
    console.log(`La persona mas joven es ${youngPerson[0]} con ${youngPerson[1]}`);
    
    // Return the most young person
    return youngPerson;
}

// Create a list of number
let numberList: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// Create a list pairs with name and age
let pairsList: [string, number][] = [
    ["Tomas", 25],
    ["Vicente", 28],
    ["Roberto", 23],
    ["Francisca", 19]
];

// Enter the list of number to the list of numbers alias
let number: Numbers = { numbers: numberList };

// Enter the list pairs to the list of pairs alias
let pairs: PairsList[] = pairsList;

// Call the function to enter the list pairs
let youngPerson: [string, number] = getYoungPerson(pairs);

// Display the list of the numbers of alias
console.log(number);

// Display the most young person of the list of pairs
console.log(youngPerson);
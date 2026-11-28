// Create a interface for a date
type CurrentDate = string | number | { day: number, month: number, year: number };

// Create a function to receive date can be as text, number in milliseconds or date object
function getDate(date: CurrentDate): Date {

    // If the date is in string format
    if (typeof date === "string") {

        // Return the date in object format
        return new Date(date);
    }
    
    // If the date is in number format
    if (typeof date === "number") {

        // Return the date in object format
        return new Date(date);
    }
    
    // If the date is in object format
    if (typeof date === "object") {
        return new Date(date.year, date.month, date.day);
    }

    throw new Error("Invalid Date");
}

// Create a date
let dateFormat: string | number | CurrentDate = "2026-11-28";

// Call the function for enter the date
let date: object = getDate(dateFormat);

// Display the date
console.log(date);

// Assign the date as number type
dateFormat = 28112026;

// Convert the date to seconds
const seconds: number = dateFormat / 1000;

// Save date in hh:mm:ss format
const dateSeconds: number = seconds;

// Call the function for enter date as number type
date = getDate(dateSeconds);

// Display the date in number format
console.log(date);

// Assign the date as object type
dateFormat = { day: 28, month: 11, year: 2026 };

// Call the function for enter date as object type
date = getDate(dateFormat);

// Display the date as object type
console.log(date);
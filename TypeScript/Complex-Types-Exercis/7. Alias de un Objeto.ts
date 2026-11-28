// Create a alias to describe a book with name, author and year
type Book = {
    name: string,
    author: string,
    year: number
};

// Create a function to receive book information
function getBook(book: Book): string {
    
    // Create a description for the book
    const phrase: string = `El libro ${book.name} del autor ${book.author} lanzado en el año ${book.year} es una guia practica orientada al aprendizaje progresivo de tecnologias fundamentales para el desarrollo web moderno`;
    
    // Return the book description
    return phrase;
}    

// Create multiple books
let firstBook: Book = { name: "Aprendiendo JavaScript", author: "Carlos Azaustre", year: 2016 };
let secondBook: Book = { name: "Aprendiendo React", author: "Carlos Azaustre", year: 2023 };

// Call the function to enter the books
let book1: string = getBook(firstBook);
let book2: string = getBook(secondBook);

// Display the book created
console.log(book1);
console.log(book2);

// Create a book with incomplete data
let thirdBook: Book = { name: "Arquitectura Limpia", author: "Robert C. Martin" };

// Call the function to enter the third book created
let book3: string = getBook(thirdBook);

// Check the compiler reject a book with incomplete data
console.log(book3);

// Create a book with a data wrong type
let fourthBook: Book = { name: "Desarrollo Agil Esencial", author: "Robert C. Martin", year: "2020" };

// Call the function to enter the fourth book created
let book4: string = getBook(fourthBook);

// Check the compiler reject a book with wrong type
console.log(book4);
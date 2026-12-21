import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

// Define a component for display a table of students
const StudentsList = () => {

    // Create a lists of students with 4 students with their name, course and grade
    const studentsList = [
        {name: "Matias", course: "Desarrollo de Inteligencia Artificial", grade: 6.7},
        {name: "Lucas", course: "Introduccion al Deep Learning", grade: 6.8},
        {name: "Jose", course: "Introduccion a la Ciberseguridad", grade: 6.5},
        {name: "Daniela", course: "Diseño de UI & UX: Interaccion, Prototipado y Validacion", grade: 6.0}
    ]

    // Display the lists of students with 4 students with the name, course and grade
    return (
        <>
            {
                studentsList.map((student) => {
                    return <table>
                        <tr>
                            <th> Nombre </th>
                            <th> Curso </th>
                            <th> Nota </th>
                        </tr>
                        <tr>
                            <td> {student.name} </td>
                            <td> {student.course} </td>
                            <td> {student.grade} </td>
                        </tr>
                    </table>
                })
            }
        </>
    )
}

export default StudentsList;
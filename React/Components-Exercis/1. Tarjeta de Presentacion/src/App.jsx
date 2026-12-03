import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

// Define a component to display 3 presentation card
const PresentationCard = () => {
    
    // Create a variable to save information of 3 persons with: photo, name, profession and description
    const persons = [
        {photo: "img/alan-buscaglia.avif", name: "Alan Buscaglia", profession: "Arquitecto de Software", description: "Alan Buscaglia es un Arquitecto de Software, Google Developer Expert (Angular), Microsoft MVP y creador de contenido Tecnologico conocido por su marca Gentleman Programming. Se dedica a enseñar programacion, arquitectura de software y desarrollo profesional, compartiendo contenido educativo para desarrolladores en YouTube y otras plataformas."},
        {photo: "img/chema-alonso.avif", name: "Chema Alonso", profession: "Experto en Ciberseguridad", description: "Chema Alonso es un experto español en Ciberseguridad, Ingenierio Informatico, Conferencista y Divulgador Tecnologico. Es conocido por fundar Informatica 64, posteriormente integrada en Telefonica como Eleven Paths, y por ocupar cargos de liderazgo en Ciberseguridad, Datos e Innovacion Tecnologica. Tambien ha sido reconocido durante años como Microsoft MVP en Seguridad y es una de las figuras mas influyentes del mundo hispanohablante en Hacking Etico y Ciberseguridad."},
        {photo: "img/xavier-portilla-edo.jpg", name: "Xavier Portilla Edo", profession: "Responsable de Infraestructura en la Nube", description: "Xavier Portilla Edo es un Ingeniero de Software, Especialista en Cloud, DevOps, Kubernetes e Inteligencia Artificial Conversacional. Es creador de contenido, conferencista y lider de comunidades Tecnologicas, reconocido por su trabajo con Google Developer Groups, DevOps y Tecnologias de IA Generativa."}
    ];

    return (
      <div>
            {
              // Loop through the variable with the saved persons
              persons.map(person => (
                  
                  // Display the name, photo, profession and description in the presentation card
                  <section className="persons">
                    <article className="person">
                        <img src={ person.photo } alt="" width="200" className="photo-person"/>
                        <h1 className="name-person"> { person.name } </h1>
                        <p className="profession-person"> { person.profession } </p>
                        <p className="description-person"> { person.description } </p>
                    </article>
                  </section>
                ))
            }
        </div>
    )
}

export default PresentationCard;
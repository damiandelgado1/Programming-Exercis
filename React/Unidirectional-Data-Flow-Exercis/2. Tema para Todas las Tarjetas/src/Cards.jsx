import { useState } from "react";
import "./Cards.css"

// Create a function for create 3 cards, a text and 1 button
export function Card() {
    
    // Define the text color and background color state
    const [backgroundColor, setBackgroundColor] = useState("white");
    const [textColor, setTextColor] = useState("black");
    
    // Display 3 cards, a text and 1 button for change cards background and text color
    return (
        <>
            <button className="change-theme" onClick={() => { setBackgroundColor(backgroundColor === "black" ? "white" : "black"), setTextColor(textColor === "white" ? "black" : "white") }}> Cambiar tema </button>

            <div>
                <section className="cards">
                    <article className="card" style={{ backgroundColor: backgroundColor, color: textColor }}>
                        <h1 className="card-name"> OpenAI </h1>
                        <p className="card-description"> OpenAI es una empresa de investigacion y despliegue de Inteligencia Artificial que tiene como mision garantizar que la Inteligencia Artificial General beneficie a todas las personas. </p>
                    </article>
                    <article className="card" style={{ backgroundColor: backgroundColor, color: textColor }}>
                        <h1 className="card-name"> Anthropic </h1>
                        <p className="card-description"> Anthropic es una empresa de investigacion y despliegue de Inteligencia Artificial que se especializa en el desarrollo de sistemas de informacion y modelos lenguaje, y enfatiza una etica empresarial de uso responsable de la IA. </p>
                    </article>
                    <article className="card" style={{ backgroundColor: backgroundColor, color: textColor }}>
                        <h1 className="card-name"> Google </h1>
                        <p className="card-description"> Google es una empresa tecnologica que participa en el desarrollo y la aplicacion de Inteligencia Artificial mediante la investigacion, el entrenamiento de modelos avanzados y la creacion de productos y plataformas basados en IA. A traves de Google DeepMind desarrollo modelos como Gemini, mientras que Google Cloud tiene la infraestructura para entrenar, implementar y ejecutar sistemas de inteligencia artificial a gran escala. </p>
                    </article>
                </section>
            </div>
        </>
    )
}
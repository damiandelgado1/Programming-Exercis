import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import './Image.css'

// Define a component for display 6 images
const ImagesLists = () => {

    // Create a lists of 6 images with their address and alternative text
    const imagesList = [
        {src: "/img/imagen-1.png", title: "Paisaje natural"},
        {src: "/img/imagen-2.png", title: "Arquitectura moderna"},
        {src: "/img/imagen-3.png", title: "Naturaleza y Vegetacion"},
        {src: "/img/imagen-4.png", title: "Paisaje urbano"},
        {src: "/img/imagen-5.png", title: "Animales y Vida Silvestre"},
        {src: "/img/imagen-6.png", title: "Paisaje de Montaña"}
    ];

    // Display every image with their address and alternative text
    return (
        <>
            <div>
                {
                    imagesList.map((image, index) => {
                        return <img key={index} src={image.src} width="100" title={`${image.src} | ${image.title}`} className="image" />
                    })
                }
            </div>
        </>
    )
}

export default ImagesLists;
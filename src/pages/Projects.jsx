import { useState } from 'react'

import '../css/Projects.css'
import image from "../assets/test.jpeg"

function Project(props) {
    return (
        <>
            <div className="proj-header">
                <h3>{props.title}</h3>
                <hr />
            </div>

            <ul className="proj-images">
                {props.images.map((image, index) => (
                    <li key={index}>
                        <img src={image} />
                    </li>
                ))}
            </ul>

            <p className="proj-body">{props.description}</p>

            <div className="proj-footer">
                <ul className="proj-tags">
                    {props.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                    ))}
                </ul>

                <a className="proj-link" href={props.link}>
                    <h4>Visit Page &gt;</h4>
                </a>
            </div>
        </>
    )
}



function Projects() {

    const projects = [
        {
            title: "Granular Delay",
            images: [image, image, image],
            description: "A real-time granular audio processor developed in Max/MSP. Uses circular buffer sampling, variable grain sizes, and pitch manipulation to generate evolving textures from live audio.",
            tags: ["Max/MSP", "DSP", "Audio"],
            link: "#"
        },
        {
            title: "Procedural Terrain Generation",
            images: [image, image],
            description: "A procedural level generation system written in Rust using the Bevy game engine. Implements Perlin noise and recursive division algorithms to generate playable environments from deterministic seeds.",
            tags: ["Rust", "Bevy", "Game Development", "Algorithms"],
            link: "#"
        },
        {
            title: "Spectral Freeze",
            images: [image],
            description: "A frequency-domain audio effect that captures and sustains individual spectral components of an incoming signal using the Fast Fourier Transform.",
            tags: ["Max/MSP", "FFT", "DSP"],
            link: "#"
        },
        {
            title: "Unknown Pleasures",
            images: [image, image, image, image],
            description: "A generative recreation of the iconic Joy Division album cover using mathematical functions and randomized displacement.",
            tags: ["Processing", "Generative Art", "Computer Graphics"],
            link: "#"
        },
        {
            title: "Virtual Memory Simulator",
            images: [image, image],
            description: "A simulation and comparative analysis of virtual memory page replacement algorithms, including Optimal, Least Recently Used, and Second Chance. Evaluates algorithm performance across multiple memory traces and frame allocations.",
            tags: ["Java", "Operating Systems", "Algorithms", "Data Analysis"],
            link: "#"
        },
        {
            title: "Personal Website",
            images: [image],
            description: "A personal portfolio and blog exploring the intersection of computer science, music, and design.",
            tags: ["React", "JavaScript", "CSS"],
            link: "#"
        }
    ];

    return (
        <>
            <div>
                <h2>Projects</h2>

                <hr></hr>

                <p>Here is a list of Projects which I have worked on.</p>
            </div>

            <div style={{margin: "1%"}}>
                <ul className="proj-list">
                    {projects.map((project) => (
                        <Project
                            key={project.title}
                            {...project}
                        />
                    ))}
                </ul>
            </div>
        </>
    )
}

export default Projects;
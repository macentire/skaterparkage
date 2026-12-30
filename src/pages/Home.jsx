import { useState } from 'react'
import "../css/Home.css"

const imageModules = import.meta.glob('../assets/albums/*.{png,jpg,jpeg,webp}', { eager: true });
const imageList = Object.values(imageModules).map((mod) => mod.default);

function Home() {

    const [hoveredImage, setHoveredImage] = useState(null);

    return (
        <div>
            <ul className="albums">
                {imageList.map((image) => (
                    <li key={image}
                        onMouseEnter={() => setHoveredImage(image)}
                        onMouseLeave={() => setHoveredImage(null)}
                    >
                        <img src={image} className="album" />

                        {hoveredImage === image && (
                            <div className="album-info">
                                <h4>Dots & Loops</h4>
                                <hr />
                                <p>Stereolab</p>
                            </div>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Home;
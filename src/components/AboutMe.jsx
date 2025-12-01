import {aboutMeItems, base_url, period_month} from "../utils/constants.js";
import {useEffect, useState} from "react";
import AboutItem from "./AboutItem.jsx";


const AboutMe = () => {
    const [hero, setHero] = useState(()=> {
        const isHero = localStorage.getItem("hero");
        return isHero ? JSON.parse(isHero) : null;
    })

    useEffect(() => {
       if ((!hero) || ((Date.now() - hero.timestamp) > period_month)) {
            fetch(`${base_url}/v1/peoples/1`)
                .then(response => response.json())
                .then(data => {
                    const info = {
                        name: data.name,
                        gender: data.gender,
                        birth_year: data.birth_year,
                        height: data.height,
                        mass: data.mass,
                        hair_color: data.hair_color,
                        skin_color: data.skin_color,
                        eye_color: data.eye_color
                    }
                    const fullHero = {
                        payload: info,
                            timestamp: Date.now()
                    } 
                    setHero(fullHero);
                    localStorage.setItem("hero", JSON.stringify(fullHero))
                });
        }
    }, [])

    return (
        <>
            {(!!hero) &&
                <div className='fs-2 lh-lg text-justify ms-5'>
                    {aboutMeItems.map(item => (
                    <AboutItem
                    key={item.key}
                    itemTitle={`${item.label}: ${hero.payload[item.key]}`}
                    size='text-3xl'
                />
                    ))}
                </div>

            }
        </>
    );
};

export default AboutMe;
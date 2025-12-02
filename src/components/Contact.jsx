import '../Contact.css'
import {useEffect, useState} from "react";
import {base_url, period_month} from "../utils/constants.js";

const Contact = () => {
    const [planets, setPlanets] = useState(()=>{
        const isPlanets= localStorage.getItem('planets');
        return isPlanets ? JSON.parse(isPlanets):null;
    });

    async function getPlanets() {
        const res = await fetch(`${base_url}/v1/planets`);
        const data = await res.json();
        const planets = data.results.map(item => item.name);
        const full = {
            payload: planets,
            time: Date.now()
        }
        setPlanets(full);
        localStorage.setItem('planets', JSON.stringify(full));
    }

    useEffect(() => {
        // const planets = JSON.parse(localStorage.getItem('planets'));
        if ((!planets) || ((Date.now() - planets.time) > period_month)) {
            getPlanets().then(() => console.log('Planets were loaded'));
        }
    }, [])

    return (
        <form className="container" onSubmit={e => {
            e.preventDefault();
        }}>
            <label className={'bg-red-900, weights-[100%]'}>First Name
                <input type="text" name="firstname" placeholder="Your name.."/>
            </label>
            <label>Last Name
                <input type="text" name="lastname" placeholder="Your last name.."/>
            </label>
            <label>Planet
                <select name="planet">
                    {planets.payload.map(item => <option value={item} key={item}>{item}</option>)}
                </select>
            </label>

            <label>Subject
                <textarea name="subject" placeholder="Write something.."></textarea>
            </label>
            <button className={'bg-[#04AA6D] text-white hover: bg-[#45a049]'} type="submit">Submit</button>
        </form>
    )
}

export default Contact;
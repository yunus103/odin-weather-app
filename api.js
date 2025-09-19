import { updateDOM } from "./dom.js";

const API_KEY = 'P8AKWZCNPKSUGCXHVTD66RTJC';
const BASE_URL = 'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/';

export async function getWeather(location, unit = 'metric') {
    try {
        const res = await fetch(BASE_URL + location + '?unitGroup=' + unit + '&key=' + API_KEY + '&contentType=json', {
        'method': 'GET',
        'headers': {}
        });

        if(!res.ok) {
            throw new Error('API hatasi: ' + res.status);
        }

        const data = await res.json();
        return data;
    } catch (error) {
        console.error("Weather API error:", error.message);
    }
}

export function processWeather(data) {
    return {
        city: data.resolvedAddress,
        temp: data.days[0].temp,
        conditions: data.days[0].conditions,
        icon: data.days[0].icon,
        date: data.days[0].datetime,
        wind: data.days[0].windspeed,
        humidity: data.days[0].humidity
    }
}


export async function fetchData(location) {
    try {
        const raw = await getWeather(location, 'metric');

        // 🔹 Check if raw exists and has expected structure
        if (!raw || !raw.days || raw.days.length === 0) {
            throw new Error("Weather data is missing or invalid");
        }

        const processed = processWeather(raw);
        console.log(processed);
        updateDOM(processed);
    } catch (error) {
        console.error("Main failed:", error.message);

        // Optional: show a fallback message in the UI
       updateDOM({
            city: "Unknown location",
            temp: "--",
            conditions: "Data unavailable",
            icon: "cloudy",
            date: new Date().toISOString().split("T")[0]
        });
    }
}


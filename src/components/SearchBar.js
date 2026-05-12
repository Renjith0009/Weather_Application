import React, { useState, useEffect, useCallback, useMemo } from "react";
import axios from "axios";
import "./SearchBar.css";

const API_KEY = "45da4a79d8091b2914fa722caceec306";

function SearchBar() {

    const [query, setQuery] = useState("");
    const [weatherData, setWeatherData] = useState([]);
    const [, setPage] = useState(1);

    const defaultCities = useMemo(
        () => ["Chennai", "Bengaluru", "Pune", "Gujarat"],
        []
    );

    // FETCH DEFAULT CITIES
    const fetchDefaultCities = useCallback(async () => {

        try {

            const requests = defaultCities.map((city) =>
                axios.get(
                    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
                )
            );

            const responses = await Promise.all(requests);

            const data = responses.map((res) => res.data);

            setWeatherData(data);

        } catch (error) {
            console.log(error);
        }

    }, [defaultCities]);

    // SEARCH WEATHER
    const fetchWeather = useCallback(async (city) => {

        try {

            const response = await axios.get(
                `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
            );

            setWeatherData([response.data]);

        } catch (error) {
            console.log(error);
        }

    }, []);

    // LOAD DEFAULT CITIES
    useEffect(() => {

        fetchDefaultCities();

    }, [fetchDefaultCities]);

    // DEBOUNCING
    useEffect(() => {

        const timer = setTimeout(() => {

            if (query.trim() !== "") {

                fetchWeather(query);

            } else {

                fetchDefaultCities();

            }

        }, 500);

        return () => clearTimeout(timer);

    }, [query, fetchWeather, fetchDefaultCities]);

    // LOAD MORE
    const loadMore = useCallback(async () => {

        if (query.trim() === "") return;

        try {

            const response = await axios.get(
                `https://api.openweathermap.org/data/2.5/weather?q=${query}&appid=${API_KEY}&units=metric`
            );

            setWeatherData((prev) => [...prev, response.data]);

            setPage((prev) => prev + 1);

        } catch (error) {
            console.log(error);
        }

    }, [query]);

    // INFINITE SCROLL
    useEffect(() => {

        const handleScroll = () => {

            if (
                window.innerHeight +
                document.documentElement.scrollTop +
                1 >=
                document.documentElement.scrollHeight
            ) {

                loadMore();

            }
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };

    }, [loadMore]);

    return (

        <div>

            {/* SEARCH BAR */}

            <div className="search-container">


                <input
                    type="text"
                    placeholder="Search city...                                           🔍"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />

            </div>

            {/* WETHER CARDS */}

            <div className="weather-container">

                {weatherData.map((data, index) => {

                    const iconCode = data.weather[0].icon;

                    const iconUrl =
                        `https://openweathermap.org/img/wn/${iconCode}@4x.png`;

                    return (

                        <div className="weather-card" key={index}>

                            <h2>{data.name}</h2>

                            <img
                                src={iconUrl}
                                alt="weather"
                                onError={(e) => {
                                    e.target.src =
                                        "https://cdn-icons-png.flaticon.com/512/1163/1163661.png";
                                }}
                            />

                            <p>
                                Temperature: {data.main.temp}°C
                            </p>

                            <p>
                                Weather: {data.weather[0].description}
                            </p>

                            <p>
                                Humidity: {data.main.humidity}%
                            </p>

                        </div>
                    );
                })}

            </div>

        </div>
    );
}

export default SearchBar;


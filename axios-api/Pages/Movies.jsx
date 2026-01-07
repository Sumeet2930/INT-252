import axios from "axios";
import { useEffect } from "react";

const Movie = () => {
    const API = "db.json";

    const fetchData = async () => {
        try {
            const response = await axios.get("db.json");
            console.log(response);
        } catch (error) {
            console.error("Error fetching data:", error);
        }        
    };

    useEffect(() => {
        fetchData();
    }, [])
    
    
}

export default Movie;
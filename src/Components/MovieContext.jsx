import {createContext, useState} from "react";

export const MovieContext = createContext(null);

export function MovieProvider({children}) {
    const [movies, setMovies] = useState([]);
    const [sort, setSort] = useState("org");

    return (
        <MovieContext.Provider value={{movies, setMovies, sort, setSort}}>
            {children}
        </MovieContext.Provider>
    );
}
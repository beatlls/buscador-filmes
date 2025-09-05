import { useEffect, useState } from "react";

function saveFavorites(favs) {
localStorage.setItem("favorites", JSON.stringify(favs));
}

function loadFavorites() {
try {
const raw = localStorage.getItem("favorites");
return raw ? JSON.parse(raw) : [];
} catch (err) {
    console.error("Erro ao carregar favoritos", err)
return [];
}
}


export default function useFavorites() {
const [favorites, setFavorites] = useState(() => loadFavorites());


useEffect(() => {
saveFavorites(favorites);
}, [favorites]);


function toggleFavorite(movie) {
setFavorites((prev) => {
const exists = prev.some((m) => m.imdbID === movie.imdbID);
if (exists) return prev.filter((m) => m.imdbID !== movie.imdbID);
const toStore = { imdbID: movie.imdbID, Title: movie.Title, Year: movie.Year, Poster: movie.Poster };
return [toStore, ...prev];
});
}


function removeFavorite(id) {
setFavorites((prev) => prev.filter((m) => m.imdbID !== id));
}


return { favorites, toggleFavorite, removeFavorite };
}
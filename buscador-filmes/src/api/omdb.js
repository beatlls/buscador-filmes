const OMDB_URL = "https://www.omdbapi.com/";


export async function searchMovies(query, page = 1) {
const url = new URL(OMDB_URL);
url.searchParams.set("apikey", import.meta.env.VITE_OMDB_KEY || "");
url.searchParams.set("s", query.trim());
url.searchParams.set("page", String(page));


const res = await fetch(url.toString());
const data = await res.json();
return data;
}


export async function getMovieDetails(id) {
const url = new URL(OMDB_URL);
url.searchParams.set("apikey", import.meta.env.VITE_OMDB_KEY || "");
url.searchParams.set("i", id);
url.searchParams.set("plot", "full");


const res = await fetch(url.toString());
const data = await res.json();
return data;
}
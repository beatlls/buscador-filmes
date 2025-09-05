function cn(...classes) {
return classes.filter(Boolean).join(" ");
}


export default function MovieCard({ movie, onDetails, onToggleFav, isFav }) {
const poster = movie.Poster && movie.Poster !== "N/A" ? movie.Poster :
`https://placehold.co/300x450?text=${encodeURIComponent(movie.Title)}`;


return (
<div className="flex flex-col rounded-2xl shadow-sm border overflow-hidden bg-white">
<img src={poster} alt={movie.Title} className="w-full aspect-[2/3] object-cover" />
<div className="p-3 flex flex-col gap-2">
<div className="font-semibold leading-tight">{movie.Title}</div>
<div className="text-sm opacity-70">{movie.Year}</div>
<div className="mt-1 flex gap-2">
<button
onClick={() => onDetails(movie.imdbID)}
className="text-sm rounded-xl px-3 py-2 border hover:bg-gray-50"
>
Ver detalhes
</button>
<button
onClick={() => onToggleFav(movie)}
className={cn(
"text-sm rounded-xl px-3 py-2",
isFav ? "bg-yellow-400" : "border hover:bg-gray-50"
)}
title={isFav ? "Remover dos favoritos" : "Adicionar aos favoritos"}
>
{isFav ? "★ Favorito" : "☆ Favoritar"}
</button>
</div>
</div>
</div>
);
}
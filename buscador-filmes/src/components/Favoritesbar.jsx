export default function FavoritesBar({ favorites, onSelect, onRemove }) {
if (!favorites?.length) return null;
return (
<div className="mt-6">
<h3 className="font-semibold mb-2">⭐ Seus favoritos</h3>
<div className="flex gap-3 overflow-x-auto pb-2">
{favorites.map((f) => (
<button
key={f.imdbID}
onClick={() => onSelect(f.imdbID)}
className="min-w-[160px] flex items-center gap-2 rounded-xl border px-3 py-2 bg-white hover:bg-gray-50"
title={`${f.Title} (${f.Year})`}
>
<img
src={f.Poster && f.Poster !== "N/A" ? f.Poster : `https://placehold.co/60x90?text=${encodeURIComponent(f.Title)}`}
className="w-10 h-14 object-cover rounded-lg"
alt={f.Title}
/>
<div className="text-left">
<div className="text-sm font-medium truncate max-w-[120px]">{f.Title}</div>
<div className="text-xs opacity-70">{f.Year}</div>
</div>
<span
onClick={(e) => {
e.stopPropagation();
onRemove(f.imdbID);
}}
className="ml-auto cursor-pointer text-lg"
title="Remover"
>
×
</span>
</button>
))}
</div>
</div>
);
}
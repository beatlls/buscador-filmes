export default function DetailsModal({ open, onClose, data, loading, error }) {
if (!open) return null;
return (
<div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4">
<div className="bg-white w-full max-w-3xl rounded-2xl shadow-xl overflow-hidden">
<div className="flex justify-between items-center px-5 py-4 border-b">
<h2 className="text-xl font-semibold">{data?.Title || "Detalhes do Filme"}</h2>
<button onClick={onClose} className="rounded-xl px-3 py-2 border">Fechar</button>
</div>
<div className="p-5 grid md:grid-cols-[200px,1fr] gap-5">
{loading && <div>Carregando detalhes…</div>}
{error && (
<div className="text-red-600">Erro ao carregar detalhes. {String(error)}</div>
)}
{!loading && !error && data && (
<>
<img
src={data.Poster && data.Poster !== "N/A" ? data.Poster : `https://placehold.co/300x450?text=${encodeURIComponent(data.Title)}`}
alt={data.Title}
className="w-full md:w-52 aspect-[2/3] object-cover rounded-xl"
/>
<div className="space-y-3">
<p><span className="font-semibold">Ano:</span> {data.Year}</p>
<p><span className="font-semibold">Diretor:</span> {data.Director}</p>
<p><span className="font-semibold">Elenco:</span> {data.Actors}</p>
<p><span className="font-semibold">Gênero:</span> {data.Genre}</p>
<p><span className="font-semibold">Duração:</span> {data.Runtime}</p>
<p><span className="font-semibold">Avaliação:</span> {data.imdbRating} / 10</p>
<p className="text-sm opacity-80 leading-relaxed">{data.Plot}</p>
</div>
</>
)}
</div>
</div>
</div>
);
}
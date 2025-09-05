export default function SearchBar({ query, onChange, onSubmit }) {
return (
<form
onSubmit={(e) => {
e.preventDefault();
onSubmit();
}}
className="flex w-full gap-2 items-center"
>
<input
value={query}
onChange={(e) => onChange(e.target.value)}
placeholder="Busque por título (ex: Inception)"
className="flex-1 rounded-2xl border px-4 py-3 outline-none shadow-sm focus:ring-2"
/>
<button
type="submit"
className="rounded-2xl px-5 py-3 shadow bg-black text-white hover:opacity-90"
>
Buscar
</button>
</form>
);
}
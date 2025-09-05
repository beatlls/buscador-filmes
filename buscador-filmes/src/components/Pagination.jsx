function cn(...classes) {
return classes.filter(Boolean).join(" ");
}


export default function Pagination({ page, totalPages, onPage }) {
if (!totalPages || totalPages <= 1) return null;


const maxButtons = 7;
const half = Math.floor(maxButtons / 2);
let start = Math.max(1, page - half);
let end = Math.min(totalPages, start + maxButtons - 1);
if (end - start + 1 < maxButtons) start = Math.max(1, end - maxButtons + 1);


const buttons = [];
for (let p = start; p <= end; p++) buttons.push(p);


return (
<div className="flex items-center justify-center gap-2 flex-wrap">
<button
onClick={() => onPage(Math.max(1, page - 1))}
disabled={page === 1}
className="rounded-xl px-3 py-2 border disabled:opacity-40"
>
◀ Anterior
</button>
{start > 1 && (
<>
<button onClick={() => onPage(1)} className="rounded-xl px-3 py-2 border">1</button>
<span className="px-1">…</span>
</>
)}
{buttons.map((p) => (
<button
key={p}
onClick={() => onPage(p)}
className={cn(
"rounded-xl px-3 py-2 border",
p === page && "bg-black text-white border-black"
)}
>
{p}
</button>
))}
{end < totalPages && (
<>
<span className="px-1">…</span>
<button onClick={() => onPage(totalPages)} className="rounded-xl px-3 py-2 border">{totalPages}</button>
</>
)}
<button
onClick={() => onPage(Math.min(totalPages, page + 1))}
disabled={page === totalPages}
className="rounded-xl px-3 py-2 border disabled:opacity-40"
>
Próxima ▶
</button>
</div>
);
}
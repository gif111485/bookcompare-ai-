'use client';
import { Plus } from 'lucide-react';
import type { Book } from '@/types/book';
export function BookCard({ book, onAdd }: { book: Book; onAdd?: (book: Book) => void }) {
  return <article tabIndex={0} className="group rounded-2xl border bg-white p-4 shadow-soft transition hover:-translate-y-1 hover:shadow-xl focus-ring">
    <div className="aspect-[3/4] overflow-hidden rounded-xl bg-slate-100"><img src={book.cover_url} alt={`Okładka ${book.title}`} className="h-full w-full object-cover transition group-hover:scale-105" /></div>
    <div className="mt-4"><span className="rounded-full bg-brand-50 px-2 py-1 text-xs font-medium text-brand-700">{book.category}</span>
      <h3 className="mt-2 text-lg font-semibold">{book.title}</h3><p className="text-sm text-slate-500">{book.author}</p>
      <p className="mt-2 line-clamp-3 text-sm text-slate-600">{book.summary_text}</p>
      <button aria-label={`Dodaj ${book.title} do porównania`} onClick={() => onAdd?.(book)} className="focus-ring mt-4 inline-flex items-center gap-2 rounded-xl bg-slate-950 px-3 py-2 text-sm font-medium text-white hover:bg-brand-700"><Plus size={16}/>Dodaj do porównania</button>
    </div></article>;
}

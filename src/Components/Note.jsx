export default function Note({note}){
    const formattedDate = new Date(note.date).toLocaleString(); 
    return <div className="flex flex-col gap-3 min-w-0 bg-stone-50 dark:bg-stone-800 
                    p-4 mt-10 md:p-6 rounded-2xl shadow-md w-full max-w-md">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-xl md:text-2xl font-semibold text-stone-800 dark:text-stone-100 truncate">
          {note.title || "Untitled"}
        </h2>
        <span className="text-[11px] md:text-xs text-stone-500 dark:text-stone-400 whitespace-nowrap">
          {formattedDate}
        </span>
      </div>

      <div className="h-px bg-stone-200 dark:bg-stone-700" />

      <p className="text-sm md:text-base text-stone-700 dark:text-stone-200 whitespace-pre-wrap leading-relaxed">
        {note.description}
      </p>
    </div>
}
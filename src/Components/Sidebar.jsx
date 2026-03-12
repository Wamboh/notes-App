import NewNote from "./NewNote";

export default function SideBar({notes, handleSelect, setSelectedId}) {

  function getPreview(text, wordLimit = 10) {
  const words = text.split(' ');
  return words.length > wordLimit
    ? words.slice(0, wordLimit).join(' ') + '...'
    : text;
 }

    return <div className=" my-6 gap-8  min-h-screen flex flex-col ">
        <aside className="bg-stone-50 dark:bg-stone-900 border-r border-stone-200 dark:border-stone-700 w-64 md:w-72 lg:w-80 min-h-screen p-4 flex flex-col gap-4 overflow-y-auto transition-all duration-300 flex-shrink-0" >
          <div>
            <h1 className="text-xl font-bold text-stone-700 dark:text-stone-100 mb-3">MY NOTES</h1>
             <button onClick={() => setSelectedId(null)}>+ Add Note</button>
          </div>
            <ul className="flex flex-col gap-3">
              {notes.map((note) => (
                <li key={note.id} 
                onClick={() => handleSelect(note.id)}
                className="bg-white dark:bg-stone-800 p-4 rounded-xl shadow-sm hover:shadow-md hover:bg-stone-100 dark:hover:bg-stone-700 transition-all duration-200 border border-stone-200 dark:border-stone-700 cursor-pointer">
                  <h2 className="font-semibold text-stone-700 dark:text-stone-100 mb-1 truncate">{note.title}</h2>
                  <p className="text-sm text-stone-500 dark:text-stone-300 line-clamp-2">{getPreview(note.description, 12)}</p>
                </li>
              ))}
            </ul>
    </aside>
    </div>
}
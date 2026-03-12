import { useRef } from "react"

export default function NewNote({onAdd}){
    const inputTitle = useRef();
    const description = useRef();

    function handleSave(){
        const title = inputTitle.current.value;
        const desc = description.current.value;
        onAdd({
            title, 
            description: desc
        });
        inputTitle.current.value = '';
        description.current.value ='';
    }

    return <main className="">
    <div className="flex-1 flex-col gap-4 min-w-0 ml-10 mt-19 bg-stone-50 p-6 rounded-2xl shadow-md w-[400px] h-fit md:p-8">
    <input ref={inputTitle}
     type="text"
     placeholder="Title..." 
     className="p-2 text-lg font-semibold border-b border-stone-300 focus:border-blue-500 focus:outline-none placeholder-stone-400 bg-transparent"
     />
    <textarea 
    ref={description}
    placeholder="Description...."
    className="p-2 text-stone-700 dark:text-stone-200 border-b border-stone-300 dark:border-stone-600 focus:border-blue-500 focus:outline-none resize-none h-40 placeholder-stone-400 bg-transparent"
    />
    <button className="self-end bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg shadow-sm transition"
    onClick={handleSave}
    >
     Save Note
    </button>
    </div>
    </main> 
}
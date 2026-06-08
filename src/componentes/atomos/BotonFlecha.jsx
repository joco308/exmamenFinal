

export default function BotonFlecha({onClick}){
    return(
        <button
            onClick={onClick}
            className="text-gray-500 text-2xl flex-shrink-0 bg-transparent border-none"
        >
            ›
        </button>
    );
}
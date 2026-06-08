

export default function BotonFlecha({onClick}){
    return(
        <button
            onClick={onClick}
            className="bg-red-600 text-white w-10 h-10 fext items-center justify-center text-x1 font-bold flex-shrink-0"
        >
            |
        </button>
    );
}
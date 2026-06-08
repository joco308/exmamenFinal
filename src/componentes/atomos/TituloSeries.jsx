

export default function TituloSeries({series, repeticiones}){
    return(
        <span className="text-white text-sm bg-red-600 px-2 py-1 inline-block">
            {series} series x {repeticiones} repeticiones
        </span>
    );
}
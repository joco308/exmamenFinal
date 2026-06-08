

export default function TituloSeries({series, repeticiones}){
    return(
        <span className="text-white text-sm px-2 py-1 inline-block">
            {series} series x {repeticiones} repeticiones
        </span>
    );
}
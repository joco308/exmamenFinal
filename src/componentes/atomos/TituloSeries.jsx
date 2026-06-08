

export default function TituloSeries({series, repeticiones}){
    return(
        <span className="text-gray-400 text-sm">
            {series} series x {repeticiones} repeticiones
        </span>
    );
}
import TarjetaEjericio from "../moleculas/TarjetaEjercicio";

export default function ListaEjercicios({ejercicios}){
    return(
        <div className="bg-gray-900 border border-gray-600 w-full">
            <div className="flex justify-between items-center bg-gray-800 px-4 py-3 border-b border-gray-700">
                <h1 className="text-white font-bold text-2xl">Ejercicios</h1>
                <span className="text-white font-bold text-xl">{ejercicios.length}</span>
            </div>
            <div className="flex flex-col divide-y divide-gray-700">
                {ejercicios.map((ejercicio, index) => (
                    <TarjetaEjericio
                        key={index}
                        imagen={ejercicio.imagen}
                        alt={ejercicio.alt}
                        titulo={ejercicio.titulo}
                        series={ejercicio.series}
                        repeticiones={ejercicio.repeticiones}
                        onClick={ejercicio.onClick}
                    />
                ))}
            </div>
        </div>
    );
}
import TarjetaEjercicio from "../moleculas/TarjetaEjercicio";

export default function ListaEjercicios({ ejercicios }) {
  return (
    <div className="bg-[#111113] min-h-screen max-w-md mx-auto">
      <p className="text-gray-500 text-xs px-4 pt-3">info</p>
      <div className="flex justify-between items-center px-4 py-2">
        <h1 className="text-white font-bold text-2xl">Exercícios</h1>
        <span className="text-white font-bold text-xl">{ejercicios.length}</span>
      </div>
      <div className="flex flex-col gap-[1px]">
        {ejercicios.map((ejercicio, index) => (
          <TarjetaEjercicio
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
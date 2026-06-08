import ImagenEjericio from "../atomos/ImagenEjercicio";
import TituloEjericio from "../atomos/TituloEjericio";
import TituloSeries from "../atomos/TituloSeries";
import BotonFlecha from "../atomos/BotonFlecha";


export default function TarjetaEjercicio({ imagen, alt, titulo, series, repeticiones, onClick }) {
  return (
    <div>
      <p className="text-gray-500 text-xs px-4 pt-1">item</p>
      <div className="flex items-center bg-[#1c1c1e] px-4 py-3 gap-4">
        <ImagenEjericio src={imagen} alt={alt} />
        <div className="flex flex-col gap-1 flex-1">
          <TituloEjericio titulo={titulo} />
          <TituloSeries series={series} repeticiones={repeticiones} />
        </div>
        <BotonFlecha onClick={onClick} />
      </div>
    </div>
  );
}
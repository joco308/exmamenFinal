import ImagenEjericio from "../atomos/ImagenEjercicio";
import TituloEjericio from "../atomos/TituloEjericio";
import TituloSeries from "../atomos/TituloSeries";
import BotonFlecha from "../atomos/BotonFlecha";


export default function TarjetaEjericio({imagen, alt, titulo, series, repeticiones, onClick}){
    return(
        <div className="flex items-center bg-gray-800 border border-gray-700 p-3 gap-3">
            <ImagenEjericio src={imagen} alt={alt}/>
            <div className="flex flex-col gap-2 flex-2">
                <TituloEjericio titulo={titulo} />
                <TituloSeries series={series} repeticiones={repeticiones} />
            </div>
            <BotonFlecha onClick={onClick} />
        </div>
    );
}
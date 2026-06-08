import Image from "next/image";


export default function ImagenEjericio({src, alt}){
    return(
        <Image
            src={src}
            alt={alt}
            width={200}
            height={200}
            className="w-16 h-16 object-cover rounded-md flex-shrink-0"
        ></Image>
    );
}
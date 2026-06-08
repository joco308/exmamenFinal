import ListaEjercicios from "@/componentes/organismos/ListaEjericios";

const ejercicios = [
  { imagen: "/1.jpg", alt: "Puxada frontal", titulo: "Puxada frontal", series: 3, repeticiones: 12 },
  { imagen: "/2.png", alt: "Remada curvada", titulo: "Remada curvada", series: 3, repeticiones: 12 },
  { imagen: "/3.png", alt: "Remada unilateral", titulo: "Remada unilateral", series: 3, repeticiones: 12 },
  { imagen: "/4.png", alt: "Levantamento terra", titulo: "Levantamento terra", series: 3, repeticiones: 12 },
];

export default function Page() {
  return (
    <main className="bg-[#111113] min-h-screen w-500">
      <ListaEjercicios ejercicios={ejercicios} />
    </main>
  );
}

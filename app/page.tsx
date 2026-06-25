import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    
     <div className="flex flex-col flex-1 items-center justify-center space-y-5">
      <h2>Examen 2 Parcial Desarrollo web</h2>
      <Link className="bg-white rounded-md text-black p-2" href="/CategoriaPromedio">Categoria por Promedio</Link>
      <Link className="bg-white rounded-md text-black p-2" href="/ProductosMarca">Productos por Marca</Link>
    </div>
  );
}

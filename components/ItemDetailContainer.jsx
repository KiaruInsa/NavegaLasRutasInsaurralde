import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ItemDetail from "./ItemDetail";

const productos = [
  { id: 1, nombre: "Remera", descripcion: "Remera de algodón, muy cómoda." },
  { id: 2, nombre: "Zapatillas", descripcion: "Zapatillas deportivas." },
  { id: 3, nombre: "Collar", descripcion: "Collar de plata con dije." },
];

function ItemDetailContainer() {
  const [item, setItem] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    const getData = new Promise((resolve) => {
      setTimeout(() => {
        resolve(productos.find((p) => p.id === Number(id)));
      }, 1000);
    });

    getData.then((res) => setItem(res));
  }, [id]);

  return (
    <div style={{textAlign:'center',marginTop:'30px'}}>
      {item ? <ItemDetail item={item} /> : <p>Cargando...</p>}
    </div>
  );
}

export default ItemDetailContainer;

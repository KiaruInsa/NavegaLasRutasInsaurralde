import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ItemList from "./ItemList";

const productos = [
  { id: 1, nombre: "Remera", categoria: "ropa" },
  { id: 2, nombre: "Zapatillas", categoria: "calzado" },
  { id: 3, nombre: "Collar", categoria: "accesorios" },
];

function ItemListContainer({ greeting }) {
  const [items, setItems] = useState([]);
  const { categoriaId } = useParams();

  useEffect(() => {
    const getData = new Promise((resolve) => {
      setTimeout(() => {
        resolve(categoriaId ? productos.filter(p => p.categoria === categoriaId) : productos);
      }, 1000);
    });

    getData.then((res) => setItems(res));
  }, [categoriaId]);

  return (
    <div style={{textAlign:'center',marginTop:'20px'}}>
      <h2>{greeting}</h2>
      <ItemList productos={items} />
    </div>
  );
}

export default ItemListContainer;

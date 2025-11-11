import { Link } from "react-router-dom";

function Item({ producto }) {
  return (
    <div style={{border:'1px solid #ccc',padding:'10px',width:'150px'}}>
      <h4>{producto.nombre}</h4>
      <p>Categoría: {producto.categoria}</p>
      <Link to={`/item/${producto.id}`}>Ver detalle</Link>
    </div>
  );
}

export default Item;

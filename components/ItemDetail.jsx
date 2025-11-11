function ItemDetail({ item }) {
  return (
    <div>
      <h2>{item.nombre}</h2>
      <p>{item.descripcion}</p>
      <button>Agregar al carrito</button>
    </div>
  );
}

export default ItemDetail;

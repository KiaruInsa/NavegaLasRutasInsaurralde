import Item from "./Item";

function ItemList({ productos }) {
  return (
    <div style={{display:'flex',justifyContent:'center',gap:'20px',flexWrap:'wrap',marginTop:'20px'}}>
      {productos.map((p) => (
        <Item key={p.id} producto={p} />
      ))}
    </div>
  );
}

export default ItemList;

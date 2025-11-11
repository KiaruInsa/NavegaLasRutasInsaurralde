import { Link } from "react-router-dom";
import CartWidget from "./CartWidget";

function NavBar() {
  return (
    <nav style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'10px 20px',background:'#f4f4f4'}}>
      <Link to="/" style={{textDecoration:'none',color:'black'}}>
        <h1>Mi Tienda</h1>
      </Link>
      <div style={{display:'flex',gap:'15px'}}>
        <Link to="/categoria/ropa">Ropa</Link>
        <Link to="/categoria/accesorios">Accesorios</Link>
        <Link to="/categoria/calzado">Calzado</Link>
      </div>
      <CartWidget />
    </nav>
  );
}

export default NavBar;

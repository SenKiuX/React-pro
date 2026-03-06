export default function Navbar( {brand, cartCount} ){ {
    return(
        <nav>
            <h2>{brand}</h2>
            <ul>
                <li>Inicio</li>
                <li>Productos</li>
                <li>>Contacto</li>
                <li ClassName="bg-blue-600 px-3 py-1 rounded " >Carrito ({cartCount})</li>
            </ul>

        </nav>

    );

}
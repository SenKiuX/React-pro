import { useState } from "react";


export default function ProductCard({name, price}){
    const [added, setAdded] = useState(false);
    return(

        <div className="border p-6 rounded shadow-md">
            <h3>{name}</h3>
            <p>{price}</p>
            <button
            onClick={() => setAdded(true)}
            className={'mt-4 px-4 py-2 rounded text-white  $ (added ? "bg-green-500" : "bg-blue-600")'}
            >

                {added ? "Agregado" : "Agregar al carrito"}
            </button>
        </div>

    
    );

}

/*  
    - Cada tarjeta tiene su propio estado interno 
    - Added controla si ya se agrego o no 
    - el botton cambia :
    -Texto 
    -Color
    -Accion 

    Esto se le conoce como reactividad en react
*/ 
import { useState } from "react";

function TarjetaNoticia({ info }) {

    const [esFavorita, setEsFavorita] = useState(false);

    function cambiarFavorito() {
        setEsFavorita(!esFavorita);
    }

    return (
        <article className="card">

            <h2>{info.title}</h2>

            <p>{info.body}</p>

            <button onClick={cambiarFavorito}>
                {esFavorita ? "★ Favorita" : "☆ Agregar a favoritos"}
            </button>

        </article>
    );
}

export default TarjetaNoticia;
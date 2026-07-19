import { useEffect, useState } from "react";
import TarjetaNoticia from "./TarjetaNoticia";

function ListaNoticias() {

    const [noticias, setNoticias] = useState([]);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {

        fetch("https://jsonplaceholder.typicode.com/posts")

            .then((respuesta) => respuesta.json())

            .then((data) => {
                setNoticias(data.slice(0, 12));
                setCargando(false);
            })

            .catch((error) => {
                console.log(error);
                setCargando(false);
            });

    }, []);

    if (cargando) {
        return <h2 className="mensaje-estado">Cargando noticias...</h2>;
    }

    return (

        <div className="lista-noticias">

            {
                noticias.map((noticia) => (

                    <TarjetaNoticia
                        key={noticia.id}
                        info={noticia}
                    />

                ))
            }

        </div>

    );

}

export default ListaNoticias;
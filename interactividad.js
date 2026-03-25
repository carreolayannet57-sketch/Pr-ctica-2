document.addEventListener("DOMContentLoaded", function() {
    fetch("contenido.xml")
        .then(response => response.text())
        .then(data => {
            const parser = new DOMParser();
            const xml = parser.parseFromString(data, "application/xml");
            const contenido = document.getElementById("contenido");
            const articulo = xml.getElementsByTagName("articulo")[0];

            contenido.innerHTML = "";

            if (!articulo) {
                contenido.textContent = "El archivo contenido.xml está vacío o no tiene artículos.";
                return;
            }

            const titulo = articulo.getElementsByTagName("titulo")[0];
            const autor = articulo.getElementsByTagName("autor")[0];
            const resumen = articulo.getElementsByTagName("resumen")[0];
            const secciones = articulo.getElementsByTagName("seccion");

            if (titulo) {
                const h2 = document.createElement("h2");
                h2.textContent = titulo.textContent;
                h2.className = "articulo-titulo";
                contenido.appendChild(h2);
            }

            if (autor) {
                const pAutor = document.createElement("p");
                pAutor.textContent = "Autor: " + autor.textContent;
                pAutor.className = "articulo-autor";
                contenido.appendChild(pAutor);
            }

            if (resumen) {
                const pResumen = document.createElement("p");
                pResumen.textContent = resumen.textContent;
                pResumen.className = "articulo-resumen";
                contenido.appendChild(pResumen);
            }

            if (secciones.length > 0) {
                const seccionWrapper = document.createElement("div");
                seccionWrapper.className = "articulo-secciones";

                Array.from(secciones).forEach(seccion => {
                    const secTitulo = seccion.getElementsByTagName("titulo")[0];
                    const secContenido = seccion.getElementsByTagName("contenido")[0];

                    const secDiv = document.createElement("div");
                    secDiv.className = "seccion";

                    if (secTitulo) {
                        const h3 = document.createElement("h3");
                        h3.textContent = secTitulo.textContent;
                        h3.className = "seccion-titulo";
                        secDiv.appendChild(h3);
                    }

                    if (secContenido) {
                        const p = document.createElement("p");
                        p.textContent = secContenido.textContent;
                        p.className = "seccion-contenido";
                        secDiv.appendChild(p);
                    }

                    seccionWrapper.appendChild(secDiv);
                });

                contenido.appendChild(seccionWrapper);
            }
        })
        .catch(error => {
            const contenido = document.getElementById("contenido");
            contenido.textContent = "No se pudo cargar el contenido.";
            console.error(error);
        });
});
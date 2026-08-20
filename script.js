// ======================================================
// FORMULARIO
// ======================================================

const formulario =
    document.getElementById("formulario");

const nombre =
    document.getElementById("nombre");

const correo =
    document.getElementById("correo");

const clave =
    document.getElementById("clave");

const confirmarClave =
    document.getElementById("confirmarClave");

const terminos =
    document.getElementById("terminos");

const nivelClave =
    document.getElementById("nivelClave");

const textoClave =
    document.getElementById("textoClave");

const errorNombre =
    document.getElementById("errorNombre");

const errorCorreo =
    document.getElementById("errorCorreo");

const errorClave =
    document.getElementById("errorClave");

const errorConfirmar =
    document.getElementById("errorConfirmar");

const errorTerminos =
    document.getElementById("errorTerminos");

const mensajeExito =
    document.getElementById("mensajeExito");


// RegEx para validar correo

const correoRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


// ---------- Validar nombre ----------

nombre.addEventListener("input", () => {

    if (nombre.value.trim() === "") {

        errorNombre.textContent =
            "El nombre es obligatorio.";

    } else if (nombre.value.trim().length < 3) {

        errorNombre.textContent =
            "El nombre debe tener mínimo 3 caracteres.";

    } else {

        errorNombre.textContent = "";
    }

});


// ---------- Validar correo ----------

correo.addEventListener("input", () => {

    if (correo.value.trim() === "") {

        errorCorreo.textContent =
            "El correo es obligatorio.";

    } else if (!correoRegex.test(correo.value)) {

        errorCorreo.textContent =
            "Ingresa un correo válido.";

    } else {

        errorCorreo.textContent = "";
    }

});


// ---------- Fortaleza de contraseña ----------

clave.addEventListener("input", () => {

    const valor = clave.value;

    let puntos = 0;


    if (valor.length >= 8) {
        puntos++;
    }

    if (/[A-Z]/.test(valor)) {
        puntos++;
    }

    if (/[a-z]/.test(valor)) {
        puntos++;
    }

    if (/[0-9]/.test(valor)) {
        puntos++;
    }

    if (/[^A-Za-z0-9]/.test(valor)) {
        puntos++;
    }


    if (valor.length === 0) {

        nivelClave.style.width = "0%";

        textoClave.textContent = "";

    } else if (puntos <= 2) {

        nivelClave.style.width = "30%";

        textoClave.textContent =
            "Contraseña débil";

    } else if (puntos <= 4) {

        nivelClave.style.width = "70%";

        textoClave.textContent =
            "Contraseña media";

    } else {

        nivelClave.style.width = "100%";

        textoClave.textContent =
            "Contraseña fuerte";
    }

});


// ---------- Confirmar contraseña ----------

confirmarClave.addEventListener(
    "input",
    () => {

        if (confirmarClave.value === "") {

            errorConfirmar.textContent =
                "Debes confirmar la contraseña.";

        } else if (
            confirmarClave.value !== clave.value
        ) {

            errorConfirmar.textContent =
                "Las contraseñas no coinciden.";

        } else {

            errorConfirmar.textContent = "";
        }

    }
);


// ---------- Enviar formulario ----------

formulario.addEventListener(
    "submit",
    (evento) => {

        evento.preventDefault();

        let valido = true;


        if (nombre.value.trim() === "") {

            errorNombre.textContent =
                "El nombre es obligatorio.";

            valido = false;
        }


        if (
            correo.value.trim() === "" ||
            !correoRegex.test(correo.value)
        ) {

            errorCorreo.textContent =
                "Ingresa un correo válido.";

            valido = false;
        }


        if (clave.value.length < 8) {

            errorClave.textContent =
                "La contraseña debe tener mínimo 8 caracteres.";

            valido = false;

        } else {

            errorClave.textContent = "";
        }


        if (
            confirmarClave.value !== clave.value
        ) {

            errorConfirmar.textContent =
                "Las contraseñas no coinciden.";

            valido = false;
        }


        if (!terminos.checked) {

            errorTerminos.textContent =
                "Debes aceptar los términos.";

            valido = false;

        } else {

            errorTerminos.textContent = "";
        }


        if (valido) {

            mensajeExito.textContent =
                "✅ Registro realizado correctamente.";

            formulario.reset();

            nivelClave.style.width = "0%";

            textoClave.textContent = "";

        } else {

            mensajeExito.textContent = "";
        }

    }
);



// ======================================================
// FILTRO DE PRODUCTOS
// ======================================================


const productos = [

    {
        nombre: "Camiseta negra",
        precio: 45000,
        categoria: "ropa"
    },

    {
        nombre: "Sudadera azul",
        precio: 85000,
        categoria: "ropa"
    },

    {
        nombre: "Pantalón cargo",
        precio: 95000,
        categoria: "ropa"
    },

    {
        nombre: "Audífonos inalámbricos",
        precio: 120000,
        categoria: "tecnologia"
    },

    {
        nombre: "Teclado mecánico",
        precio: 180000,
        categoria: "tecnologia"
    },

    {
        nombre: "Mouse inalámbrico",
        precio: 75000,
        categoria: "tecnologia"
    },

    {
        nombre: "Collar plateado",
        precio: 35000,
        categoria: "accesorios"
    },

    {
        nombre: "Mochila negra",
        precio: 90000,
        categoria: "accesorios"
    }

];


const buscador =
    document.getElementById("buscador");

const categoria =
    document.getElementById("categoria");

const contenedorProductos =
    document.getElementById("productos");

const cantidad =
    document.getElementById("cantidad");


// ---------- Mostrar productos ----------

function mostrarProductos(lista) {

    contenedorProductos.innerHTML = "";

    cantidad.textContent =
        `${lista.length} producto(s) encontrado(s)`;


    if (lista.length === 0) {

        contenedorProductos.innerHTML = `
            <p class="sin-resultados">
                ❌ No se encontraron productos.
            </p>
        `;

        return;
    }


    lista.forEach(producto => {

        const tarjeta =
            document.createElement("article");

        tarjeta.classList.add("producto");


        const titulo =
            document.createElement("h3");

        titulo.textContent =
            producto.nombre;


        const precio =
            document.createElement("p");

        precio.classList.add("precio");

        precio.textContent =
            `$${producto.precio.toLocaleString("es-CO")}`;


        const tipo =
            document.createElement("p");

        tipo.classList.add(
            "categoria-producto"
        );

        tipo.textContent =
            `Categoría: ${producto.categoria}`;


        tarjeta.appendChild(titulo);

        tarjeta.appendChild(precio);

        tarjeta.appendChild(tipo);


        contenedorProductos.appendChild(
            tarjeta
        );

    });

}


// ---------- Filtrar productos ----------

function filtrarProductos() {

    const texto =
        buscador.value
            .toLowerCase()
            .trim();


    const categoriaSeleccionada =
        categoria.value;


    const resultados =
        productos.filter(producto => {

            const coincideNombre =
                producto.nombre
                    .toLowerCase()
                    .includes(texto);


            const coincideCategoria =
                categoriaSeleccionada === "todos" ||
                producto.categoria ===
                categoriaSeleccionada;


            return (
                coincideNombre &&
                coincideCategoria
            );

        });


    mostrarProductos(resultados);

}


// Buscar mientras escribe

buscador.addEventListener(
    "input",
    filtrarProductos
);


// Filtrar por categoría

categoria.addEventListener(
    "change",
    filtrarProductos
);


// Mostrar productos al iniciar

mostrarProductos(productos);



// ======================================================
// CONSUMO DE API
// ======================================================


const btnCargar =
    document.getElementById("btnCargar");

const loader =
    document.getElementById("loader");

const mensajeError =
    document.getElementById("mensajeError");

const usuarios =
    document.getElementById("usuarios");


// ---------- Obtener usuarios ----------

async function cargarUsuarios() {

    // Mostrar Loader

    loader.classList.remove("oculto");


    // Ocultar error anterior

    mensajeError.classList.add("oculto");


    // Desactivar botón

    btnCargar.disabled = true;


    // Limpiar usuarios

    usuarios.innerHTML = "";


    try {

        const respuesta =
            await fetch(
                "https://jsonplaceholder.typicode.com/users"
            );


        // Comprobar respuesta

        if (!respuesta.ok) {

            throw new Error(
                `Error HTTP: ${respuesta.status}`
            );

        }


        // Convertir a JSON

        const datos =
            await respuesta.json();


        // DocumentFragment

        const fragmento =
            document.createDocumentFragment();


        // Crear tarjetas

        datos.forEach(usuario => {

            const tarjeta =
                document.createElement("article");


            tarjeta.classList.add(
                "usuario"
            );


            const titulo =
                document.createElement("h3");

            titulo.textContent =
                usuario.name;


            const username =
                document.createElement("p");

            username.textContent =
                `Usuario: ${usuario.username}`;


            const correo =
                document.createElement("p");

            correo.textContent =
                `Correo: ${usuario.email}`;


            const ciudad =
                document.createElement("p");

            ciudad.textContent =
                `Ciudad: ${usuario.address.city}`;


            tarjeta.appendChild(titulo);

            tarjeta.appendChild(username);

            tarjeta.appendChild(correo);

            tarjeta.appendChild(ciudad);


            fragmento.appendChild(
                tarjeta
            );

        });


        // Insertar todos los elementos

        usuarios.appendChild(
            fragmento
        );


    } catch (error) {

        console.error(
            "Error:",
            error
        );


        mensajeError.textContent =
            "❌ No fue posible obtener los usuarios. Verifica tu conexión a Internet.";

        mensajeError.classList.remove(
            "oculto"
        );


    } finally {

        // Ocultar Loader

        loader.classList.add(
            "oculto"
        );


        // Activar botón

        btnCargar.disabled = false;

    }

}


// Evento del botón

btnCargar.addEventListener(
    "click",
    cargarUsuarios
);
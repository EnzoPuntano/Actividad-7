// INDEXEDDB
let db;

const request = indexedDB.open("CompareInstaDB", 1);

request.onupgradeneeded = function(e) {
    db = e.target.result;

    db.createObjectStore("productos", {
        keyPath: "id",
        autoIncrement: true
    });
};

request.onsuccess = function(e) {
    db = e.target.result;
};

request.onerror = function() {
    console.log("Error al abrir IndexedDB");
};

// VALIDACION PRECIO
const precio = document.getElementById("precio");

precio.addEventListener("input", () => {
    if (precio.value <= 0) {
        precio.style.border = "2px solid red";
    } else {
        precio.style.border = "2px solid green";
    }
});

// PREVIEW IMAGEN
const inputImagen = document.getElementById("imagen");
const preview = document.getElementById("preview");

inputImagen.addEventListener("change", () => {
    const file = inputImagen.files[0];

    if (file) {
        const reader = new FileReader();

        reader.onload = function(e) {
            preview.src = e.target.result;
            preview.style.display = "block";
        };

        reader.readAsDataURL(file);
    }
});

// GUARDAR EN INDEXEDDB
function guardarProducto(producto) {
    const transaction = db.transaction(["productos"], "readwrite");
    const store = transaction.objectStore("productos");

    store.add(producto);
}

// ENVIO FORMULARIO
document.getElementById("form").addEventListener("submit", function(e) {
    e.preventDefault();

    const producto = {
        nombre: document.getElementById("nombre").value,
        precio: document.getElementById("precio").value,
        tienda: document.getElementById("tienda").value,
        categoria: document.getElementById("categoria").value,
        imagen: preview.src || ""
    };

    guardarProducto(producto);

    Toastify({
        text: "Producto '" + producto.nombre + "' guardado correctamente",
        duration: 3000,
        gravity: "top",
        position: "right",
        style: {
            background: "#0b1f5c"
        }
    }).showToast();

    this.reset();
    preview.style.display = "none";
});
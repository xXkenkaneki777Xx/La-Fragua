function cargarTabla() {
    var tabla = document.getElementById("tablaProductos");
    var sol = new XMLHttpRequest();
    var datos = new FormData();

    datos.append("opc", "productos");
    datos.append("acc", "cargar");

    sol.addEventListener("load", function (e) {
        tabla.innerHTML = e.target.responseText;
    });
    sol.open("POST", "listar.php");
    sol.send(datos);
}

function eliminarRegistro(sku) {
    if (!confirm("¿Deseas eliminar este registro?")) {
        return;
    }
    var sol = new XMLHttpRequest();
    var datos = new FormData();

    datos.append("opc", "productos");
    datos.append("acc", "eliminar");
    datos.append("sku", sku);

    sol.addEventListener("load", function (e) {
        alert(e.target.responseText);
        cargarTabla();
    });
    sol.open("POST", "producto_eliminar.php")
}

function mostrarAgregar() {
    var cont = document.getElementById("contenedor");
    var sol = new XMLHttpRequest();
    var datos = new FormData();

    datos.append("opc", "productos");
    datos.append("acc", "mostrarAgregar");

    sol.addEventListener("load", function (e) {
        cont.innerHTML = e.target.responseText;
    });
    sol.open("POST", "");
    sol.send(datos);
}

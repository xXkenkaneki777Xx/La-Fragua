function cargarTabla() {
    var tabla = document.getElementById("tablaProductos");
    var sol = new XMLHttpRequest();
    var datos = new FormData();

    datos.append("opc", "productos");
    datos.append("acc", "cargar");

    sol.addEventListener("load", function () {
        if (sol.readyState === 4 && sol.status === 200) {
            var respuesta = JSON.parse(sol.responseText);
            var filas = "";
            respuesta.data.forEach(function (p) {
                var estado = p.stock_actual <= p.stock_minimo
                    ? '<span class="badge bg-danger">Crítico</span>'
                    : '<span class="badge bg-success">Óptimo</span>';
                filas += "<tr>" +
                    "<td>" + p.sku + "</td>" +
                    "<td>" + p.nombre + "</td>" +
                    "<td>" + p.categoria + "</td>" +
                    "<td>$" + p.precio_unitario + "</td>" +
                    "<td>" + p.stock_actual + "</td>" +
                    "<td>" + estado + "</td>" +
                    "<td>" +
                    '<button class="btn btn-sm btn-outline-primary me-1" ' +
                    'data-bs-toggle="modal" data-bs-target="#modalMovimiento" ' +
                    'data-id="' + p.id + '" data-nombre="' + p.nombre + '">Movimiento</button>' +
                    '<button class="btn btn-sm btn-outline-danger btn-eliminar" ' +
                    'data-id="' + p.id + '" onclick="eliminarRegistro(\'' + p.sku + '\')">Eliminar</button>' +
                    "</td>" +
                    "</tr>";
            });
            tabla.innerHTML = filas;
        }
    });
    sol.open("POST", "api/productos_listar.php");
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
    datos.append("id", sku);

    sol.addEventListener("load", function (e) {
        alert(e.target.responseText);
        cargarTabla();
    });
    sol.open("POST", "api/producto_eliminar.php");
    sol.send(datos);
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
    sol.open("POST", "api/producto_crear.php");
    sol.send(datos);
}
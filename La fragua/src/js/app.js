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
    cont.innerHTML =
        '<div class="card my-3">' +
        '  <div class="card-body">' +
        '    <h5 class="card-title">Nuevo producto</h5>' +
        '    <form id="formProducto">' +
        '      <div class="row g-2">' +
        '        <div class="col-12 col-md-4">' +
        '          <label class="form-label">SKU</label>' +
        '          <input type="text" class="form-control" id="sku" required>' +
        '        </div>' +
        '        <div class="col-12 col-md-8">' +
        '          <label class="form-label">Nombre</label>' +
        '          <input type="text" class="form-control" id="nombre" required>' +
        '        </div>' +
        '        <div class="col-12 col-md-4">' +
        '          <label class="form-label">Categoría</label>' +
        '          <select class="form-select" id="categoria_id" required>' +
        '            <option value="">Selecciona una categoría</option>' +
        '            <option value="1">Herramienta eléctrica</option>' +
        '            <option value="2">Tornillería</option>' +
        '            <option value="3">Soldadura</option>' +
        '            <option value="4">Equipo de protección</option>' +
        '          </select>' +
        '        </div>' +
        '        <div class="col-12 col-md-4">' +
        '          <label class="form-label">Precio unitario</label>' +
        '          <input type="number" step="0.01" min="0" class="form-control" id="precio_unitario" required>' +
        '        </div>' +
        '        <div class="col-6 col-md-2">' +
        '          <label class="form-label">Stock actual</label>' +
        '          <input type="number" min="0" class="form-control" id="stock_actual" required>' +
        '        </div>' +
        '        <div class="col-6 col-md-2">' +
        '          <label class="form-label">Stock mínimo</label>' +
        '          <input type="number" min="0" class="form-control" id="stock_minimo" required>' +
        '        </div>' +
        '      </div>' +
        '      <div class="mt-3">' +
        '        <button type="button" class="btn btn-primary me-2" onclick="guardarProducto()">Agregar</button>' +
        '        <button type="button" class="btn btn-secondary" onclick="cancelarAgregar()">Cancelar</button>' +
        '      </div>' +
        '    </form>' +
        '  </div>' +
        '</div>';
}

function cancelarAgregar() {
    document.getElementById("contenedor").innerHTML = "";
}

function guardarProducto() {
    var sol = new XMLHttpRequest();
    var datos = new FormData();

    datos.append("sku", document.getElementById("sku").value);
    datos.append("nombre", document.getElementById("nombre").value);
    datos.append("categoria_id", document.getElementById("categoria_id").value);
    datos.append("precio_unitario", document.getElementById("precio_unitario").value);
    datos.append("stock_actual", document.getElementById("stock_actual").value);
    datos.append("stock_minimo", document.getElementById("stock_minimo").value);

    sol.addEventListener("load", function () {
        if (sol.readyState === 4 && sol.status === 200) {
            var respuesta = JSON.parse(sol.responseText);
            alert(respuesta.mensaje);
            if (respuesta.status === "success") {
                cancelarAgregar();
                cargarTabla();
            }
        }
    });
    sol.open("POST", "api/producto_crear.php");
    sol.send(datos);
}
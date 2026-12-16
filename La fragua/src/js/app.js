var listaProductos = [];
var instanciaModalProducto = null;

function obtenerModalProducto() {
    var el = document.getElementById("modalProducto");
    if (!instanciaModalProducto) {
        instanciaModalProducto = new bootstrap.Modal(el);
    }
    return instanciaModalProducto;
}

function mostrarToast(mensaje, tipo) {
    var toastEl = document.getElementById("toastAlerta");
    var textoEl = document.getElementById("toastMensaje");

    toastEl.classList.remove("bg-success", "bg-danger", "bg-warning", "text-dark");
    if (tipo === "error") {
        toastEl.classList.add("bg-danger");
    } else if (tipo === "warning") {
        toastEl.classList.add("bg-warning", "text-dark");
    } else {
        toastEl.classList.add("bg-success");
    }

    textoEl.textContent = mensaje;
    var toast = bootstrap.Toast.getOrCreateInstance(toastEl);
    toast.show();
}

function pintarTabla(productos) {
    listaProductos = productos;
    var tabla = document.getElementById("tablaProductos");
    var filas = "";
    productos.forEach(function (p) {
        var stockActual = Number(p.stock_actual);
        var stockMinimo = Number(p.stock_minimo);
        var estado = stockActual <= stockMinimo
            ? '<span class="badge bg-danger">Crítico</span>'
            : '<span class="badge bg-success">Óptimo</span>';
        filas += "<tr>" +
            "<td>" + p.sku + "</td>" +
            "<td>" + p.nombre + "</td>" +
            "<td>" + p.categoria + "</td>" +
            "<td>$" + p.precio_unitario + "</td>" +
            "<td>" + stockActual + "</td>" +
            "<td>" + estado + "</td>" +
            "<td>" +
            '<button class="btn btn-sm btn-outline-success me-1" ' +
            'onclick="cambiarStock(' + p.id + ', \'ENTRADA\')">+1 Stock</button>' +
            '<button class="btn btn-sm btn-outline-warning me-1" ' +
            'onclick="cambiarStock(' + p.id + ', \'SALIDA\')">-1 Stock</button>' +
            '<button class="btn btn-sm btn-outline-primary me-1" ' +
            'data-id="' + p.id + '" onclick="modificarRegistro(\'' + p.sku + '\')">Modificar</button>' +
            '<button class="btn btn-sm btn-outline-danger btn-eliminar" ' +
            'data-id="' + p.id + '" onclick="eliminarRegistro(\'' + p.sku + '\')">Eliminar</button>' +
            "</td>" +
            "</tr>";
    });
    tabla.innerHTML = filas;
}

function actualizarKPI(productos) {
    var alertas = 0;
    var valor = 0;
    productos.forEach(function (p) {
        var stockActual = Number(p.stock_actual);
        var stockMinimo = Number(p.stock_minimo);
        var precio = Number(p.precio_unitario);
        if (stockActual <= stockMinimo) {
            alertas++;
        }
        valor += precio * stockActual;
    });
    document.getElementById("kpiTotal").textContent = productos.length;
    document.getElementById("kpiAlertas").textContent = alertas;
    document.getElementById("kpiValor").textContent = "$" + valor.toFixed(2);
}

function cambiarStock(idProducto, tipoMovimiento) {
    var prod = listaProductos.find(function (item) {
        return Number(item.id) === Number(idProducto);
    });
    if (!prod) {
        return;
    }

    var sol = new XMLHttpRequest();
    var datos = new FormData();

    datos.append("producto_id", prod.id);
    datos.append("tipo_movimiento", tipoMovimiento);
    datos.append("cantidad", 1);
    datos.append("observaciones", tipoMovimiento === "ENTRADA" ? "Entrada de 1 unidad" : "Salida de 1 unidad");

    sol.addEventListener("load", function () {
        if (sol.readyState === 4 && sol.status === 200) {
            var respuesta = JSON.parse(sol.responseText);
            if (respuesta.status === "success") {
                prod.stock_actual = respuesta.stock_actual;
                pintarTabla(listaProductos);
                actualizarKPI(listaProductos);
                cargarTabla();
                mostrarToast(respuesta.mensaje, "success");
            } else {
                mostrarToast(respuesta.mensaje, "error");
            }
        }
    });
    sol.open("POST", "api/movimiento_registrar.php");
    sol.send(datos);
}

function cargarTabla() {
    var sol = new XMLHttpRequest();

    sol.addEventListener("load", function () {
        if (sol.readyState === 4 && sol.status === 200) {
            var respuesta = JSON.parse(sol.responseText);
            pintarTabla(respuesta.data);
            actualizarKPI(respuesta.data);
        }
    });
    sol.open("GET", "api/productos_listar.php");
    sol.send();
}

document.getElementById("buscador").addEventListener("input", function () {
    var texto = this.value;
    var sol = new XMLHttpRequest();

    sol.addEventListener("load", function () {
        if (sol.readyState === 4 && sol.status === 200) {
            var respuesta = JSON.parse(sol.responseText);
            pintarTabla(respuesta.data);
        }
    });
    sol.open("GET", "api/buscar.php?q=" + encodeURIComponent(texto));
    sol.send();
});

function eliminarRegistro(sku) {
    if (!confirm("¿Deseas eliminar este registro?")) {
        return;
    }
    var sol = new XMLHttpRequest();
    var datos = new FormData();

    datos.append("opc", "productos");
    datos.append("acc", "eliminar");
    datos.append("id", sku);

    sol.addEventListener("load", function () {
        if (sol.readyState === 4 && sol.status === 200) {
            var respuesta = JSON.parse(sol.responseText);
            mostrarToast(respuesta.mensaje, respuesta.status === "success" ? "success" : "error");
            if (respuesta.status === "success") {
                cargarTabla();
            }
        }
    });
    sol.open("POST", "api/producto_eliminar.php");
    sol.send(datos);
}

function mostrarAgregar() {
    document.getElementById("modalProductoTitulo").textContent = "Nuevo producto";
    document.getElementById("cuerpoModalProducto").innerHTML =
        '<form id="formProducto">' +
        '  <div class="row g-2">' +
        '    <div class="col-12 col-md-4">' +
        '      <label class="form-label">SKU</label>' +
        '      <input type="text" class="form-control" id="sku" required>' +
        '    </div>' +
        '    <div class="col-12 col-md-8">' +
        '      <label class="form-label">Nombre</label>' +
        '      <input type="text" class="form-control" id="nombre" required>' +
        '    </div>' +
        '    <div class="col-12 col-md-4">' +
        '      <label class="form-label">Categoría</label>' +
        '      <select class="form-select" id="categoria_id" required>' +
        '        <option value="">Selecciona una categoría</option>' +
        '        <option value="1">Herramienta Eléctrica</option>' +
        '        <option value="2">Tornillería Especializada</option>' +
        '        <option value="3">Insumos de Soldadura</option>' +
        '        <option value="4">Equipo de Protección Personal</option>' +
        '      </select>' +
        '    </div>' +
        '    <div class="col-12 col-md-4">' +
        '      <label class="form-label">Precio unitario</label>' +
        '      <input type="number" step="0.01" min="0" class="form-control" id="precio_unitario" required>' +
        '    </div>' +
        '    <div class="col-6 col-md-2">' +
        '      <label class="form-label">Stock actual</label>' +
        '      <input type="number" min="0" class="form-control" id="stock_actual" required>' +
        '    </div>' +
        '    <div class="col-6 col-md-2">' +
        '      <label class="form-label">Stock mínimo</label>' +
        '      <input type="number" min="0" class="form-control" id="stock_minimo" required>' +
        '    </div>' +
        '  </div>' +
        '  <div class="mt-3 text-end">' +
        '    <button type="button" class="btn btn-secondary me-2" data-bs-dismiss="modal">Cancelar</button>' +
        '    <button type="button" class="btn btn-primary" onclick="guardarProducto()">Agregar</button>' +
        '  </div>' +
        '</form>';
    obtenerModalProducto().show();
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
            mostrarToast(respuesta.mensaje, respuesta.status === "success" ? "success" : "error");
            if (respuesta.status === "success") {
                obtenerModalProducto().hide();
                cargarTabla();
            }
        }
    });
    sol.open("POST", "api/producto_crear.php");
    sol.send(datos);
}

function modificarRegistro(sku) {
    var p = listaProductos.find(function (prod) {
        return prod.sku === sku;
    });
    if (!p) {
        return;
    }

    document.getElementById("modalProductoTitulo").textContent = "Modificar producto";
    document.getElementById("cuerpoModalProducto").innerHTML =
        '<form id="formEditar">' +
        '  <input type="hidden" id="edit_id" value="' + p.id + '">' +
        '  <div class="row g-2">' +
        '    <div class="col-12 col-md-4">' +
        '      <label class="form-label">SKU</label>' +
        '      <input type="text" class="form-control" id="edit_sku" value="' + p.sku + '" required>' +
        '    </div>' +
        '    <div class="col-12 col-md-8">' +
        '      <label class="form-label">Nombre</label>' +
        '      <input type="text" class="form-control" id="edit_nombre" value="' + p.nombre + '" required>' +
        '    </div>' +
        '    <div class="col-12 col-md-4">' +
        '      <label class="form-label">Categoría</label>' +
        '      <select class="form-select" id="edit_categoria_id" required>' +
        '        <option value="1">Herramienta Eléctrica</option>' +
        '        <option value="2">Tornillería Especializada</option>' +
        '        <option value="3">Insumos de Soldadura</option>' +
        '        <option value="4">Equipo de Protección Personal</option>' +
        '      </select>' +
        '    </div>' +
        '    <div class="col-12 col-md-2">' +
        '      <label class="form-label">Precio</label>' +
        '      <input type="number" step="0.01" min="0" class="form-control" id="edit_precio_unitario" value="' + p.precio_unitario + '" required>' +
        '    </div>' +
        '    <div class="col-6 col-md-3">' +
        '      <label class="form-label">Stock actual</label>' +
        '      <input type="number" min="0" class="form-control" id="edit_stock_actual" value="' + p.stock_actual + '" required>' +
        '    </div>' +
        '    <div class="col-6 col-md-3">' +
        '      <label class="form-label">Stock mínimo</label>' +
        '      <input type="number" min="0" class="form-control" id="edit_stock_minimo" value="' + p.stock_minimo + '" required>' +
        '    </div>' +
        '  </div>' +
        '  <div class="mt-3 text-end">' +
        '    <button type="button" class="btn btn-secondary me-2" data-bs-dismiss="modal">Cancelar</button>' +
        '    <button type="button" class="btn btn-primary" onclick="guardarModificacion()">Guardar cambios</button>' +
        '  </div>' +
        '</form>';

    if (p.categoria_id) {
        document.getElementById("edit_categoria_id").value = p.categoria_id;
    }

    obtenerModalProducto().show();
}

function guardarModificacion() {
    var sol = new XMLHttpRequest();
    var datos = new FormData();

    datos.append("id", document.getElementById("edit_id").value);
    datos.append("sku", document.getElementById("edit_sku").value);
    datos.append("nombre", document.getElementById("edit_nombre").value);
    datos.append("categoria_id", document.getElementById("edit_categoria_id").value);
    datos.append("precio_unitario", document.getElementById("edit_precio_unitario").value);
    datos.append("stock_actual", document.getElementById("edit_stock_actual").value);
    datos.append("stock_minimo", document.getElementById("edit_stock_minimo").value);

    sol.addEventListener("load", function () {
        if (sol.readyState === 4 && sol.status === 200) {
            var respuesta = JSON.parse(sol.responseText);
            mostrarToast(respuesta.mensaje, respuesta.status === "success" ? "success" : "error");
            if (respuesta.status === "success") {
                obtenerModalProducto().hide();
                cargarTabla();
            }
        }
    });
    sol.open("POST", "api/producto_editar.php");
    sol.send(datos);
}

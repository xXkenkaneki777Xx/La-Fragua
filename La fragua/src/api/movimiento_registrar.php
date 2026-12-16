<?php

require_once "conexion.php";
header("Content-Type: application/json; charset=utf-8");

$producto_id = $_POST["producto_id"];
$tipo = $_POST["tipo_movimiento"];
$cantidad = $_POST["cantidad"];
$obs = $_POST["observaciones"];

$consul = $con->query("SELECT stock_actual FROM productos WHERE id = " . $producto_id);
$prod = $consul->fetch_array(MYSQLI_ASSOC);

if (!$prod) {
    echo json_encode([
        "status" => "error",
        "mensaje" => "El producto no existe"
    ]);
    exit();
}

$stockActual = $prod["stock_actual"];

if ($tipo == "SALIDA" && $cantidad > $stockActual) {
    echo json_encode([
        "status" => "error",
        "mensaje" => "Stock insuficiente. Solo hay " . $stockActual . " disponibles"
    ]);
    exit();
}

if ($tipo == "ENTRADA") {
    $nuevoStock = $stockActual + $cantidad;
} else {
    $nuevoStock = $stockActual - $cantidad;
}

$act = $con->query("UPDATE productos SET stock_actual = " . $nuevoStock . " WHERE id = " . $producto_id);
$mov = $con->query("INSERT INTO movimientos_stock (producto_id, tipo_movimiento, cantidad, observaciones)
                    VALUES (" . $producto_id . ", '" . $tipo . "', " . $cantidad . ", '" . $obs . "')");

if ($act && $mov) {
    echo json_encode([
        "status" => "success",
        "mensaje" => "Movimiento registrado",
        "stock_actual" => $nuevoStock
    ]);
} else {
    echo json_encode([
        "status" => "error",
        "mensaje" => "Error al registrar el movimiento"
    ]);
}
?>

<?php

require_once "conexion.php";
header("Content-Type: application/json; charset=utf-8");

$producto_id = $_POST["producto_id"] ?? 0;
$tipo = $_POST["tipo_movimiento"] ?? "";
$cantidad = $_POST["cantidad"] ?? 0;
$obs = $_POST["observaciones"] ?? "";

if ($tipo !== "ENTRADA" && $tipo !== "SALIDA") {
    echo json_encode([
        "status" => "error",
        "mensaje" => "Tipo de movimiento no válido"
    ]);
    exit();
}

if ($cantidad <= 0) {
    echo json_encode([
        "status" => "error",
        "mensaje" => "La cantidad debe ser mayor a cero"
    ]);
    exit();
}

$stmt = $con->prepare("SELECT stock_actual FROM productos WHERE id = ?");
$stmt->bind_param("i", $producto_id);
$stmt->execute();
$prod = $stmt->get_result()->fetch_assoc();

if (!$prod) {
    echo json_encode([
        "status" => "error",
        "mensaje" => "El producto no existe"
    ]);
    exit();
}

$stockActual = $prod["stock_actual"];

if ($tipo === "SALIDA" && $cantidad > $stockActual) {
    echo json_encode([
        "status" => "error",
        "mensaje" => "Stock insuficiente. Solo hay " . $stockActual . " disponibles"
    ]);
    exit();
}

if ($tipo === "ENTRADA") {
    $nuevoStock = $stockActual + $cantidad;
} else {
    $nuevoStock = $stockActual - $cantidad;
}

$stmt = $con->prepare("UPDATE productos SET stock_actual = ? WHERE id = ?");
$stmt->bind_param("ii", $nuevoStock, $producto_id);
$act = $stmt->execute();

$stmt = $con->prepare("INSERT INTO movimientos_stock (producto_id, tipo_movimiento, cantidad, observaciones) VALUES (?, ?, ?, ?)");
$stmt->bind_param("isis", $producto_id, $tipo, $cantidad, $obs);
$mov = $stmt->execute();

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

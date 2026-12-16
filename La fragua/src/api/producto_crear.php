<?php

require_once "conexion.php";
header("Content-Type: application/json; charset=utf-8");

$sku = $_POST["sku"] ?? "";
$nombre = $_POST["nombre"] ?? "";
$categoria_id = $_POST["categoria_id"] ?? 0;
$precio = $_POST["precio_unitario"] ?? 0;
$stock_actual = $_POST["stock_actual"] ?? 0;
$stock_minimo = $_POST["stock_minimo"] ?? 0;

$sql = "INSERT INTO productos (sku, nombre, categoria_id, precio_unitario, stock_actual, stock_minimo)
        VALUES (?, ?, ?, ?, ?, ?)";

$stmt = $con->prepare($sql);
$stmt->bind_param("ssidii", $sku, $nombre, $categoria_id, $precio, $stock_actual, $stock_minimo);
$ejec = $stmt->execute();

if ($ejec) {
    echo json_encode([
        "status" => "success",
        "mensaje" => "Producto guardado",
        "id" => $con->insert_id
    ]);
} else {
    echo json_encode([
        "status" => "error",
        "mensaje" => "No se pudo guardar el producto"
    ]);
}

$stmt->close();
?>

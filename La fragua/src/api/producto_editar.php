<?php

require_once "conexion.php";
header("Content-Type: application/json; charset=utf-8");

$id = $_POST["id"] ?? 0;
$sku = $_POST["sku"] ?? "";
$nombre = $_POST["nombre"] ?? "";
$categoria_id = $_POST["categoria_id"] ?? 0;
$precio = $_POST["precio_unitario"] ?? 0;
$stock_actual = $_POST["stock_actual"] ?? 0;
$stock_minimo = $_POST["stock_minimo"] ?? 0;

$sql = "UPDATE productos
        SET sku = ?, nombre = ?, categoria_id = ?, precio_unitario = ?, stock_actual = ?, stock_minimo = ?
        WHERE id = ?";

$stmt = $con->prepare($sql);
$stmt->bind_param("ssidiii", $sku, $nombre, $categoria_id, $precio, $stock_actual, $stock_minimo, $id);
$ejec = $stmt->execute();

if ($ejec) {
    echo json_encode([
        "status" => "success",
        "mensaje" => "Producto actualizado correctamente"
    ]);
} else {
    echo json_encode([
        "status" => "error",
        "mensaje" => "No se pudo actualizar el producto"
    ]);
}

$stmt->close();
?>

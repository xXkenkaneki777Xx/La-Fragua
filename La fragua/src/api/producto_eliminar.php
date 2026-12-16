<?php

require_once "conexion.php";
header("Content-Type: application/json; charset=utf-8");

$sku = $_POST["id"] ?? "";

$stmt = $con->prepare("DELETE FROM productos WHERE sku = ?");
$stmt->bind_param("s", $sku);
$ejec = $stmt->execute();

if ($ejec && $stmt->affected_rows > 0) {
    echo json_encode([
        "status" => "success",
        "mensaje" => "Producto eliminado"
    ]);
} else {
    echo json_encode([
        "status" => "error",
        "mensaje" => "No se pudo eliminar el producto"
    ]);
}

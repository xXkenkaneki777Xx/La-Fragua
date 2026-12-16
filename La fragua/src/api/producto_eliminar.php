<?php

require_once "conexion.php";
header("Content-Type: application/json; charset=utf-8");

$sku = $_POST["id"] ?? "";

if ($sku === "") {
    echo json_encode([
        "status" => "error",
        "mensaje" => "No se recibió el SKU del producto"
    ]);
    exit();
}

$stmtId = $con->prepare("SELECT id FROM productos WHERE sku = ?");
$stmtId->bind_param("s", $sku);
$stmtId->execute();
$res = $stmtId->get_result();
$prod = $res->fetch_array(MYSQLI_ASSOC);
$stmtId->close();

if (!$prod) {
    echo json_encode([
        "status" => "error",
        "mensaje" => "No se encontró un producto con ese SKU"
    ]);
    exit();
}

$productoId = (int) $prod["id"];

$stmtMov = $con->prepare("DELETE FROM movimientos_stock WHERE producto_id = ?");
$stmtMov->bind_param("i", $productoId);
$stmtMov->execute();
$stmtMov->close();

$stmt = $con->prepare("DELETE FROM productos WHERE id = ?");
$stmt->bind_param("i", $productoId);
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

$stmt->close();
?>

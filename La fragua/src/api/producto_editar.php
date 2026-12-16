<?php

require_once "conexion.php";
header("Content-Type: application/json; charset=utf-8");

$id = $_POST["id"];
$sku = $_POST["sku"];
$nombre = $_POST["nombre"];
$categoria_id = $_POST["categoria_id"];
$precio = $_POST["precio_unitario"];
$stock_minimo = $_POST["stock_minimo"];

$sql = "UPDATE productos 
        SET sku = '" . $sku . "', 
            nombre = '" . $nombre . "', 
            categoria_id = " . $categoria_id . ", 
            precio_unitario = " . $precio . ", 
            stock_minimo = " . $stock_minimo . " 
        WHERE id = " . $id;

$ejec = $con->query($sql);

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
?>

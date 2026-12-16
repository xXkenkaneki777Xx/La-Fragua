<?php

require_once "conexion.php";
header("Content-Type: application/json; charset=utf-8");

$id = $_POST["id"];
$ejec = $con->query("DELETE FROM productos WHERE id = " . $id);

if ($ejec) {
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
?>

<?php

require_once "conexion.php";
header("Content-Type: application/json; charset=utf-8");

$datos = [];
$sql = "SELECT p.id, p.sku, p.nombre, p.categoria_id, c.nombre AS categoria, p.precio_unitario, p.stock_actual, p.stock_minimo
        FROM productos p
        INNER JOIN categorias c ON p.categoria_id = c.id
        ORDER BY p.id ASC";

$consul = $con->query($sql);
while ($ren = $consul->fetch_array(MYSQLI_ASSOC)) {
    $datos[] = $ren;
}

echo json_encode([
    "status" => "success",
    "data" => $datos
]);
?>

<?php

require_once "conexion.php";
header("Content-Type: application/json; charset=utf-8");

$q = "";
if (isset($_GET["q"])) {
    $q = $_GET["q"];
} elseif (isset($_POST["q"])) {
    $q = $_POST["q"];
}

$datos = [];
$sql = "SELECT p.id, p.sku, p.nombre, c.nombre AS categoria, p.precio_unitario, p.stock_actual, p.stock_minimo
        FROM productos p
        INNER JOIN categorias c ON p.categoria_id = c.id
        WHERE p.sku LIKE '%" . $q . "%' OR p.nombre LIKE '%" . $q . "%'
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

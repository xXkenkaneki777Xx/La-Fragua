<?php

$con = new mysqli("db", "root", "root_fragua", "la_fragua_db");
if (mysqli_connect_errno()) {
    exit();
}
$con->set_charset("utf8mb4");

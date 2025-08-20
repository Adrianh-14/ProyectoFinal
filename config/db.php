<?php
//Link de la pagina alojada: https://midominiofree.infinityfreeapp.com

$host = 'sql311.infinityfree.com'; 
$port = '3306'; 
$dbname = 'if0_39601700_libreria';
$username = 'if0_39601700'; 
$password = 'ErrzAEzysT5j'; 

try {
    $pdo = new PDO("mysql:host=$host;port=$port;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    //echo "Conexión exitosa a la base de datos";
} catch(PDOException $e) {
    die("Error de conexión: " . $e->getMessage());
}
?>
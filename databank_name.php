
<?php
//aanmaak in database, een game_id voor deze game te vinden hier staat het op 4 gecodeerd kan var aanpassen
//de user_id gebruik ik als primiere key moet nog gekopeld worden dan aan naam
//scores worden na spelen nrm zelf in de data base gestoken 
//alles steekt in scores

include "adodb5/adodb.inc.php";
include "adodb5/tohtml.inc.php";

function db_connect() {
    $db = ADONewConnection('mysqli');
    $hostname = "localhost";
    $username = "root"; 
    $password = "test";
    $db->debug = false;
    $db->disableBlobs = true;
    $db->Connect($hostname, $username, $password,'farmer');
    return $db;
}

$db = db_connect();
$game_id = 4;       //dit aan passen naar game id in jullie database


if (isset($_GET['user_id'])){
    $query = "SELECT COUNT(*), user_name FROM names WHERE user_id =";
    $query .= $_GET['user_id'];
    $result = $db->Execute($query);
    if (!$result) {
        echo "error";
    }
    $count = $result->fields[0];
    if ($count > 0) {
        $speler["name"] = $result->fields[1];
    } 
    else{
        $speler["name"] = null;
    }
}
else{
    $speler["name"] = null;
}
echo json_encode($speler);
$db->Close();
?>
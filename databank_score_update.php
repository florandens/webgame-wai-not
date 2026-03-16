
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

if (isset($_POST['score'])) {
    if (isset($_POST['user_id'])){
        $query = "SELECT COUNT(*) FROM scores WHERE user_id =";
        $query .= $_POST['user_id'];
        $result = $db->Execute($query);
        if (!$result) {
            echo "error";
        }
        $count = $result->fields[0];
        if ($count > 0) {
            $query = "UPDATE scores SET score=";
            $query .= $_POST['score'];
            $query .= " WHERE user_id=";
            $query .= $_POST['user_id'];
            $result3 = $db->Execute($query);
            if (!$result3) {
                $status["status"] = "failure";
            }
            else{
                $status["status"] = "success";
            }
        }
        else{
            $query = "INSERT INTO scores (game_id, user_id, score) VALUES (";
            $query .= $game_id;
            $query .= ",";
            $query .=$_POST['user_id'];
            $query .=",";
            $query .= $_POST['score'];
            $query .=")";
            $result4 = $db->Execute($query);
            if (!$result4) {
                $status["status"] = "failure";
            }
            else{
                $status["status"] = "success";
            }
        }
    } 
}
echo json_encode($status); 
$db->Close();
?>
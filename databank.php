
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
            $query = "SELECT score FROM scores WHERE user_id=";
            $query .= $_POST['user_id'];
            $result2 = $db->Execute($query);
            if (!$result2) {
                echo "error 2de";
            }
            $score_speler = $result2->fields[0];
            if($_POST['score']>$score_speler){
                $query = "UPDATE scores SET score=";
                $query .= $_POST['score'];
                $query .= " WHERE user_id=";
                $query .= $_POST['user_id'];
                $result3 = $db->Execute($query);
                if (!$result3) {
                    echo "error 3de";
                }
            }
        } 
        else {
            $query = "INSERT INTO scores (game_id, user_id, score) VALUES (";
            $query .= $game_id;
            $query .= ",";
            $query .=$_POST['user_id'];
            $query .=",";
            $query .= $_POST['score'];
            $query .=")";
            $result4 = $db->Execute($query);
            if (!$result4){
                echo "error 4de"; 
            }
        }

    
    } 
}
//SELECT user_name, score from scores, names where game_id=4 and scores.user_id = names.user_id ORDER BY score DESC LIMIT 10
$query = "SELECT user_name, score FROM scores, names WHERE game_id=";
$query .= $game_id;
$query .= " AND scores.user_id = names.user_id ORDER BY score DESC LIMIT 10";
$result5 = $db->Execute($query);
if (!$result5){
    echo "error 5de";
}
else {
    $klasssement = NULL; 
    $j=0;
    while(!$result5->EOF){
        $klasssement[$j]["user_id"] = $result5->fields[0];
        $klasssement[$j]["score"] = $result5->fields[1];
        $j++;
        $result5->MoveNext();
    } 
    echo json_encode($klasssement); 
}
$db->Close();
?>
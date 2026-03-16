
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
$aanwezig = 0;

if (isset($_POST['user_id'])){
    $query = "SELECT user_name, score, count(*) FROM scores, names WHERE game_id=";
    $query .= $game_id;
    $query .= " AND scores.user_id=";
    $query .= $_POST['user_id'];
    $query .= " AND scores.user_id=names.user_id";
    $result_speler = $db->Execute($query);
    if (!$result_speler) {
        echo "error 2de";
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
    $j= 0;
    $t = 0;
    while(!$result5->EOF){
        $test[$j]["user"] = $result5->fields[0];
        $test[$j]["score"] = $result5->fields[1];
        if(isset($_POST['user_id']) and $result_speler->fields[2] > 0 and $result5->fields[0] == $result_speler->fields[0]){
            $test[$j]["logged_in"] = "true";
            $aanwezig =1;
        }
        else{
            $test[$j]["logged_in"] = "false";
        }
        $j++;
        $result5->MoveNext();
    }
    if(isset($_POST['user_id']) and $aanwezig == 0 and $result_speler->fields[2] > 0){
        $test[$j]["user"] = $result_speler->fields[0];
        $test[$j]["score"] = $result_speler->fields[1];
        $test[$j]["logged_in"] = "true";
    }
    else if(isset($_POST['user_id']) and $aanwezig == 0){
        $query = "SELECT  user_name FROM names WHERE user_id =";
        $query .= $_POST['user_id'];
        $result = $db->Execute($query);
        $test[$j]["user"] = $result->fields[0];
        $test[$j]["score"] = null;
        $test[$j]["logged_in"] = "true";
    }
    $tussen["records"] = $test;

}
echo json_encode($tussen, JSON_FORCE_OBJECT); //json_force_object zorgt er voor dat de arrey in POSTallen veranderd
$db->Close();
?>
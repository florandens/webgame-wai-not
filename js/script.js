var can = document.querySelector("canvas");
var ctx = can.getContext("2d");
var size;

setCanvas();
setSize();
//globale variable
var fase = "bezig";
var first_music = 0;
var rememberFase;
var laneTarget = 1;
var laneTargetValues = [can.width/6, can.width/2, can.width*5/6];
var dierenLijst = [];
var crash = false;
var crashFlag = false;
var dierenBeneden = [];
var dierenProductieTimeout;
var speed;
var punten = 0;
var startKnop = 1;

//data base
var user_id = {"id": 4}; //weg halen
var gamename = "traktor"
var scoren_top;
var ingelogd;

//images
var grasImg = document.getElementById("gras");
var modderImg = document.getElementById("modder");
var graanImg = document.getElementById("graan");

var flowerImg = document.getElementById("flower");
var haystackImg = document.getElementById("haystack");
var mudpoolImg = document.getElementById("mudpool");

var fence1Img = document.getElementById("fence1");
var fence2Img = document.getElementById("fence2");

var traktor1Img = document.getElementById("traktor1");
var traktor2Img = document.getElementById("traktor2");

var cursorImg = document.getElementById("cursorke");

var schaapImg = document.getElementById("schaap");
var varkenImg = document.getElementById("varken");
var kipImg = document.getElementById("kip");
var geitImg = document.getElementById("geit");
var dierenAfbeeldingen = [varkenImg, geitImg, kipImg, schaapImg];

//audio 
var AchtergrondMuziek = document.createElement("AUDIO");
AchtergrondMuziek.setAttribute("src",'./audio/heroes-of-the-wild-west.mp3');
AchtergrondMuziek.volume= 0.5;
var TraktorHorn = document.createElement("AUDIO");
TraktorHorn.setAttribute("src",'./audio/car-horn-beeps.mp3');
TraktorHorn.volume= 0.5;
var Thump = document.createElement("AUDIO");
Thump.setAttribute("src",'./audio/thump.mp3');
Thump.volume= 1.0;
var GameOverMuziek = document.createElement("AUDIO");
GameOverMuziek.setAttribute("src",'./audio/dark-western.mp3');
GameOverMuziek.volume= 0.2;

//wanneer window grootte veranderd
//canvas opnieuw tekenenen en nieuwe waardes doorgeven
window.onresize = function(event) {
    setCanvas();
    setSize();
    laneTargetValues = [can.width/6, can.width/2, can.width*5/6];
    background1.resize();
    background2.resize();
    flower1.resize();
    flower2.resize();
    flower3.resize();
    flower4.resize();
    fence1.resize();
    fence2.resize();
    fence3.resize();
    fence4.resize();
    traktor.resize();
    for(var i in dierenLijst) {
        dierenLijst[i].resize();
    }
}

//canvas grootte aanpassen
function setCanvas() {
    if (innerWidth*9>innerHeight*0.8*16) {
        can.width = innerHeight*16/9;
        can.height = innerHeight;
    }
    else {
        can.width = window.innerWidth;
        can.height = window.innerHeight;
    }
}

function setSize() {
    var1 = can.width;
    var2 = can.height*0.72;
    if (var1 >= var2) {
        size = can.height*0.12;
    }
    else {
        size = can.width/6;
    }
}

//2 background elementen die elkaar afwissel in het naar beneden schuiven
class Background {
    constructor(yPos){
        this.position = {
            x: 0,
            y: yPos
        }
        this.downPercentage = this.position.y/can.height;
        this.image = grasImg;
    }
    getBoven() {
        return this.position.y;
    }
    getImg() {
        return this.image;
    }

    draw() {
        ctx.drawImage(this.image, this.position.x, this.position.y, can.width, can.height+speed*3);
    }
    update() {
        if (fase == "bezig") {
            this.position.y += speed;
            if (punten == 0){
                this.image = grasImg;
            }
            if (this.downPercentage >= 1) {
                this.position.y = -1*(can.height);
                if(punten%9 >= 6){
                    this.image = modderImg;
                }
                else if(punten%9 >= 3){
                    this.image = graanImg;
                }
                else {
                    this.image = grasImg;
                }
            }
        }
        this.downPercentage = this.position.y/can.height;
        this.draw();
    }
    resize(){
        this.position.y = this.downPercentage*can.height;
    }
}
var background1 = new Background(0);
var background2 = new Background(-can.height);

//de extra versiering op op de weg
class Flower {
    constructor(yPos, lane){
        this.lane = lane;
        this.random = Math.random();
        this.size = size/2;
        this.image = flowerImg;
        this.position = {
            x: laneTargetValues[this.lane]+size/2+this.random*((can.width/3)-(size*4/3)),
            y: yPos
        }
        this.downPercentage = this.position.y/can.height;
    }

    draw() {
        ctx.drawImage(this.image, this.position.x-this.size, this.position.y, this.size, this.size);
    }
    update() {
        if(fase == "bezig") {
            this.position.y += speed;
            if(this.downPercentage >= 1) {
                this.random = Math.random();
                this.position = {
                    x: laneTargetValues[this.lane]+size/2+this.random*((can.width/3)-(size*4/3)),
                    y: -this.size
                }
                if(background1.getBoven()<=0){
                    switch (background1.getImg()) {
                        case grasImg:
                            this.image = flowerImg;
                            break;
                        case graanImg:
                            this.image = haystackImg;
                            break;
                        case modderImg:
                            this.image = mudpoolImg;
                            break;
                    }
                    
                }
                else{
                    switch (background2.getImg()) {
                        case grasImg:
                            this.image = flowerImg;
                            break;
                        case graanImg:
                            this.image = haystackImg;
                            break;
                        case modderImg:
                            this.image = mudpoolImg;
                            break;
                    }
                }
            }
        }
        this.downPercentage = this.position.y/can.height;
        this.draw();
    }
    resize(){
        this.position.x = laneTargetValues[this.lane]+size/2+this.random*((can.width/3)-(size*4/3));
        this.position.y = this.downPercentage*can.height;
        this.size = size/3;
    }
}

var flower1 = new Flower(0,1);
var flower2 = new Flower(can.height/4,0);
var flower3 = new Flower(can.height*2/4,1);
var flower4 = new Flower(can.height*3/4,0);

class Fence {
    constructor(yPos, side){
        this.position = {
            x: side*(can.width-size/2),
            y: yPos
        }
        this.side = side;
        this.downPercentage = this.position.y/can.height;
        if(side == 0) {
            this.image = fence1Img;
        }
        else {
            this.image = fence2Img;
        }
    }

    draw() {
        ctx.drawImage(this.image, this.position.x, this.position.y, size/2, can.height+15+speed*3);
    }
    update() {
        if (fase == "bezig") {
            this.position.y += speed;
            if (this.downPercentage >= 1) {
                this.position.y = -1*(can.height);
            }
        }
        this.downPercentage = this.position.y/can.height;
        this.draw();
    }
    resize(){
        this.position.y = this.downPercentage*can.height;
        this.position.x = this.side*(can.width-size/2);
    }
}
var fence1 = new Fence(0,0);
var fence2 = new Fence(-can.height,0);
var fence3 = new Fence(0,1);
var fence4 = new Fence(-can.height,1);


//de 2 lijnen tussen de baanvakken tekenen
function drawLines() {
    ctx.strokeStyle = "white";
    ctx.beginPath();
    ctx.moveTo(can.width/3, 0);
    ctx.lineTo(can.width/3, can.height);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(can.width*2/3, 0);
    ctx.lineTo(can.width*2/3, can.height);
    ctx.stroke();
	
	if(!crash){
		ctx.drawImage(document.getElementById("koe"), can.width*0.01, can.height*0.01, can.width*0.05, can.height*0.08);
		ctx.beginPath();
		ctx.lineWidth = 2;
		ctx.moveTo(can.width*0.01, can.height*0.1);
		ctx.lineTo(can.width*0.1, can.height*0.1);
		ctx.stroke();
	
		ctx.fillStyle = "black";
		ctx.font = "30px Arial";
		ctx.fillText(Math.round(punten), can.width*0.07, can.height*0.09);
	}
}

//functie dat de punten laat tonen vanboven in het scherm
function drawPoints() {
    ctx.drawImage(document.getElementById("koe"), can.width*0.01, can.height*0.01, can.width*0.05, can.height*0.08);
	ctx.beginPath();
	ctx.lineWidth = 2;
	ctx.moveTo(can.width*0.01, can.height*0.1);
	ctx.lineTo(can.width*0.1, can.height*0.1);
	ctx.stroke();
	
    ctx.fillStyle = "black";
	ctx.font = "30px Arial";
	ctx.fillText(Math.round(punten), can.width*0.07, can.height*0.09);
}

//een traktor die checkt of die zich in de juiste lane bevind als het spel bezig is
class Traktor {
    constructor() {
        this.position = {
            x: laneTargetValues[1],
            y: can.height*0.8
        }
        this.size = size*2.3;

        this.image = traktor1Img;
        this.tractorImageCounter = 0;
        this.imageBool = false;

        this.currentLane = 2;
    }
    getLinks() {
        return this.position.x - this.size/2;
    }
    getBoven() {
        return this.position.y - this.size/2;
    }
    getRechts() {
        return this.position.x + this.size/2;
    }
    getOnder() {
        return this.position.y + this.size/2;
    }
    draw() {
        ctx.drawImage(this.image, this.position.x - this.size/2, this.position.y - this.size/2, this.size, this.size);
    }
    imageloop() {
        this.tractorImageCounter += 1;
            if(this.tractorImageCounter >= 20) {
                if(this.imageBool != true) {
                    this.image = traktor2Img;
                    this.imageBool = true;
                }
                else if(this.imageBool == true) {
                    this.image = traktor1Img;
                    this.imageBool = false;
                }
                this.tractorImageCounter = 0;
            }
    }
    movement() {
        if(laneTargetValues[laneTarget]-can.width*0.01 > this.position.x) {
            this.position.x += can.width*0.015;
        }
        else if(laneTargetValues[laneTarget]+can.width*0.01 < this.position.x) {
            this.position.x -= can.width*0.015;
        }
    }
    update() {
        if(fase == "bezig") {
            this.imageloop();
            this.movement();
        }
        this.draw();
    }
    reset() {
        laneTarget = 1;
        this.position.x = laneTargetValues[1];
    }
    resize() {
        this.position.x = laneTargetValues[laneTarget];
        this.position.y = can.height*0.8;
        this.size = size*2.3;
    }
}
var traktor = new Traktor();

//Een dieren classe met een image en een lane die naar benenden beweegt als het spel bezig is
class Dieren {
    constructor(lane, image) {
         this.position = {
            x: laneTargetValues[lane],
            y: 0 - size
         }
         this.lane = lane;
         this.size = size;
         this.image = image;
         this.downPercentage = this.position.y/can.height;
    }
    getLinks() {
        return this.position.x - this.size/2;
    }
    getBoven() {
        return this.position.y - this.size/2;
    }
    getRechts() {
        return this.position.x + this.size/2;
    }
    getOnder() {
        return this.position.y + this.size/2;
    }
    draw() {
        ctx.drawImage(this.image, this.position.x-this.size/2, this.position.y + this.size/2, this.size, -this.size);
    }
    update() {
        if(fase == "bezig") {
            this.position.y += speed;
        }
        this.downPercentage = this.position.y/can.height;
        this.draw();
    }
    resize() {
        this.position.x = laneTargetValues[this.lane];
        this.position.y = this.downPercentage*can.height;
        this.size = size;
    }
}


//maakt om de 5 sec 2 dieren aan die zich in 2 random baanvakken bevind
function dierenProductie() {
    if (dierenLijst[0] == null || (dierenLijst[0].getBoven()>can.height*0.75 && dierenLijst[2] == null)) {
        var dier_keuze = Math.floor(Math.random()*4);
        var dierImg1 = dierenAfbeeldingen[dier_keuze];
        var lane1 = Math.floor(Math.random()*3);
        var dierImg2 = dierenAfbeeldingen[dier_keuze];
        var lane2 = Math.floor(Math.random()*2);
        if(lane1 <= lane2) {
            lane2 += 1;
        }
        var dier1 = new Dieren(lane1, dierImg1);
        var dier2 = new Dieren(lane2, dierImg2);
        dierenLijst.push(dier1);
        dierenLijst.push(dier2);
    }
}

//checkt voor elk dier in dierenLijst of het overlapt met de traktor
function checkCrash() {
    var traktorLinks = traktor.getLinks();
    var traktorBoven = traktor.getBoven();
    var traktorRechts = traktor.getRechts();
    var traktorOnder = traktor.getOnder();
    for(var i in dierenLijst) {
        var dierLinks = dierenLijst[i].getLinks();
        var dierBoven = dierenLijst[i].getBoven();
        var dierRechts = dierenLijst[i].getRechts();
        var dierOnder = dierenLijst[i].getOnder();

        if(traktorOnder>=dierBoven && traktorBoven<=dierOnder && traktorRechts >= dierLinks && traktorLinks <= dierRechts) {
            crash = true;
        }
    }
    if(crash && !crashFlag) {
        fase = "gecrashed";
        databank();
		GameOverMuziek.currentTime = 0;
		GameOverMuziek.play();
        AchtergrondMuziek.pause();
        TraktorHorn.play();
		crashFlag = true;
    }

}

//bepaald de 3 fasen van het spel en wisselt bij klik
can.addEventListener('click', function(event) {
    var x = event.clientX-((innerWidth-can.width)/2);
    if(first_music == 0){
        AchtergrondMuziek.play();
        first_music = 1;
    }
    if(fase == "bezig") {
        if(x<can.width*0.33) {
            laneTarget = 0;
        }
        else if(x>can.width*0.66){
            laneTarget = 2;
        }
        else {
            laneTarget = 1;
        }
    }
    else if(fase == "gecrashed") {
        dierenLijst.splice(0, dierenLijst.length);
		punten = 0;
        crash = false;
		crashFlag = false;
        traktor.reset();
		GameOverMuziek.pause();
		AchtergrondMuziek.currentTime = 0;
        AchtergrondMuziek.play();
        fase = "bezig";
        flower1 = new Flower(0,1);
        flower2 = new Flower(can.height/4,0);
        flower3 = new Flower(can.height*2/4,1);
        flower4 = new Flower(can.height*3/4,0);
    }
	if(startKnop == 1){
		startKnop = 0;
		AchtergrondMuziek.play();
		gameLoop();
	}
})

//pijltjes toets wat daar moet gebeuren
document.addEventListener('keydown', function(event) {
    if(first_music == 0){
        AchtergrondMuziek.play();
        first_music = 1;
    }
    if(fase == "bezig") {
        if(event.code == 'ArrowRight') {  
            if(laneTarget >= 2){
                laneTarget = 2;
				Thump.play();
            }
			else{
				laneTarget += 1;
			}
        }
        else if(event.code == 'ArrowLeft'){
		    if(laneTarget <= 0){
		        laneTarget = 0;
				Thump.play();
		    }
			else{
				laneTarget -= 1;
			}
        }
        else {
            laneTarget = 1;
        }
    }
    else if(fase == "gecrashed") {
        dierenLijst.splice(0, dierenLijst.length);
		punten = 0;
        crash = false;
		crashFlag = false;
        traktor.reset();
		GameOverMuziek.pause();
		AchtergrondMuziek.currentTime = 0;
        AchtergrondMuziek.play();
        fase = "bezig";

        flower1 = new Flower(0,1);
        flower2 = new Flower(can.height/4,0);
        flower3 = new Flower(can.height*2/4,1);
        flower4 = new Flower(can.height*3/4,0);
    }
})

function TekenEindscherm(){
    //instellen van het scherm voor het eindscherm
    var str;
    var tableWidth = can.width*0.6;
    var tableHeight = can.height*0.45;
    var test_row = 0
    while(scoren_top.records[test_row] != null){
        test_row += 1;
    }
    if(test_row >10){
        var numRows = 10;
    }
    else{
        var numRows = test_row;
    }
    
    var numCols = 3;
    var cellWidth = tableWidth/numCols;
    var cellHeight = tableHeight/numRows;
    var start_high = can.height*0.35;
    var start_wight = can.width*0.175;
	ctx.drawImage(document.getElementById("gameOver"), can.width*0.15, can.height*0.1, can.width*0.70, can.height*0.75);
	
	ctx.fillStyle = "black";
	ctx.font = can.width/12 + "px Courier New";
	ctx.fillText("Knap gedaan!", can.width*0.21, can.height*0.23);
	
	ctx.font = can.width/30 + "px Arial";
	ctx.fillText("Punten = "+punten, can.width*0.42, can.height*0.33);

    //witte kader maken voor achter de punten
    ctx.fillStyle = "rgba(255, 255, 255, 0.6)";
    ctx.fillRect(start_wight*1.1, start_high, tableWidth, tableHeight );
    ctx.fillStyle = "black";

    //database data hier gaan gebruiken voor het maken van tabel
    for (var row = 0; row < numRows; row++) {
        for (var col = 0; col < numCols; col++) {
            // Calculate cell position
            var x = start_wight + (col * cellWidth);
            var y = start_high + (row * cellHeight);

            // Draw cell content (optional)
            ctx.font = can.width/40 + "px Arial";
            if(col == 0){
                str = String(row+1) + ".";
                ctx.fillText(str, x+(x*0.1), y+(cellHeight*0.75));
            }
            else if(col == 1){
                str = String(scoren_top.records[row].user);
                ctx.fillText(str, x-(x*0.2), y+(cellHeight*0.75));
            }
            else{
                str = String(scoren_top.records[row].score);
                ctx.fillText(str, x+(x*0.1), y+(cellHeight*0.75));
            }
        }
    }
    //tekst onderaan het scherm
	ctx.fillStyle = "white";
	ctx.font = can.width/40 + "px Arial";
	ctx.fillText("Klik om te herstarten", can.width*0.38, can.height*0.84);
}

//gameloop die eerst heel het veld cleart en dan van onder naar boven alles tekent
// en checkt of er dieren weg mogen en of er gecrashed is
function gameLoop() {
    speed = can.height*0.004+ Math.floor(punten/9)*can.height*0.001
    ctx.clearRect(0,0,can.width, can.height);
    background1.update();
    background2.update();
    drawLines();
    flower1.update();
    flower2.update();
    flower3.update();
    flower4.update();
    fence1.update();
    fence2.update();
    fence3.update();
    fence4.update();
    traktor.update();
    drawPoints();
    for(var i in dierenLijst) {
        dierenLijst[i].update();
    }
    if(dierenLijst[0] != null) {
        if(dierenLijst[0].getBoven() >= can.height) {
            dierenLijst.splice(0, 1);
            punten += 0.5;
        }
    }
    if (fase == "bezig") {
        dierenProductie();
    }
    checkCrash();
	if (crash){
        TekenEindscherm();
	}
    if(fase =="begin"){
        AchtergrondMuziek.play();
        fase = "bezig";
    }
    requestAnimationFrame(gameLoop);
}

//functie die zegt als je bent weg gegaan van tablad
function handleVisibilityChange() {
    if (document.hidden) {          //als je weg gaat
        rememberFase = fase;
        fase = "weg";
    } 
    else {  //als je terug komt
      fase = rememberFase; 
    }
  }
  
//gaat kijken of er van tablat is veranderd
document.addEventListener("visibilitychange", handleVisibilityChange, false);

if ((!crashFlag) && (startKnop == 0)){
    AchtergrondMuziek.play();
    gameLoop();
}

//startscherm
if ((!crashFlag) && (startKnop == 1)){
	ctx.drawImage(grasImg, 0, 0, can.width, can.height);
	
	ctx.drawImage(fence1Img, 0, -15, size/2, can.height+35);
	ctx.drawImage(fence2Img, can.width*0.965, -25, size/2, can.height+35);
	
	drawLines();
	
	ctx.beginPath();
	ctx.fillStyle = "white";
	ctx.fillRect(can.width*0.12, can.height*0.3, can.width*0.75, can.height*0.45);
	ctx.lineWidth = "4";
	ctx.strokeStyle = "black";
	ctx.rect(can.width*0.12, can.height*0.3, can.width*0.75, can.height*0.45);
	ctx.stroke();
	
	ctx.fillStyle = "black";
	ctx.font = can.width/12 + "px Arial";
	ctx.fillText("Klik om te starten!", can.width*0.16, can.height*0.5);
	
	ctx.drawImage(cursorImg, can.width*0.5, can.height*0.5, can.height/3, can.height/3);
}

//gaat kijken of de punten moeten aangepast worden in database of niet
function mag_update(){
    var i = 0;
    var x = false
    while(scoren_top.records[i] != null){
        if(scoren_top.records[i].logged_in == "true"){
            if(scoren_top.records[i].score<punten || scoren_top.records[i].score == null){ //de extra voorwaarde is er voor als de persoon nog niet mee in het systeen staat
                x = true;
            } 
        }
        i++
    }
    return x;
}

function score_update(){
    var xhr = new XMLHttpRequest();
    xhr.open("POST", "databank_score_update.php", false);                   //https://www.wai-not.be/api/save_score veranderen
    //xhr.open("POST", "https://www.wai-not.be/api/save_score", false);
    xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4) {
            if (xhr.status === 200) {
                gelukt = JSON.parse(xhr.responseText);
                console.log(gelukt);
                if(gelukt.status == "success"){
                    console.log("update geslaagt");
                }
                else{
                    console.log("gefaalt");
                }
            }else {
                console.error("Error:", xhr.statusText);
            }
        }
    }
    var params = "user_id="+encodeURIComponent(user_id.id)+"&score="+encodeURIComponent(punten); //user id door sting van game kijk er onder
    //var params = "game="+encodeURIComponent(gamename)+"&score="+encodeURIComponent(punten);
    xhr.send(params);
}

function databank(){
    score_opvragen();
    ingelogd_opvragen();
    if(ingelogd.name != null){
        var update = mag_update();
        if(update){
            score_update();
            score_opvragen();
        }
    }
}

function score_opvragen(){
    var xhr = new XMLHttpRequest();
    xhr.open("POST", "databank_score_top.php", false);              //post request naar api ip naar database (https://www.wai-not.be/api/top_scores)
    //xhr.open("POST", "https://www.wai-not.be/api/top_scores", false);
    xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4) {
            if (xhr.status === 200) {
                scoren_top = JSON.parse(xhr.responseText);
            }else {
                console.error("Error:", xhr.statusText);
            }
        }
    }
    if(user_id.id != null){
        var params = "user_id="+encodeURIComponent(user_id.id);     //aanpasen met de gene boven xhr.send staat
    }
    else{                                       //mag weg
        var params = ""                         //mag weg
    }                                           //mag weg
    //var params = "game="+encodeURIComponent(gamename);
    xhr.send(params);
}

function ingelogd_opvragen(){
    var xhr = new XMLHttpRequest();
    xhr.open("POST", "databank_name.php", false);
    xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
    //xhr.open("POST", "https://www.wai-not.be/api/username", false);
    xhr.onreadystatechange = function () {
        if (xhr.status === 200) {
            ingelogd = JSON.parse(xhr.responseText);
        }else {
            console.error("Error:", xhr.statusText);
        }
    }
    var params = "user_id="+encodeURIComponent(user_id.id); //weg
    //var params = "";
    xhr.send(params);
}
"use strict";


let wallRight = 600;//right wall of the game area
let wallBottom = 600;//bottom wall of the game area


let CaughtBees = 0;//number of bees caught by the player
let controlBlockX = 200;//x position of the player
let controlBlockY = 200;//y position of the player
let moveingBeeX = 100;//x position of the bee
let moveingBeeY = 100;//y position of the bee
let basketX = 20; //x position of the basket
let basketY = 560; //y position of the basket
let beeSpeed = 5; //speed of the bee
let gameEasterEggs = "";//string to track easter egg key presses
let ctx;
let life = 0; //number of lives the player has
let hasBasket = false;      //flag to indicate if the player has picked up the basket  
let carryingBee = false;     //flag to indicate if the player is carrying a bee
let isGameOver = false; // flag to indicate if the game is over

let beeSize = 12; //size of the bee
let playerSpeed = 10; //speed of the player
let basketSize = 20; //size of the basket
let carriedBeeX = 0;
let carriedBeeY = 0;

let moveingBeeVisible = true;  //flag to indicate if the bee is visible
let basketOn = true;  //flag to indicate if the basket is on the screen
let beeDirY = 1;//direction of the bee's movement in the y-axis
let beeDirX = 1;//direction of the bee's movement in the x-axis
let beeChangeTimer = 30;//timer to track when to change the bee's direction
let beeChangeInterval = 1;//interval at which the bee's direction changes


function setup() {
  ctx = document.getElementById("surface").getContext("2d");
  mainDraw();//draw the initial game state
  setInterval(updateBee, 30);//update the bee's position every 30 milliseconds
  console.log("Hello, please don't cheat");//log a message to the console
}
//main draw function to paint the game elements on the canvas
function mainDraw() {
  ctx.clearRect(0, 0, 2000, 2000); //clear the old drawings on the canvas     
  paintHome();
  paintBasket();
  paintPlayer();
  paintBee();
  paintBeeCount();
  paintCarriedBee();
}

function paintHome() {
  ctx.beginPath();
  ctx.rect(0, 0, 100, 100);
  ctx.stroke();
  ctx.fillStyle = "green";
  ctx.fill();
  ctx.fillStyle = "black";
  ctx.font = "16px Arial";
  ctx.fillText("HOME", 25, 55);
}

function paintBasket() {
  if (basketOn) {
    ctx.beginPath();
    ctx.rect(basketX, basketY, basketSize, basketSize);
    ctx.fillStyle = "orange";
    ctx.fill();
    ctx.strokeStyle = "black";
    ctx.stroke();
  }
}

function paintPlayer() {
  ctx.beginPath();
  ctx.rect(controlBlockX, controlBlockY, 10, 10);
  ctx.stroke();

  if (hasBasket) {
    ctx.fillStyle = "orange";
    ctx.fill();
  }
  if (isGameOver) {
    ctx.fillStyle = "red";
    ctx.fill();
  }
}
//function to paint the moving bee on the canvas
function paintBee() {
  if (!moveingBeeVisible) return;
  const beeRadius = 6;
  ctx.beginPath();
  ctx.arc(moveingBeeX + beeRadius, moveingBeeY + beeRadius, beeRadius, 0, Math.PI * 2);
  ctx.fillStyle = "yellow";
  ctx.fill();
  ctx.strokeStyle = "black";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(moveingBeeX + beeRadius - 2, moveingBeeY + 1);
  ctx.lineTo(moveingBeeX + beeRadius - 2, moveingBeeY + beeRadius * 2 - 1);
  ctx.moveTo(moveingBeeX + beeRadius + 2, moveingBeeY + 1);
  ctx.lineTo(moveingBeeX + beeRadius + 2, moveingBeeY + beeRadius * 2 - 1);
  ctx.lineWidth = 1;
  ctx.stroke();
}
//function to paint the count of caught bees on the canvas
function paintBeeCount() {
  ctx.beginPath();
  ctx.moveTo(wallRight, 0);
  ctx.lineTo(wallRight, wallBottom);
  ctx.strokeStyle = "black";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "black";
  ctx.font = "14px Arial";
  ctx.fillText("Caught Bees", wallRight + 10, 45);

  for (let i = 0; i < CaughtBees; i++) {
    ctx.beginPath();
    ctx.arc(wallRight + 40, 80 + i * 30, 6, 0, Math.PI * 2);
    ctx.fillStyle = "yellow";
    ctx.fill();
    ctx.strokeStyle = "black";
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}
//function to paint the bee being carried by the player on the canvas(if the player is carrying a bee)
function paintCarriedBee() {
  if (carryingBee) {
    ctx.beginPath();
    ctx.arc(controlBlockX + 5, controlBlockY - 8, 5, 0, Math.PI * 2);
    ctx.fillStyle = "yellow";
    ctx.fill();
    ctx.strokeStyle = "black";
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
}
//function to handle keydown events for player movement and actions
function keyDowned(event) {
 
  if (isGameOver) { CHECKEASTER();
     return; }// If the game is over, ignore key presses and check for easter egg combinations
  // Handle player movement based on arrow keys or WASD keys
  if ((event.key == 'ArrowUp' || event.key == 'w') && controlBlockY > 0) {
    controlBlockY -= playerSpeed;
    gameEasterEggs += 'w';
  }
  if ((event.key == 'ArrowDown' || event.key == 's') && controlBlockY < wallBottom - 10) {
    controlBlockY += playerSpeed;
    gameEasterEggs += 's';
  }
  if ((event.key == 'ArrowRight' || event.key == 'd') && controlBlockX < wallRight - 10) {
    controlBlockX += playerSpeed;
    gameEasterEggs += 'd';
  }
  if ((event.key == 'ArrowLeft' || event.key == 'a') && controlBlockX > 0) {
    controlBlockX -= playerSpeed;
    gameEasterEggs += 'a';
  }

  // Check for easter egg key presses
  if (event.key == 'b') gameEasterEggs += 'b';
  if (event.key == 'g') gameEasterEggs += 'g';
  if (event.key == 'e') gameEasterEggs += 'e';
  if (event.key == 'r') gameEasterEggs += 'r';
  if (event.key == 'i') gameEasterEggs += 'i';
  if (event.key == 'o') gameEasterEggs += 'o';

  if (event.key == '2') gameEasterEggs += '2';
  if (event.key == '5') gameEasterEggs += '5';
  if (event.key == 'c') gameEasterEggs += 'c';

  // Call functions to check game state and update the canvas(DO NOT CHANGE THE ORDER OF THESE FUNCTION CALLS(IT WILL BREAK TITLE )
   CHECKEASTER();
  checkPickUpBasket();
  checkDoUCaughtbees();
  checkDeliverBee();
  //UPdate the canvas with the new game state
  mainDraw();
}
//function to update the position of the moving bee and handle its movement logic
function updateBee() {
  if (!moveingBeeVisible) return;

  moveingBeeX += beeSpeed * beeDirX;//update the x position of the bee based on its speed and direction
  moveingBeeY += beeSpeed * beeDirY;//update the y position of the bee based on its speed and direction
  //if the bee hits the walls of the game area, reverse its direction and keep it within bounds
  // dirx -1 means moving left, 1 means moving right, 0 means no movement in x direction
  // diry -1 means moving up, 1 means moving down, 0 means no movement in y direction
  if (moveingBeeX <= 0) {
    moveingBeeX = 0;
    beeDirX = 1;
  }//if the bee hits the left wall, set its x position to 0 and change its direction to right
  if (moveingBeeX >= wallRight - beeSize) {
    moveingBeeX = wallRight - beeSize;
    beeDirX = -1;
  }//if the bee hits the right wall, set its x position to the right wall minus its size and change its direction to left
  if (moveingBeeY <= 0) {
    moveingBeeY = 0;
    beeDirY = 1;
  }//if the bee hits the top wall, set its y position to 0 and change its direction to down
  if (moveingBeeY >= wallBottom - beeSize) {
    moveingBeeY = wallBottom - beeSize;
    beeDirY = -1;
  }//if the bee hits the bottom wall, set its y position to the bottom wall minus its size and change its direction to up

  beeChangeTimer++;//increment the timer to track when to change the bee's direction
  if (beeChangeTimer >= beeChangeInterval) {
    beeChangeTimer = 0;//reset the timer
    beeChangeInterval = Math.floor(Math.random() * 30) + 20;//set a new interval for the next direction change
    beeDirX = Math.floor(Math.random() * 3) - 1;//randomly set the x direction of the bee to -1, 0, or 1( what this means is that the bee can move left, right, or stay in the same x position)
    beeDirY = Math.floor(Math.random() * 3) - 1;//randomly set the y direction of the bee to -1, 0, or 1( what this means is that the bee can move up, down, or stay in the same y position)
    if (beeDirX === 0 && beeDirY === 0) beeDirX = 1;//if both directions are 0 if the bee is not moving, set its x direction to 1 to make it move right
  }
  mainDraw();
}
//function to check if the player has picked up the basket
function checkPickUpBasket() {
  if (!hasBasket && calculation(controlBlockX, controlBlockY, basketX, basketY) < 25) {
    hasBasket = true;
    basketOn = false;
    document.getElementById("subTitle").innerHTML = "You have a basket! Go catch the bees!";
  }
}

function checkDoUCaughtbees() {

  if (!moveingBeeVisible || isGameOver) return;


  if (calculation(controlBlockX, controlBlockY, moveingBeeX + 6, moveingBeeY + 6) < 25) {


    if (!hasBasket) {
      isGameOver = true;
      document.getElementById("subTitle").innerHTML = "GAME OVER! You need a basket first!";
      return;
    }

    if (carryingBee) {
      isGameOver = true;
      document.getElementById("subTitle").innerHTML = "GAME OVER! The second bee stung you!";
      return;
    }


    carryingBee = true;
    moveingBeeVisible = false;
    carriedBeeX = moveingBeeX;
    carriedBeeY = moveingBeeY;
    document.getElementById("subTitle").innerHTML = "Got one! Take it home!";


    makeNewBee();
  }
}
//function to check if the player has delivered the bee to the home area
function checkDeliverBee() {
  if (!carryingBee) return;
  if (controlBlockX >= 0 && controlBlockX <= 100 && controlBlockY >= 0 && controlBlockY <= 100) {
    carryingBee = false;
    CaughtBees += 1;


    if (CaughtBees < 10) {

      document.getElementById("subTitle").innerHTML = "You caught " + CaughtBees + " bees!";
    } else {
      checkWin();
    }
  }
}
//function to check if the player has won the game by catching all the bees
function checkWin() {
  if (CaughtBees >= 10) {
    document.getElementById("subTitle").innerHTML = "You caught all the bees! YOU ARE A WINNER!!!";
    moveingBeeVisible = false;
  }
}
//function to create a new bee at a random position within the game area
function makeNewBee() {
  moveingBeeX = Math.floor(Math.random() * (wallRight - 40)) + 20;// give the bee a random x position between 20 and wallRight-20（because i do not want the bee reset out of bounds）
  moveingBeeY = Math.floor(Math.random() * (wallBottom - 40)) + 20;// give the bee a random y position between 20 and wallBottom-20（because i do not want the bee reset out of bounds）
  moveingBeeVisible = true;
}
//function to calculate the distance between two points (x1, y1) and (x2, y2)
function calculation(x1, y1, x2, y2) {
  return Math.sqrt(Math.pow(x1 - x2, 2) + Math.pow(y1 - y2, 2));
}
//function to check for easter egg key combinations and trigger corresponding actions(HAVE FUN WITH THIS)
function CHECKEASTER() {
  // Check for easter egg key combinations and trigger corresponding actions
  if (gameEasterEggs == '25c' && !isGameOver) {//get an extra life if the player is not in a game over state
    life += 1;
    gameEasterEggs = "";
    document.getElementById("eggs").innerHTML = "You found a 25¢ coin in your pocket.";
  }
  if (isGameOver && life > 0) {//if the player is in a game over state and has extra lives, consume one life to continue playing
    isGameOver = false;
    life -= 1; // 
    gameEasterEggs = ""; 
    controlBlockX = 200;
    controlBlockY = 200;
    
    document.getElementById("subTitle").innerHTML = "An Extra Life! A single quarter.";//form Arcade Games and Ready Player One
    document.getElementById("eggs").innerHTML = "The coin was consumed. Back to life!";
  }


  if (gameEasterEggs == 'wwssadadba') {
    document.getElementById("eggs").innerHTML = "This isn't Contra, but here's a bee for you.";//form Contra
    CaughtBees += 1;
  }
  if (gameEasterEggs == 'greedisgood') {
    document.getElementById("eggs").innerHTML = "Greedy is good!";//form Warcraft 3
    CaughtBees += 10;
  }
}
//function to reset the game state to its initial values
function reset() {
  CaughtBees = 0;
  controlBlockX = 200;
  controlBlockY = 200;
  moveingBeeX = 100;
  moveingBeeY = 100;
  basketX = 20;
  basketY = 560;
  beeSpeed = 5;
  gameEasterEggs = "";
  hasBasket = false;
  carryingBee = false;
  moveingBeeVisible = true;
  basketOn = true;
  isGameOver = false;
  beeDirY = 1;
  beeDirX = 1;
  beeChangeTimer = 30;
  beeChangeInterval = 1;
  life = 0;
  document.getElementById("subTitle").innerHTML = "go get the basket!";
  document.getElementById("eggs").innerHTML = "<(￣︶￣)↗[GO!]";

  mainDraw();
}
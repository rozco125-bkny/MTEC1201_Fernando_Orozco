/*
Name:  Fernando O
Title:  Final-WIP1_FernandoO

Music:  "Live For you" by Three Sacred Souls
*/

let leftReel;
let rightReel;

// Audio file variable
let song;

// Reel rotation variables
let reelAngle = 0;
let reelSpeed = 0;

// Button variables
let selectedButton = "";
let pressedButton = "";

// Playback status
let playing = false;

// Speaker vibration variable
let move = 0;

// Floating music notes array
let musicNotes = [];

// Array to store our equalizer bar objects
let equalizerBars = [];

function preload() {
  leftReel = loadImage("images/left reel.png");
  rightReel = loadImage("images/right reel.png");

  // Load music file
  song = loadSound("audio/Live For You.mp3");
}

function setup() {
  createCanvas(700, 600);

  // Create eight equalizer bar objects
  for (let i = 0; i < 8; i++) {
    equalizerBars.push(new EqualizerBar(280 + i * 18));
  }
}

function draw() {
  background("beige");

  // Update reel rotation
  reelAngle = reelAngle + reelSpeed;

  // Speaker vibration
  if (playing) {
  move = random(-5, 5);
  } else {
  move = 0;
  }

  // Reel boxframe
  fill("lightgray");
  strokeWeight(12);
  stroke("black");
  rect(160, 150, 375, 375);

  // Reel center tape reader
  fill("black");
  strokeWeight(12);
  stroke("black");
  rect(300, 325, 100, 60);

  // Reel single tape left
  stroke("black");
  strokeWeight(3);
  noFill();
  line(200, 300, 300, 370);

  // Reel tape stabler (left)
  fill("black");
  strokeWeight(3);
  stroke("grey");
  ellipse(260, 364, 30, 30);

  // Reel single tape right
  stroke("black");
  strokeWeight(3);
  noFill();
  line(500, 300, 400, 370);

  // Reel tape stabler (right)
  fill("black");
  strokeWeight(3);
  stroke("grey");
  ellipse(440, 364, 30, 30);

  // LEFT REEL ROTATION
  push();
  translate(210, 210);
  rotate(reelAngle);
  imageMode(CENTER);
  image(leftReel, 0, 0, 220, 220);
  pop();

  // RIGHT REEL ROTATION
  push();
  translate(490, 210);
  rotate(reelAngle);
  imageMode(CENTER);
  image(rightReel, 0, 0, 220, 220);
  pop();

  // Left reel center
  fill("black");
  noStroke();
  circle(210, 210, 65);

  // Right reel center
  fill("black");
  noStroke();
  circle(490, 210, 65);

  // Audio equalizer
  drawEqualizer();

  // Playback control buttons
  drawButton(250, "<<RW", "rewind");
  drawButton(300, "PLAY>", "play");
  drawButton(350, "FW>>", "forward");
  drawButton(400, "STOP", "stop");

  // Display speakers
  drawSpeaker();

  // Display floating music notes
  drawMusicNotes();

  // Welcome message
  if (millis() < 5000) {
    push();
    fill("red");
    noStroke();
    textFont("Arial");
    textSize(30);
    textStyle(BOLD);
    textAlign(CENTER, CENTER);
    text("ENJOY THE MUSIC!", 350, 75);
    pop();
  }
}

// DRAW BUTTONS
function drawButton(x, label, name) {

  push();

  // Button pressed down
  if (pressedButton === name) {
    fill("gray");
  }

  // Button selected
  else if (selectedButton === name) {
    fill("darkgray");
  }

  // Normal button
  else {
    fill("silver");
  }

  stroke("black");
  strokeWeight(2);
  square(x, 450, 40);

  // Button text
  fill("black");
  noStroke();
  textSize(11);
  textAlign(CENTER, CENTER);

  // Move text slightly when pressed
  if (pressedButton === name) {
    text(label, x + 21, 471);
  } else {
    text(label, x + 20, 470);
  }

  pop();
}

// MOUSE BUTTON CONTROLS
function mousePressed() {

  // Disable buttons during welcome message
  if (millis() < 5000) {
    return;
  }

  // REWIND - Fast counterclockwise
  if (mouseX >= 250 && mouseX <= 290 &&
      mouseY >= 450 && mouseY <= 490) {

    reelSpeed = -0.15;
    playing = false;
    selectedButton = "rewind";
    pressedButton = "rewind";
    
    // Pause music during rewind
  song.pause();
  }

  // PLAY - Normal clockwise
  else if (mouseX >= 300 && mouseX <= 340 &&
           mouseY >= 450 && mouseY <= 490) {

    reelSpeed = 0.03;
    playing = true;
    selectedButton = "play";
    pressedButton = "play";
  
    // Play music
  userStartAudio();

  if (!song.isPlaying()) {
    song.play();
  }
  }

  // FAST FORWARD - Fast clockwise
  else if (mouseX >= 350 && mouseX <= 390 &&
           mouseY >= 450 && mouseY <= 490) {

    reelSpeed = 0.15;
    playing = false;
    selectedButton = "forward";
    pressedButton = "forward";

    // Pause music during fast forward
  song.pause();
  }

  // Stop - Stop reels
  else if (mouseX >= 400 && mouseX <= 440 &&
           mouseY >= 450 && mouseY <= 490) {

    reelSpeed = 0;
    playing = false;
    selectedButton = "stop";
    pressedButton = "stop";
  // Stop music
  song.stop();
}
}

// Mouse Released
function mouseReleased() {
  pressedButton = "";
}

// Draw the equalizer using our objects
function drawEqualizer() {

  // Black equalizer display frame
  fill("black");
  stroke("gray");
  strokeWeight(2);
  rect(272, 395, 160, 45, 5);

  // Update and display each equalizer bar
  for (let i = 0; i < equalizerBars.length; i++) {
    equalizerBars[i].update();
    equalizerBars[i].display();
  }
}

/*
EqualizerBar Class
Creates individual equalizer bars.
Each bar has its own position and height.
*/

class EqualizerBar {

  // Constructor: Sets the starting values
  constructor(x) {
    this.x = x;
    this.height = 5;
  }

  // Method 1: Updates the bar height
  update() {

    // Move the bar when music is playing
    if (playing) {
      this.height = random(5, 30);
    } else {
      this.height = 5;
    }
  }

  // Method 2: Displays the bar
  display() {

    // Draw the green bar
    fill("lime");
    noStroke();

    rect(this.x, 435 - this.height, 12, this.height);

    // Draw a red tip when the bar is high
    if (this.height >= 25) {
      fill("red");
      rect(this.x, 435 - this.height, 12, 5);
    }
  }
}

// SPEAKERS
function drawSpeaker() {

  push();

  // Left Speaker cabinet
  fill("blue");
  strokeWeight(4);
  stroke("black");
  rect(45, 350, 100, 200);

  // Left Speaker tweeter (top)
  fill("orange");
  strokeWeight(3);
  stroke("black");
  ellipse(95, 400, 50, 50);

  // Left Speaker woofer
  fill("orange");
  strokeWeight(3);
  stroke("black");
  ellipse(95, 490, 80 + move, 80 + move);

  // Yellow ellipse (woofer center outline)
  fill("orange");
  ellipse(95, 490, 60 + move, 60 + move);

  // Gray ellipse center
  fill(100);
  ellipse(95, 490, 30 + move, 30 + move);


  // Right Speaker cabinet
  fill("blue");
  strokeWeight(4);
  stroke("black");
  rect(550, 350, 100, 200);

  // Right Speaker tweeter (top)
  fill("orange");
  strokeWeight(3);
  stroke("black");
  ellipse(600, 400, 50, 50);

  // Right Speaker woofer
  fill("orange");
  strokeWeight(3);
  stroke("black");
  ellipse(600, 490, 80 + move, 80 + move);

  // Yellow ellipse (woofer center outline)
  fill("orange");
  ellipse(600, 490, 60 + move, 60 + move);

  // Gray ellipse center
  fill(100);
  ellipse(600, 490, 30 + move, 30 + move);

  pop();
}
// FLOATING MUSIC NOTES
function drawMusicNotes() {

  // Create notes when PLAY is selected
  if (playing && frameCount % 20 === 0) {

    // Left speaker music note
    musicNotes.push({
      x: random(65, 125),
      y: 350,
      alpha: 255
    });

    // Right speaker music note
    musicNotes.push({
      x: random(570, 630),
      y: 350,
      alpha: 255
    });
  }

  push();

  // Display and animate music notes
  for (let i = musicNotes.length - 1; i >= 0; i--) {

    fill(0, musicNotes[i].alpha);
    noStroke();
    textSize(25);
    textAlign(CENTER, CENTER);

    text("♫", musicNotes[i].x, musicNotes[i].y);

    // Move notes upward
    musicNotes[i].y -= 2;

    // Slowly fade the notes
    musicNotes[i].alpha -= 1.5;

    // Remove invisible notes
    if (musicNotes[i].alpha <= 0) {
      musicNotes.splice(i, 1);
    }
  }

  pop();
}

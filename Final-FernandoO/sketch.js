/*
Name:  Fernando O
Title:  Final_FernandoO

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

// Song position and fast winding speed
let tapePosition = 0;
let windSpeed = 15;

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

// Track song position during playback
if (playing) {
  if (song.isPlaying()) {
    tapePosition = song.currentTime();
  } else {
    tapePosition = song.duration();
    reelSpeed = 0;
    playing = false;
    selectedButton = "stop";
  }
}

// Rewind until the beginning of the song
// Reference:  https://v1.p5js.org/reference/p5/deltaTime/

if (selectedButton === "rewind") {
  tapePosition -= windSpeed * deltaTime / 1000;

  if (tapePosition <= 0) {
    tapePosition = 0;
    reelSpeed = 0;
    selectedButton = "stop";
  }
}

// Fast forward until the end of the song
if (selectedButton === "forward") {
  tapePosition += windSpeed * deltaTime / 1000;

  if (tapePosition >= song.duration()) {
    tapePosition = song.duration();
    reelSpeed = 0;
    selectedButton = "stop";
  }
}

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

  // Digital Tape Counter
  push();

  // Calculate current time
  // Reference:  https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder
  // Floor Reference:  https://v1.p5js.org/reference/p5/floor/

  let currentMinutes = floor(tapePosition / 60);
  let currentSeconds = floor(tapePosition % 60);

  // Calculate total song duration
  let totalMinutes = floor(song.duration() / 60);
  let totalSeconds = floor(song.duration() % 60);

  // Display digital counter
  //Reference: https://v1.p5js.org/reference/p5/nf/
 
  fill("lime");
  noStroke();
  textSize(14);
  textFont("monospace");
  textAlign(CENTER, CENTER);

  text(
  currentMinutes + ":" + nf(currentSeconds, 2) + " / " +
  totalMinutes + ":" + nf(totalSeconds, 2),
  350, 355
  );

  pop();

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

  // Left Reel Rotation
  push();
  translate(210, 210);
  rotate(reelAngle);
  imageMode(CENTER);
  image(leftReel, 0, 0, 220, 220);
  pop();

  // Right Reel Rotation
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
  if (millis() < 2000) {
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

// Draw Butttons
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

// Mouse Button Controls
// Mouse Button Controls
function mousePressed() {

  // Disable buttons during welcome message
  if (millis() < 2000) {
    return;
  }

 // Rewind - Fast counterclockwise
if (mouseX >= 250 && mouseX <= 290 &&
    mouseY >= 450 && mouseY <= 490) {

  if (playing && song.isPlaying()) {
    tapePosition = song.currentTime();
    song.stop();
  }

  reelSpeed = -0.25;
  playing = false;
  selectedButton = "rewind";
  pressedButton = "rewind";
}

 // Play - Normal clockwise
else if (mouseX >= 300 && mouseX <= 340 &&
         mouseY >= 450 && mouseY <= 490) {

  // Prevent playback if the tape reached the end
  if (tapePosition >= song.duration()) {
    return;
  }

  reelSpeed = 0.03;
  playing = true;
  selectedButton = "play";
  pressedButton = "play";

  userStartAudio();

  //Reference:  https://v1.p5js.org/reference/p5.SoundFile/play/
  
  if (!song.isPlaying()) {
    song.play(0, 1, 1, tapePosition, song.duration() - tapePosition);
  }
}

  // Fast Forward - Fast clockwise
else if (mouseX >= 350 && mouseX <= 390 &&
         mouseY >= 450 && mouseY <= 490) {

  if (playing && song.isPlaying()) {
    tapePosition = song.currentTime();
    song.stop();
  }

  reelSpeed = 0.25;
  playing = false;
  selectedButton = "forward";
  pressedButton = "forward";
}

 // Stop - Stop reels
else if (mouseX >= 400 && mouseX <= 440 &&
         mouseY >= 450 && mouseY <= 490) {

  // Save the current song position
  if (playing && song.isPlaying()) {
    tapePosition = song.currentTime();
    song.stop();
  }

  reelSpeed = 0;
  playing = false;
  selectedButton = "stop";
  pressedButton = "stop";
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
    if (frameCount % 3 === 0) {
      this.height = random(5, 30);
    }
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

// Speakers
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
// Floating Music Notes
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

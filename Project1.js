let cursor;
let start;
let errorImg;
let login = true

let clippy; 
let clippyVisible = false;

let calendarMenuOpen = false;
let folderMenuOpen = false;
let errorOverlay = false;
let glitchMode = false;

let powerPoint = false;
let powerPointImg;

// ui
let cookieOpen = true;
let cookieSlider;

function preload() {
  wallPaper = loadImage("wallPaper.jpg");
  cursor = loadImage("cursor-png.png");
  start = loadImage("start.png");
  errorImg = loadImage("error.png");
  powerPointImg = loadImage("Powerpoint.png");
  login = loadImage("login.png")
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  imageMode(CORNER);
  noCursor();

  clippy = createImg("would-you-like-help-clippy.gif");
  clippy.hide();

  cookieSlider = createSlider(0, 1, 0, 1);
  cookieSlider.style('width', '140px');
  cookieSlider.input(() => {
    if (cookieSlider.value() === 1) {
      cookieOpen = false;
      cookieSlider.remove();
      showClippy();
    }
  });
  positionCookieSlider();
}

function draw() {

if (login) {
    image(login, 0, 0, windowWidth, windowHeight);
    image(cursor, mouseX, mouseY, 30, 30);
    return;
}


  background(100);
  image(wallPaper, 0, 0, windowWidth, windowHeight);

  textSize(70);
  //text('📁', 40, 70);
 // text('🗑️', 40, 160);
  //text('🗓️', 40, 240);

  const barHeight = 35;
  fill(180);
  noStroke();
  rect(0, height - barHeight, width, barHeight);
  image(start, 5, height - barHeight + 2, 36, 36);

  if (cookieOpen) {
    const boxH = 90;
    fill(255, 255, 255, 235);
    rect(0, 0, width, boxH);

    fill(20);
    textSize(20);
    text("Do you accept all cookies?", 20, 16);

    textSize(12);
    text("Slide to accept ➜", 20, 50);
  }

  if (clippyVisible) {
    drawClippySpeech();
  }

  // ⬇️ show powerpoint once triggered
  if (powerPoint) {
    image(powerPointImg, 0, 300, 325, 250);

    let tX = 100;
    let tY = 300;
    let tW = 150;
    let tH = 40;

    fill(255);
    stroke(0);
    strokeWeight(2);
    rect(tX, tY, tW, tH, 10);

    noStroke();
    fill(0);
    textSize(18);
    textAlign(CENTER, CENTER);
    text("Click me", tX + tW/2, tY + tH/2);








  }

  image(cursor, mouseX, mouseY, 30, 30);
}

function showClippy() {
  clippyVisible = true;
  clippy.show();
  clippy.position(windowWidth/2 - 150, windowHeight/2 - 150);
}

function drawClippySpeech() {
  let boxW = 720;
  let boxH = 80;
  let boxX = windowWidth/2 - boxW/2;
  let boxY = windowHeight/2 - 260;

  fill(255);
  stroke(0);
  strokeWeight(2);
  rect(boxX, boxY, boxW, boxH, 12);

  noStroke();
  fill(0);
  textSize(16);
  textAlign(CENTER, CENTER);
  text("Hi there! My name’s Clippy and I am here to teach you some IMPORTANT information CLICK ME!", 
       boxX + boxW/2, boxY + boxH/2);
}

function mousePressed() {
  if (clippyVisible) {
    let cx = windowWidth/2 - 150;
    let cy = windowHeight/2 - 150;
    let cw = 300;
    let ch = 300;

    if (mouseX > cx && mouseX < cx + cw && mouseY > cy && mouseY < cy + ch) {
      powerPoint = true;
    }
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  positionCookieSlider();
}

function positionCookieSlider() {
  if (!cookieSlider) return;
  cookieSlider.position(160, 56);
}



function keyPressed() {
  if (key === ' ') {
    login = false;
  }
}

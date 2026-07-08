let state = "start";

let clouds = [];
let girlImg;
let boyImg;

function preload() {
  // Replace these with your own images
  girlImg = loadImage("girl.png");
  boyImg = loadImage("boy.png");
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  noStroke();
  textAlign(CENTER, CENTER);

  // Pixel-style cursor
  cursor("pixelCursor.png");

  // Create clouds
  for (let i = 0; i < 20; i++) {
    clouds.push({
      x: random(width),
      y: random(height * 0.6),
      s: random(70, 180),
      speed: random(0.3, 1)
    });
  }
}

function draw() {
  drawSky();

  if (state === "start") {
    drawStartScreen();
  } else if (state === "select") {
    drawSelectionScreen();
  }
}

function drawSky() {
  background(100, 190, 255);

  fill(255);

  for (let c of clouds) {
    ellipse(c.x, c.y, c.s, c.s * 0.6);
    ellipse(c.x + c.s * 0.3, c.y - 10, c.s * 0.7, c.s * 0.5);
    ellipse(c.x - c.s * 0.3, c.y + 5, c.s * 0.7, c.s * 0.5);

    c.x += c.speed;

    if (c.x - c.s > width) {
      c.x = -c.s;
      c.y = random(height * 0.6);
    }
  }
}

function drawStartScreen() {
  let bw = 260;
  let bh = 90;
  let bx = width / 2 - bw / 2;
  let by = height / 2 - bh / 2;

  fill(255, 120, 180);
  rect(bx, by, bw, bh, 20);

  fill(255);
  textSize(38);
  textStyle(BOLD);
  text("START", width / 2, height / 2);
}

function drawSelectionScreen() {
  fill(255);
  textSize(36);
  textStyle(BOLD);

  text("Girl Group", width * 0.3, 120);
  text("Boy Group", width * 0.7, 120);

  imageMode(CENTER);

  image(girlImg, width * 0.3, height / 2, 250, 350);
  image(boyImg, width * 0.7, height / 2, 250, 350);
}

function mousePressed() {
  if (state === "start") {
    let bw = 260;
    let bh = 90;
    let bx = width / 2 - bw / 2;
    let by = height / 2 - bh / 2;

    if (
      mouseX > bx &&
      mouseX < bx + bw &&
      mouseY > by &&
      mouseY < by + bh
    ) {
      state = "select";
    }
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
// Get the canvas and context
const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

// ------------------- BACKGROUND -------------------
ctx.fillStyle = '#90EE90'; // Light green background
ctx.fillRect(0, 0, canvas.width, canvas.height);

// ------------------- FACE (YELLOW CIRCLE) -------------------
ctx.beginPath();
ctx.arc(150, 150, 120, 0, Math.PI * 2); // Center (150,150), radius 120
ctx.fillStyle = '#FFFF00'; // Yellow fill
ctx.fill();
ctx.strokeStyle = 'black'; // Black outline
ctx.lineWidth = 2;
ctx.stroke();

// ------------------- EYES (BLACK CIRCLES) -------------------
// Left eye
ctx.beginPath();
ctx.arc(100, 100, 10, 0, Math.PI * 2); // Center (100,100), radius 10
ctx.fillStyle = 'black';
ctx.fill();

// Right eye
ctx.beginPath();
ctx.arc(200, 100, 10, 0, Math.PI * 2); // Center (200,100), radius 10
ctx.fillStyle = 'black';
ctx.fill();

// ------------------- NOSE (VERTICAL LINE) -------------------
ctx.beginPath();
ctx.moveTo(150, 120); // Start at (150,120)
ctx.lineTo(150, 150); // End at (150,150)
ctx.strokeStyle = 'black';
ctx.lineWidth = 2;
ctx.stroke();

// ------------------- SMILE (CURVED ARC) -------------------
ctx.beginPath();
ctx.arc(150, 220, 50, 0, Math.PI, false); // Center (150,220), radius 50, clockwise arc
ctx.strokeStyle = 'black';
ctx.lineWidth = 2;
ctx.stroke();

// ------------------- TEXT -------------------
ctx.fillStyle = '#006400'; // Dark green text
ctx.font = '16px Arial';
ctx.textAlign = 'center'; // Center-align text
ctx.fillText('The Canvas brought me to life!', 150, 280); // Position at (150,280)
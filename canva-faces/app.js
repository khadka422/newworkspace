const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

canvas.width = 500;
canvas.height = 400;
// fill the whole canvas background so we can clearly see the drawíng area
ctx.fillStyle = 'rgb(49, 221, 212)';
ctx.fillRect(0, 0, canvas.width , canvas.height);

//move the drawing origin to the middle of canvas
//This makes it easier to place face features around the centre
ctx.translate(canvas.width / 2, canvas.height / 2);

// Face
ctx.fillStyle = "yellow";
ctx.lineWidth = 4;
ctx.beginPath();
ctx.arc(0,0, 150, 0, Math.PI * 2);
ctx.fill()
ctx.stroke()

// left eye 

ctx.beginPath();
ctx.fillStyle = "white";
ctx.lineWidth = 4;
ctx.arc(-60,-40, 25, 0, Math.PI * 2);
ctx.fill()
ctx.stroke()
// right eye

ctx.beginPath();
ctx.fillStyle = "white";
ctx.lineWidth = 4;
ctx.arc(60,-40, 25, 0, Math.PI * 2);
ctx.fill()
ctx.stroke()


// Smile
ctx.beginPath();
ctx.arc(0, 20, 60, 0, Math.PI);
ctx.strokeStyle = "black";
ctx.lineWidth = 4;
ctx.stroke();
// Left pupil
ctx.beginPath();
ctx.arc(-60, -40, 12, 0, Math.PI * 2);
ctx.fillStyle = "black";
ctx.fill();

ctx.beginPath();
ctx.arc(60, -40, 12, 0, Math.PI * 2);
ctx.fill();
// Nose (circle)
ctx.beginPath();
ctx.arc(0, 10, 15, 0, Math.PI * 2);
ctx.fillStyle = "orange";
ctx.fill();
ctx.stroke();

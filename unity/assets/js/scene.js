// Интерактивный предпросмотр: вращающийся каркасный куб
const canvas = document.getElementById('view');
const ctx = canvas.getContext('2d');
const speed = document.getElementById('speed');
const color = document.getElementById('color');
const toggle = document.getElementById('toggle');
let angle = 0;
let running = true;
let last = performance.now();

const V = [[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]];
const E = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];

// Поворот точки и проекция на плоскость экрана
function project([x, y, z]) {
  const b = angle * 0.7;
  const x1 = x * Math.cos(angle) - z * Math.sin(angle);
  const z1 = x * Math.sin(angle) + z * Math.cos(angle);
  const y1 = y * Math.cos(b) - z1 * Math.sin(b);
  const z2 = y * Math.sin(b) + z1 * Math.cos(b) + 4;
  const k = 220 / z2;
  return [canvas.width / 2 + x1 * k, canvas.height / 2 + y1 * k];
}

function frame(now) {
  const dt = (now - last) / 1000;
  last = now;
  if (running) angle += dt * speed.value;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = color.value;
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (const [i, j] of E) {
    const p = project(V[i]);
    const q = project(V[j]);
    ctx.moveTo(p[0], p[1]);
    ctx.lineTo(q[0], q[1]);
  }
  ctx.stroke();
  requestAnimationFrame(frame);
}

toggle.onclick = () => {
  running = !running;
  toggle.textContent = running ? 'Пауза' : 'Играть';
};
requestAnimationFrame(frame);

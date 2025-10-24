document.querySelectorAll(".portal").forEach(portal => {
  portal.addEventListener("click", () => {
    const target = portal.dataset.target;
    startWarpEffect(() => {
      window.location.href = target;
    });
  });
});

function startWarpEffect(callback) {
  const canvas = document.getElementById("warpCanvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  let radius = 0;
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(0,255,255,0.5)";
    ctx.beginPath();
    ctx.arc(canvas.width/2, canvas.height/2, radius, 0, Math.PI*2);
    ctx.fill();
    radius += 50;
    if (radius < canvas.width * 1.5) {
      requestAnimationFrame(animate);
    } else {
      callback();
    }
  }
  animate();
}

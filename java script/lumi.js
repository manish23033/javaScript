// track mouse position
let mouseX = 0, mouseY = 0;

window.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

// continuously update dragon glow and position
const updateDragonGlow = () => {
  const dragon = document.getElementById('dragon');
  
  // follow mouse
  dragon.style.left = mouseX - dragon.offsetWidth / 2 + 'px';
  dragon.style.top  = mouseY - dragon.offsetHeight / 2 + 'px';

  // animate glow (optional pulse)
  const glowSize = 10 + Math.sin(Date.now() / 200) * 10;
  dragon.style.filter =
    `drop-shadow(0 0 ${glowSize}px lime) drop-shadow(0 0 ${glowSize * 2}px lime)`;

  requestAnimationFrame(updateDragonGlow);
};

// start the loop
updateDragonGlow();

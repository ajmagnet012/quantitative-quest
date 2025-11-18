function parseSeries(text) {
  if (!text) return [];
  return text.split(/[ ,]+/).map(n => parseFloat(n)).filter(n => !isNaN(n));
}

// Pearson correlation coefficient
function pearson(x, y) {
  const n = x.length;
  const meanX = x.reduce((a,b)=>a+b,0)/n;
  const meanY = y.reduce((a,b)=>a+b,0)/n;
  const numerator = x.reduce((sum, xi, i) => sum + (xi - meanX)*(y[i]-meanY), 0);
  const denominator = Math.sqrt(
    x.reduce((sum, xi) => sum + (xi - meanX)**2,0) * y.reduce((sum, yi) => sum + (yi - meanY)**2,0)
  );
  return numerator / denominator;
}

// Linear regression: y = a + b*x
function linearRegression(x, y) {
  const r = pearson(x, y);
  const sx = Math.sqrt(x.reduce((sum, xi) => sum + (xi - (x.reduce((a,b)=>a+b,0)/x.length))**2,0)/(x.length-1));
  const sy = Math.sqrt(y.reduce((sum, yi) => sum + (yi - (y.reduce((a,b)=>a+b,0)/y.length))**2,0)/(y.length-1));
  const b = r * (sy/sx);
  const a = y.reduce((a,b)=>a+b,0)/y.length - b*(x.reduce((a,b)=>a+b,0)/x.length);
  return {a, b, r};
}

document.getElementById("compute-btn").addEventListener("click", () => {
  const x = parseSeries(document.getElementById("x-values").value);
  const y = parseSeries(document.getElementById("y-values").value);

  if (x.length === 0 || y.length === 0) {
    alert("Please enter both X and Y values.");
    return;
  }
  if (x.length !== y.length) {
    alert("X and Y must have the same number of values.");
    return;
  }

  const reg = linearRegression(x, y);
  let output = `n = ${x.length}\nPearson r = ${reg.r.toFixed(2)}\nRegression equation: Y = ${reg.a.toFixed(2)} + ${reg.b.toFixed(2)}X`;

  let interpretation = `Interpretation: The Pearson correlation coefficient r = ${reg.r.toFixed(2)} indicates `;
  if (reg.r >= 0.8) interpretation += "a very strong positive relationship.";
  else if (reg.r >= 0.5) interpretation += "a strong positive relationship.";
  else if (reg.r >= 0.3) interpretation += "a moderate positive relationship.";
  else if (reg.r > 0) interpretation += "a weak positive relationship.";
  else if (reg.r === 0) interpretation += "no linear relationship.";
  else if (reg.r > -0.3) interpretation += "a weak negative relationship.";
  else if (reg.r > -0.5) interpretation += "a moderate negative relationship.";
  else if (reg.r > -0.8) interpretation += "a strong negative relationship.";
  else interpretation += "a very strong negative relationship.";

  interpretation += `\nThe regression equation predicts Y based on X values.`;

  document.getElementById("results-output").textContent = output;
  document.getElementById("interpretation").textContent = interpretation;
});

// Hamburger & Side Navigation
const hamburger = document.getElementById('hamburger');
const sideNav = document.getElementById('side-nav');
const closeBtn = document.getElementById('close-nav');
const overlay = document.getElementById('overlay');

// Open Nav with bounce
function openNav() {
  sideNav.style.width = '250px';
  overlay.classList.add('active');
}

// Close Nav
function closeNav() {
  sideNav.style.width = '0';
  overlay.classList.remove('active');
}

hamburger.addEventListener('click', openNav);
closeBtn.addEventListener('click', closeNav);
overlay.addEventListener('click', closeNav);

// Highlight active page automatically
document.querySelectorAll('.side-nav a').forEach(link => {
  if(link.href === window.location.href) {
    link.classList.add('active');
  }
});


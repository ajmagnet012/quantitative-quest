function parseSeries(text) {
  if (!text) return [];
  return text.split(/[ ,]+/).map(n => parseFloat(n)).filter(n => !isNaN(n));
}

function mean(arr) {
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

function median(arr) {
  const sorted = [...arr].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

function mode(arr) {
  const counts = {};
  arr.forEach(n => counts[n] = (counts[n] || 0) + 1);
  let maxCount = 0;
  let modes = [];
  for (let key in counts) {
    if (counts[key] > maxCount) {
      maxCount = counts[key];
      modes = [Number(key)];
    } else if (counts[key] === maxCount) {
      modes.push(Number(key));
    }
  }
  return modes.length === arr.length ? "No mode" : modes.join(", ");
}

document.getElementById("compute-btn").addEventListener("click", () => {
  const xValues = parseSeries(document.getElementById("x-values").value);
  const yValues = parseSeries(document.getElementById("y-values").value);

  if (xValues.length === 0) {
    alert("Please enter X values.");
    return;
  }

  let output = `X Values:\nMean: ${mean(xValues).toFixed(2)}\nMedian: ${median(xValues).toFixed(2)}\nMode: ${mode(xValues)}\n`;

  let interpretationText = `Interpretation: The mean is ${mean(xValues).toFixed(2)}, which represents the average value of the dataset. The median is ${median(xValues).toFixed(2)}, representing the middle value. The mode(s) is/are ${mode(xValues)}, showing the most frequent value(s).`;

  if (yValues.length > 0) {
    output += `\nY Values:\nMean: ${mean(yValues).toFixed(2)}\nMedian: ${median(yValues).toFixed(2)}\nMode: ${mode(yValues)}\n`;
    interpretationText += `\nY dataset shows a mean of ${mean(yValues).toFixed(2)}, median of ${median(yValues).toFixed(2)}, and mode(s) ${mode(yValues)}.`;
  }

  document.getElementById("results-output").textContent = output;
  document.getElementById("interpretation").textContent = interpretationText;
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


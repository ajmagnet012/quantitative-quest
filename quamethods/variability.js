function parseSeries(text) {
  if (!text) return [];
  return text.split(/[ ,]+/).map(n => parseFloat(n)).filter(n => !isNaN(n));
}

function mean(arr) {
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

function variance(arr) {
  const m = mean(arr);
  return arr.reduce((sum, val) => sum + (val - m) ** 2, 0) / (arr.length - 1);
}

function standardDeviation(arr) {
  return Math.sqrt(variance(arr));
}

function range(arr) {
  return Math.max(...arr) - Math.min(...arr);
}

document.getElementById("compute-btn").addEventListener("click", () => {
  const xValues = parseSeries(document.getElementById("x-values").value);
  const yValues = parseSeries(document.getElementById("y-values").value);

  if (xValues.length < 2) {
    alert("Please enter at least 2 X values.");
    return;
  }

  let output = `X Values:\nRange: ${range(xValues).toFixed(2)}\nVariance: ${variance(xValues).toFixed(2)}\nStandard Deviation: ${standardDeviation(xValues).toFixed(2)}\n`;

  let interpretationText = `Interpretation: The X dataset has a range of ${range(xValues).toFixed(2)}, showing the spread between the maximum and minimum values. The variance is ${variance(xValues).toFixed(2)}, indicating how much the data varies from the mean. The standard deviation is ${standardDeviation(xValues).toFixed(2)}, representing the average deviation from the mean.`;

  if (yValues.length > 1) {
    output += `\nY Values:\nRange: ${range(yValues).toFixed(2)}\nVariance: ${variance(yValues).toFixed(2)}\nStandard Deviation: ${standardDeviation(yValues).toFixed(2)}\n`;
    interpretationText += `\nY dataset shows a range of ${range(yValues).toFixed(2)}, variance of ${variance(yValues).toFixed(2)}, and standard deviation of ${standardDeviation(yValues).toFixed(2)}.`;
  }

  document.getElementById("results-output").textContent = output;
  document.getElementById("interpretation").textContent = interpretationText;
});

/// Hamburger & Side Navigation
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

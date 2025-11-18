// --- Utility Functions ---
function parseSeries(text) {
  return text.split(/[ ,]+/).map(Number).filter(n => !isNaN(n));
}

function mean(arr) {
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

function sd(arr) {
  const m = mean(arr);
  return Math.sqrt(arr.reduce((s, x) => s + (x - m) ** 2, 0) / (arr.length - 1));
}

function pearson(x, y) {
  const n = x.length;
  const sumX = x.reduce((a, b) => a + b, 0);
  const sumY = y.reduce((a, b) => a + b, 0);
  const sumXY = x.reduce((s, xi, i) => s + xi * y[i], 0);
  const sumX2 = x.reduce((s, xi) => s + xi * xi, 0);
  const sumY2 = y.reduce((s, yi) => s + yi * yi, 0);
  return (n * sumXY - sumX * sumY) / Math.sqrt((n * sumX2 - sumX ** 2) * (n * sumY2 - sumY ** 2));
}

function linearRegression(x, y) {
  const r = pearson(x, y);
  const b = r * (sd(y) / sd(x));
  const a = mean(y) - b * mean(x);
  return { a, b, r };
}

function movingAverage(arr, n) {
  const result = [];
  for (let i = n - 1; i < arr.length; i++) {
    const sum = arr.slice(i - n + 1, i + 1).reduce((a, b) => a + b, 0);
    result.push((sum / n).toFixed(2));
  }
  return result;
}

// --- Event Listeners ---
// Regression Forecast
document.getElementById("compute-btn").addEventListener("click", function () {
  const x = parseSeries(document.getElementById("x-values").value);
  const y = parseSeries(document.getElementById("y-values").value);
  const Xf = parseFloat(document.getElementById("forecast-x").value);

  if (x.length === 0 || y.length === 0 || x.length !== y.length) {
    alert("Enter X and Y values of equal length");
    return;
  }
  if (isNaN(Xf)) {
    alert("Enter a numeric X to forecast");
    return;
  }

  const reg = linearRegression(x, y);
  const Yf = reg.a + reg.b * Xf;

  document.getElementById("results-output").textContent =
    `Regression: Y = ${reg.a.toFixed(2)} + ${reg.b.toFixed(2)}X\n` +
    `Forecast for X=${Xf} => Ŷ=${Yf.toFixed(2)}\n` +
    `Interpretation: For X=${Xf}, we expect Y to be approximately ${Yf.toFixed(2)} based on the linear trend.`;
});

// Moving Average
document.getElementById("compute-ma").addEventListener("click", function () {
  const y = parseSeries(document.getElementById("y-values").value);
  const n = parseInt(document.getElementById("ma-days").value);

  if (y.length === 0 || n < 1) {
    alert("Enter Y values and a valid n");
    return;
  }
  if (n > y.length) {
    alert("n cannot be greater than number of Y values");
    return;
  }

  const ma = movingAverage(y, n);
  document.getElementById("ma-output").textContent =
    `n-day Moving Average (n=${n}):\n` + ma.join(", ") + `\nInterpretation: Each value represents the average of the previous ${n} days.`;
});

// ============================================================
// FitTrack — Simple Canvas Charts (no dependencies)
// ============================================================

const Charts = {
  _colors: {
    line: "#3b82f6",
    fill: "rgba(59, 130, 246, 0.1)",
    bar: "#22c55e",
    barAlt: "#ef4444",
    grid: "rgba(255,255,255,0.08)",
    gridLight: "rgba(0,0,0,0.08)",
    text: "#9ca3af",
    textLight: "#6b7280",
    dot: "#3b82f6"
  },

  _isDark() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  },

  drawLineChart(canvasId, dataPoints, options = {}) {
    const canvas = document.getElementById(canvasId);
    if (!canvas || !dataPoints.length) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);

    const w = rect.width;
    const h = rect.height;
    const pad = { top: 20, right: 15, bottom: 30, left: 45 };
    const plotW = w - pad.left - pad.right;
    const plotH = h - pad.top - pad.bottom;

    const isDark = this._isDark();
    const gridColor = isDark ? this._colors.grid : this._colors.gridLight;
    const textColor = isDark ? this._colors.text : this._colors.textLight;
    const lineColor = options.color || this._colors.line;

    const values = dataPoints.map(d => d.value);
    let yMin = options.yMin ?? Math.min(...values);
    let yMax = options.yMax ?? Math.max(...values);
    if (yMin === yMax) { yMin -= 1; yMax += 1; }
    const yRange = yMax - yMin;

    // Grid lines
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;
    const gridLines = 4;
    for (let i = 0; i <= gridLines; i++) {
      const y = pad.top + (plotH * i / gridLines);
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(w - pad.right, y);
      ctx.stroke();

      // Y-axis labels
      const val = yMax - (yRange * i / gridLines);
      ctx.fillStyle = textColor;
      ctx.font = "11px system-ui";
      ctx.textAlign = "right";
      ctx.fillText(val.toFixed(options.decimals ?? 0), pad.left - 6, y + 4);
    }

    // Data line
    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 2;
    ctx.lineJoin = "round";
    ctx.beginPath();

    const points = dataPoints.map((d, i) => ({
      x: pad.left + (plotW * i / Math.max(1, dataPoints.length - 1)),
      y: pad.top + plotH - ((d.value - yMin) / yRange * plotH)
    }));

    points.forEach((p, i) => {
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.stroke();

    // Fill area under line
    if (options.fill !== false) {
      ctx.lineTo(points[points.length - 1].x, pad.top + plotH);
      ctx.lineTo(points[0].x, pad.top + plotH);
      ctx.closePath();
      ctx.fillStyle = options.fillColor || this._colors.fill;
      ctx.fill();
    }

    // Data dots
    points.forEach((p, i) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
      ctx.fillStyle = lineColor;
      ctx.fill();
    });

    // X-axis labels (show a few evenly spaced)
    ctx.fillStyle = textColor;
    ctx.font = "10px system-ui";
    ctx.textAlign = "center";
    const labelInterval = Math.max(1, Math.floor(dataPoints.length / 6));
    dataPoints.forEach((d, i) => {
      if (i % labelInterval === 0 || i === dataPoints.length - 1) {
        const x = pad.left + (plotW * i / Math.max(1, dataPoints.length - 1));
        ctx.fillText(d.label, x, h - 8);
      }
    });

    // Y-axis label
    if (options.yLabel) {
      ctx.save();
      ctx.fillStyle = textColor;
      ctx.font = "11px system-ui";
      ctx.translate(12, pad.top + plotH / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.textAlign = "center";
      ctx.fillText(options.yLabel, 0, 0);
      ctx.restore();
    }
  },

  drawBarChart(canvasId, dataPoints, options = {}) {
    const canvas = document.getElementById(canvasId);
    if (!canvas || !dataPoints.length) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);

    const w = rect.width;
    const h = rect.height;
    const pad = { top: 20, right: 15, bottom: 30, left: 45 };
    const plotW = w - pad.left - pad.right;
    const plotH = h - pad.top - pad.bottom;

    const isDark = this._isDark();
    const gridColor = isDark ? this._colors.grid : this._colors.gridLight;
    const textColor = isDark ? this._colors.text : this._colors.textLight;

    const values = dataPoints.map(d => d.value);
    const yMax = options.yMax ?? Math.max(...values, 1);

    // Grid lines
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;
    const gridLines = 4;
    for (let i = 0; i <= gridLines; i++) {
      const y = pad.top + (plotH * i / gridLines);
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(w - pad.right, y);
      ctx.stroke();

      const val = yMax - (yMax * i / gridLines);
      ctx.fillStyle = textColor;
      ctx.font = "11px system-ui";
      ctx.textAlign = "right";
      ctx.fillText(val.toFixed(0), pad.left - 6, y + 4);
    }

    // Bars
    const barWidth = Math.min(30, (plotW / dataPoints.length) * 0.7);
    const gap = (plotW - barWidth * dataPoints.length) / (dataPoints.length + 1);

    dataPoints.forEach((d, i) => {
      const x = pad.left + gap + i * (barWidth + gap);
      const barH = (d.value / yMax) * plotH;
      const y = pad.top + plotH - barH;

      // Color based on threshold
      if (options.threshold) {
        ctx.fillStyle = d.value > options.threshold ? this._colors.barAlt : this._colors.bar;
      } else {
        ctx.fillStyle = options.color || this._colors.bar;
      }

      // Rounded top corners
      const r = Math.min(4, barWidth / 2);
      ctx.beginPath();
      ctx.moveTo(x, y + r);
      ctx.arcTo(x, y, x + barWidth, y, r);
      ctx.arcTo(x + barWidth, y, x + barWidth, y + barH, r);
      ctx.lineTo(x + barWidth, pad.top + plotH);
      ctx.lineTo(x, pad.top + plotH);
      ctx.closePath();
      ctx.fill();

      // X label
      ctx.fillStyle = textColor;
      ctx.font = "10px system-ui";
      ctx.textAlign = "center";
      ctx.fillText(d.label, x + barWidth / 2, h - 8);
    });

    // Y-axis label
    if (options.yLabel) {
      ctx.save();
      ctx.fillStyle = textColor;
      ctx.font = "11px system-ui";
      ctx.translate(12, pad.top + plotH / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.textAlign = "center";
      ctx.fillText(options.yLabel, 0, 0);
      ctx.restore();
    }
  }
};

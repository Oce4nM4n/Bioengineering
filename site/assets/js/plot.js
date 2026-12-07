/* plot.js — a tiny dependency-free SVG plotting library for the simulations.
 *
 * Supports line series, scatter points, optional log axes, reference lines,
 * shaded regions and a highlighted marker.  Everything is emitted as SVG so it
 * stays crisp, scales with the page, and can be styled from the design system.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.BIO = root.BIO || {};
    root.BIO.Plot = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';

  function svgEl(name, attrs) {
    var n = document.createElementNS(NS, name);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (attrs[k] !== null && attrs[k] !== undefined) n.setAttribute(k, String(attrs[k]));
      });
    }
    return n;
  }

  function niceTicks(min, max, count) {
    if (min === max) { min -= 1; max += 1; }
    var span = max - min;
    var step = Math.pow(10, Math.floor(Math.log10(span / count)));
    var err = (span / count) / step;
    if (err >= 7.5) step *= 10;
    else if (err >= 3.5) step *= 5;
    else if (err >= 1.5) step *= 2;
    var start = Math.ceil(min / step) * step;
    var ticks = [];
    for (var v = start; v <= max + step * 1e-6; v += step) {
      ticks.push(Math.abs(v) < step * 1e-9 ? 0 : v);
    }
    return ticks;
  }

  function logTicks(min, max) {
    var lo = Math.floor(Math.log10(min));
    var hi = Math.ceil(Math.log10(max));
    var ticks = [];
    for (var e = lo; e <= hi; e++) {
      var base = Math.pow(10, e);
      [1, 2, 5].forEach(function (m) {
        var v = m * base;
        if (v >= min * 0.999 && v <= max * 1.001) ticks.push(v);
      });
    }
    return ticks;
  }

  function fmt(v) {
    if (!isFinite(v)) return '';
    var a = Math.abs(v);
    if (v === 0) return '0';
    if (a >= 1e5 || a < 1e-3) {
      var exp = Math.floor(Math.log10(a));
      var mant = v / Math.pow(10, exp);
      return (Math.abs(mant - 1) < 1e-9 ? '1' : mant.toFixed(1)) + '×10' + sup(exp);
    }
    if (a >= 100) return String(Math.round(v));
    if (a >= 1) return String(Math.round(v * 100) / 100);
    if (a >= 0.001) return String(Math.round(v * 10000) / 10000);
    return v.toPrecision(2);
  }

  function sup(n) {
    var map = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
    return String(n).split('').map(function (c) { return map[c] || c; }).join('');
  }

  /**
   * Render a plot into a container element.
   *
   * @param {HTMLElement} container
   * @param {object} cfg
   *   cfg.width, cfg.height        pixel size of the viewBox
   *   cfg.series: [{label, points:[[x,y],...], color, dash, width, fill, type:'line'|'scatter'}]
   *   cfg.xLabel, cfg.yLabel
   *   cfg.xLog, cfg.yLog
   *   cfg.xMin, cfg.xMax, cfg.yMin, cfg.yMax
   *   cfg.refLines: [{y|x, value, label, color, dash}]
   *   cfg.bands:   [{x1,x2,y1,y2,label,color}]
   *   cfg.markers: [{x,y,label}]
   */
  function render(container, cfg) {
    container.innerHTML = '';
    var W = cfg.width || 640;
    var H = cfg.height || 400;
    var m = cfg.margin || { top: 16, right: 20, bottom: 46, left: 66 };
    var iw = W - m.left - m.right;
    var ih = H - m.top - m.bottom;

    var series = (cfg.series || []).filter(function (s) {
      return s.points && s.points.length;
    });
    if (!series.length) {
      container.appendChild(document.createTextNode('No data.'));
      return;
    }

    var xs = [], ys = [];
    series.forEach(function (s) {
      s.points.forEach(function (p) {
        if (isFinite(p[0]) && isFinite(p[1])) { xs.push(p[0]); ys.push(p[1]); }
      });
    });

    var xLog = !!cfg.xLog, yLog = !!cfg.yLog;
    var xMin = cfg.xMin != null ? cfg.xMin : Math.min.apply(null, xs);
    var xMax = cfg.xMax != null ? cfg.xMax : Math.max.apply(null, xs);
    var yMin = cfg.yMin != null ? cfg.yMin : Math.min.apply(null, ys);
    var yMax = cfg.yMax != null ? cfg.yMax : Math.max.apply(null, ys);

    /* A logarithmic axis can only show positive numbers, so its bounds are
     * taken from the POSITIVE values alone.  A series that crosses zero
     * cannot be drawn on a log axis, and the zero must not be allowed to
     * drag the bound down onto it: a bound of exactly zero would clamp to
     * 1e-300 and stretch the axis over three hundred decades. */
    if (xLog) {
      var posXs = xs.filter(function (v) { return v > 0; });
      if (posXs.length) {
        xMin = Math.min(xMin, Math.min.apply(null, posXs));
        xMax = Math.max(xMax, Math.max.apply(null, posXs));
      }
      xMin = Math.max(xMin, 1e-300);
      xMax = Math.max(xMax, xMin * 10);
    }
    if (yLog) {
      var posYs = ys.filter(function (v) { return v > 0; });
      if (posYs.length) {
        yMin = Math.min(yMin, Math.min.apply(null, posYs));
        yMax = Math.max(yMax, Math.max.apply(null, posYs));
      }
      yMin = Math.max(yMin, 1e-300);
      yMax = Math.max(yMax, yMin * 10);
    }

    /* The padding.
     *
     * On a linear axis it is a fraction of the range.  On a log axis it
     * must NOT be: subtracting 4% of a range from a minimum of 1e-7 makes
     * that minimum negative, and log10 of a negative number is NaN — which
     * then lands in every coordinate of the plot as a literal "NaN" in the
     * SVG.  On a log axis the snapping to whole decades below IS the
     * padding, so no linear pad is applied at all. */
    if (!xLog) {
      var padX = (xMax - xMin) * 0.04 || 1;
      if (!cfg.xMin) xMin -= padX;
      if (!cfg.xMax) xMax += padX;
    }
    if (!yLog) {
      var padY = (yMax - yMin) * 0.08 || 1;
      if (!cfg.yMin) yMin -= padY;
      if (!cfg.yMax) yMax += padY;
    }

    if (xLog) { xMin = Math.pow(10, Math.floor(Math.log10(xMin))); xMax = Math.pow(10, Math.ceil(Math.log10(xMax))); }
    if (yLog) { yMin = Math.pow(10, Math.floor(Math.log10(yMin))); yMax = Math.pow(10, Math.ceil(Math.log10(yMax))); }

    var lx = xLog ? function (v) { return Math.log10(v); } : function (v) { return v; };
    var ly = yLog ? function (v) { return Math.log10(v); } : function (v) { return v; };

    var x0 = lx(xMin), x1 = lx(xMax), y0 = ly(yMin), y1 = ly(yMax);

    function sx(v) { return m.left + ((lx(v) - x0) / (x1 - x0 || 1)) * iw; }
    function sy(v) { return m.top + ih - ((ly(v) - y0) / (y1 - y0 || 1)) * ih; }

    var svg = svgEl('svg', {
      viewBox: '0 0 ' + W + ' ' + H,
      class: 'plot',
      role: 'img',
      'aria-label': cfg.ariaLabel || 'Plot'
    });

    /* plot frame */
    svg.appendChild(svgEl('rect', {
      x: m.left, y: m.top, width: iw, height: ih,
      class: 'plot-bg'
    }));

    /* shaded bands */
    (cfg.bands || []).forEach(function (b) {
      var xa = sx(b.x1 != null ? b.x1 : xMin);
      var xb = sx(b.x2 != null ? b.x2 : xMax);
      var ya = sy(b.y1 != null ? b.y1 : yMin);
      var yb = sy(b.y2 != null ? b.y2 : yMax);
      svg.appendChild(svgEl('rect', {
        x: Math.min(xa, xb), y: Math.min(ya, yb),
        width: Math.abs(xb - xa), height: Math.abs(yb - ya),
        class: 'plot-band'
      }));
      if (b.label) {
        var lbl = svgEl('text', { x: (xa + xb) / 2, y: Math.min(ya, yb) + 14, class: 'plot-band-label', 'text-anchor': 'middle' });
        lbl.textContent = b.label;
        svg.appendChild(lbl);
      }
    });

    /* grid + axes */
    var xticks = xLog ? logTicks(xMin, xMax) : niceTicks(xMin, xMax, 6);
    var yticks = yLog ? logTicks(yMin, yMax) : niceTicks(yMin, yMax, 6);

    xticks.forEach(function (t) {
      var X = sx(t);
      if (X < m.left - 1 || X > m.left + iw + 1) return;
      svg.appendChild(svgEl('line', { x1: X, y1: m.top, x2: X, y2: m.top + ih, class: 'plot-grid' }));
      var tx = svgEl('text', { x: X, y: m.top + ih + 18, class: 'plot-tick', 'text-anchor': 'middle' });
      tx.textContent = fmt(t);
      svg.appendChild(tx);
    });

    yticks.forEach(function (t) {
      var Y = sy(t);
      if (Y < m.top - 1 || Y > m.top + ih + 1) return;
      svg.appendChild(svgEl('line', { x1: m.left, y1: Y, x2: m.left + iw, y2: Y, class: 'plot-grid' }));
      var ty = svgEl('text', { x: m.left - 8, y: Y + 4, class: 'plot-tick', 'text-anchor': 'end' });
      ty.textContent = fmt(t);
      svg.appendChild(ty);
    });

    svg.appendChild(svgEl('line', { x1: m.left, y1: m.top + ih, x2: m.left + iw, y2: m.top + ih, class: 'plot-axis' }));
    svg.appendChild(svgEl('line', { x1: m.left, y1: m.top, x2: m.left, y2: m.top + ih, class: 'plot-axis' }));

    /* reference lines */
    (cfg.refLines || []).forEach(function (r) {
      /* A reference line at zero has no position on a logarithmic axis. */
      if (r.y != null && yLog && r.y <= 0) return;
      if (r.x != null && xLog && r.x <= 0) return;
      var attrs = { class: 'plot-ref' };
      if (r.y != null) {
        attrs.x1 = m.left; attrs.x2 = m.left + iw;
        attrs.y1 = sy(r.y); attrs.y2 = sy(r.y);
      } else {
        attrs.y1 = m.top; attrs.y2 = m.top + ih;
        attrs.x1 = sx(r.x); attrs.x2 = sx(r.x);
      }
      if (r.color) attrs.stroke = r.color;
      if (r.dash) attrs['stroke-dasharray'] = r.dash;
      svg.appendChild(svgEl('line', attrs));
      if (r.label) {
        var rl = svgEl('text', {
          x: r.y != null ? m.left + iw - 4 : sx(r.x) + 4,
          y: r.y != null ? sy(r.y) - 6 : m.top + 14,
          class: 'plot-ref-label',
          'text-anchor': r.y != null ? 'end' : 'start'
        });
        rl.textContent = r.label;
        svg.appendChild(rl);
      }
    });

    /* series */
    series.forEach(function (s, si) {
      var color = s.color || null;
      /* A point that cannot be placed on the axis is not drawn.  A
       * logarithmic axis has no place for zero or a negative number:
       * log10(0) is -Infinity and log10 of a negative number is NaN, so
       * such a point would put a broken coordinate into the SVG. */
      var pts = s.points.filter(function (p) {
        if (!isFinite(p[0]) || !isFinite(p[1])) return false;
        if (xLog && p[0] <= 0) return false;
        if (yLog && p[1] <= 0) return false;
        return true;
      });
      if (!pts.length) return;

      if (s.type === 'scatter') {
        pts.forEach(function (p) {
          svg.appendChild(svgEl('circle', {
            cx: sx(p[0]), cy: sy(p[1]), r: s.r || 4, class: 'plot-dot'
          }));
        });
      } else {
        var d = pts.map(function (p, i) {
          return (i === 0 ? 'M' : 'L') + sx(p[0]).toFixed(2) + ' ' + sy(p[1]).toFixed(2);
        }).join(' ');

        if (s.fill) {
          var areaD = d + ' L' + sx(pts[pts.length - 1][0]).toFixed(2) + ' ' + sy(yMin).toFixed(2) +
                      ' L' + sx(pts[0][0]).toFixed(2) + ' ' + sy(yMin).toFixed(2) + ' Z';
          svg.appendChild(svgEl('path', { d: areaD, class: 'plot-fill' }));
        }
        var attrs = { d: d, class: 'plot-line' };
        if (color) attrs.stroke = color;
        if (s.dash) attrs['stroke-dasharray'] = s.dash;
        if (s.width) attrs['stroke-width'] = s.width;
        svg.appendChild(svgEl('path', attrs));
      }
    });

    /* markers */
    (cfg.markers || []).forEach(function (mk) {
      if (xLog && mk.x <= 0) return;
      if (yLog && mk.y <= 0) return;
      svg.appendChild(svgEl('circle', { cx: sx(mk.x), cy: sy(mk.y), r: 5, class: 'plot-marker' }));
      if (mk.label) {
        var mt = svgEl('text', { x: sx(mk.x) + 8, y: sy(mk.y) - 8, class: 'plot-marker-label' });
        mt.textContent = mk.label;
        svg.appendChild(mt);
      }
    });

    /* axis titles */
    if (cfg.xLabel) {
      var xl = svgEl('text', {
        x: m.left + iw / 2, y: H - 6, class: 'plot-axis-title', 'text-anchor': 'middle'
      });
      xl.textContent = cfg.xLabel;
      svg.appendChild(xl);
    }
    if (cfg.yLabel) {
      var yl = svgEl('text', {
        x: 14, y: m.top + ih / 2, class: 'plot-axis-title', 'text-anchor': 'middle',
        transform: 'rotate(-90 14 ' + (m.top + ih / 2) + ')'
      });
      yl.textContent = cfg.yLabel;
      svg.appendChild(yl);
    }

    container.appendChild(svg);

    /* legend */
    if (cfg.legend !== false && series.length > 1) {
      var legend = document.createElement('div');
      legend.className = 'plot-legend';
      series.forEach(function (s) {
        var item = document.createElement('span');
        item.className = 'plot-legend-item';
        var sw = document.createElement('span');
        sw.className = 'plot-swatch';
        if (s.color) sw.style.background = s.color;
        item.appendChild(sw);
        item.appendChild(document.createTextNode(s.label || ''));
        legend.appendChild(item);
      });
      container.appendChild(legend);
    }
  }

  return { render: render, fmt: fmt, niceTicks: niceTicks };
});

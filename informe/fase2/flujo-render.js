// Motor de flujogramas de «Fase 2 — Procesos» (opción A: flujo-como-dato).
//
// Recibe el flujo de un proceso como datos estructurados —carriles por rol,
// nodos (inicio/tarea/decisión/fin) con los sistemas que tocan, y aristas con
// etiqueta opcional— y lo dibuja como BPMN con carriles en SVG, con layout
// propio por capas (sin librería). Sigue las 6 convenciones BPMN del prompt
// del equipo. Temeable por variables de estilo/app.css.
//
// window.FlujoRender.svg(flujo)  -> string SVG
// window.FlujoRender.montar(cont, flujo)  -> pinta en `cont` con botón de ampliar
//
// Esquema de `flujo`:
//   { carriles: ["Rol A", "Rol B", ...],
//     nodos: [ {id, carril, tipo:"inicio|tarea|decision|fin", n:"etiqueta", sistemas:["Odoo",...] } ],
//     aristas: [ {de:"id", a:"id", etq:"Sí"} ] }

(function () {
  "use strict";

  var NS = "http://www.w3.org/2000/svg";
  var COL_W = 210;      // ancho de columna (paso del flujo)
  var LANE_H = 132;     // alto de carril (da sitio al rombo más alto)
  var NODE_W = 158;     // ancho de caja de tarea
  var NODE_H = 56;
  var DIAM = 62;        // lado MÍNIMO del rombo de decisión; crece con su texto
  var ROMBO_CAR = 13;   // caracteres por línea dentro del rombo
  var ROMBO_LIN = 4;    // líneas que admite antes de recortar
  var ROMBO_W = 180;    // ancho máximo, para no invadir la columna vecina
  var ROMBO_H = 118;
  var EVT = 34;         // diámetro de evento
  var PAD_L = 190;      // margen izquierdo (rótulos de carril)
  var PAD_T = 34;

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // parte un texto en <= 2-3 líneas para caber en la caja
  function lineas(txt, max, tope) {
    max = max || 22;
    tope = tope || 3;
    var pals = String(txt).split(/\s+/), out = [], cur = "";
    pals.forEach(function (p) {
      if ((cur + " " + p).trim().length > max && cur) { out.push(cur); cur = p; }
      else cur = (cur ? cur + " " : "") + p;
    });
    if (cur) out.push(cur);
    // Lo que no cabe se marca. Cortar en seco hace desaparecer texto sin que nadie
    // lo note, que es lo que pasaba con las preguntas largas de los rombos.
    if (out.length > tope) {
      out = out.slice(0, tope);
      out[tope - 1] = out[tope - 1].replace(/\s*\S*$/, "") + "\u2026";
    }
    return out;
  }

  // --- layout por capas: columna = camino más largo desde un inicio ---
  function disponer(flujo) {
    var idx = {};
    flujo.nodos.forEach(function (n) { idx[n.id] = n; });
    var sal = {}, ent = {};
    flujo.nodos.forEach(function (n) { sal[n.id] = []; ent[n.id] = []; });
    flujo.aristas.forEach(function (e) {
      if (sal[e.de]) sal[e.de].push(e.a);
      if (ent[e.a]) ent[e.a].push(e.de);
    });

    var col = {}, visto = {};
    function prof(id, guard) {
      if (col[id] != null) return col[id];
      if (guard[id]) return 0;               // corta ciclos (loop-back)
      guard[id] = true;
      var ins = ent[id].filter(function (d) { return !guard[d]; });
      var c = ins.length ? Math.max.apply(null, ins.map(function (d) { return prof(d, guard) + 1; })) : 0;
      guard[id] = false;
      col[id] = c;
      return c;
    }
    flujo.nodos.forEach(function (n) { prof(n.id, {}); });

    // normaliza columnas a enteros consecutivos
    var cols = flujo.nodos.map(function (n) { return col[n.id]; });
    var maxC = Math.max.apply(null, cols);

    var carrilIdx = {};
    flujo.carriles.forEach(function (c, i) { carrilIdx[c] = i; });

    // posición de cada nodo
    var pos = {};
    // reparte varios nodos en la misma celda (col,carril) verticalmente
    var celda = {};
    flujo.nodos.forEach(function (n) {
      var ci = col[n.id];
      var li = carrilIdx[n.carril] != null ? carrilIdx[n.carril] : 0;
      var k = ci + ":" + li;
      celda[k] = (celda[k] || 0) + 1;
    });
    var usoCelda = {};
    flujo.nodos.forEach(function (n) {
      var ci = col[n.id];
      var li = carrilIdx[n.carril] != null ? carrilIdx[n.carril] : 0;
      var k = ci + ":" + li;
      var total = celda[k], ord = (usoCelda[k] = (usoCelda[k] || 0) + 1) - 1;
      var cx = PAD_L + ci * COL_W + COL_W / 2;
      var baseY = PAD_T + li * LANE_H + LANE_H / 2;
      var cy = baseY + (ord - (total - 1) / 2) * 74;
      pos[n.id] = { x: cx, y: cy, col: ci, lane: li };
    });

    var w = PAD_L + (maxC + 1) * COL_W + 30;
    var h = PAD_T + flujo.carriles.length * LANE_H + 60;  // margen abajo: la rama de un rombo
    // del ÚLTIMO carril se desvía por debajo, y con 20 px su etiqueta caía fuera del lienzo
    // y no se dibujaba — el rombo parecía tener una sola salida rotulada.
    return { pos: pos, w: w, h: h, maxC: maxC, carrilIdx: carrilIdx, idx: idx };
  }

  // Dimensiona el rombo con su pregunta. En un rombo el rectángulo inscrito mide
  // la mitad de cada diagonal: para que quepa un texto de w x h hacen falta
  // diagonales de 2w y 2h. Con un rombo fijo, todo texto que pase de dos palabras
  // se sale por los cuatro lados.
  function medidaRombo(n) {
    if (n._rls) return;
    n._rls = lineas(n.n, ROMBO_CAR, ROMBO_LIN);
    var anchoT = Math.max.apply(null, n._rls.map(function (t) { return t.length * 6.3; }));
    n._rw = Math.max(DIAM, Math.min(ROMBO_W, 2 * anchoT + 18));
    n._rh = Math.max(DIAM, Math.min(ROMBO_H, 2 * n._rls.length * 12 + 16));
  }

  function nodoSVG(n, p) {
    // Solo los cuatro tipos conocidos llegan al atributo: el flujo puede venir de la plataforma.
    var cls = "fx-nodo fx-" + ({ inicio: 1, tarea: 1, decision: 1, fin: 1 }[n.tipo] ? n.tipo : "tarea");
    var out = "";
    if (n.tipo === "inicio" || n.tipo === "fin") {
      out += '<circle class="' + cls + '" cx="' + p.x + '" cy="' + p.y + '" r="' + EVT / 2 + '"/>';
      var ls = lineas(n.n, 20);
      ls.forEach(function (t, i) {
        out += '<text class="fx-evt-t" x="' + p.x + '" y="' + (p.y + EVT / 2 + 13 + i * 12) + '" text-anchor="middle">' + esc(t) + '</text>';
      });
    } else if (n.tipo === "decision") {
      medidaRombo(n);
      var dx = n._rw / 2, dy = n._rh / 2;
      out += '<path class="' + cls + '" d="M' + p.x + ',' + (p.y - dy) + ' L' + (p.x + dx) + ',' + p.y +
        ' L' + p.x + ',' + (p.y + dy) + ' L' + (p.x - dx) + ',' + p.y + ' Z"><title>' + esc(n.n) + '</title></path>';
      n._rls.forEach(function (t, i, a) {
        out += '<text class="fx-nodo-t" x="' + p.x + '" y="' + (p.y - (a.length - 1) * 6 + i * 12) + '" text-anchor="middle">' + esc(t) + '</text>';
      });
    } else {
      out += '<rect class="' + cls + '" x="' + (p.x - NODE_W / 2) + '" y="' + (p.y - NODE_H / 2) +
        '" width="' + NODE_W + '" height="' + NODE_H + '" rx="9"/>';
      lineas(n.n, 24).forEach(function (t, i, a) {
        out += '<text class="fx-nodo-t" x="' + p.x + '" y="' + (p.y - (a.length - 1) * 6 + i * 12) + '" text-anchor="middle">' + esc(t) + '</text>';
      });
      (n.sistemas || []).forEach(function (s, i) {
        var ty = p.y + NODE_H / 2 + 12 + i * 14;
        out += '<text class="fx-sis" x="' + p.x + '" y="' + ty + '" text-anchor="middle">' + esc(s) + '</text>';
      });
    }
    return out;
  }

  // Reparte las salidas etiquetadas de cada nodo entre sus vértices: la primera
  // por la derecha y las demás por arriba o por abajo, según adonde vayan; si a un
  // lado le tocan varias, se escalonan. Sin esto dos ramas salen por el mismo
  // punto y sus etiquetas no se pueden atribuir: el rombo parece tener una sola
  // salida aunque las dos estén dibujadas.
  function ramasDecision(flujo, L) {
    var porNodo = {}, out = [];
    flujo.aristas.forEach(function (e, i) {
      out[i] = null;
      if (!e.etq) return;
      (porNodo[e.de] = porNodo[e.de] || []).push(i);
    });
    Object.keys(porNodo).forEach(function (id) {
      var a = L.pos[id], usados = { arriba: 0, abajo: 0 };
      porNodo[id].forEach(function (idx, n) {
        if (n === 0) { out[idx] = { lado: "der", k: 0 }; return; }
        var b = L.pos[flujo.aristas[idx].a];
        var lado = (b && a && b.y < a.y) ? "arriba" : "abajo";
        out[idx] = { lado: lado, k: usados[lado]++ };
      });
    });
    return out;
  }

  function aristaSVG(e, L, rama, entrada) {
    var a = L.pos[e.de], b = L.pos[e.a];
    if (!a || !b) return "";
    var na = L.idx[e.de], nb = L.idx[e.a];
    var ax = a.x + anchoNodo(na) / 2, bx = b.x - anchoNodo(nb) / 2;
    var d, etqP;
    // Si al nodo de destino ya llega otra arista, esta entra por arriba en vez de
    // por el borde izquierdo: si no, las dos comparten el último tramo horizontal
    // y se ven como una sola flecha doble.
    var porArriba = entrada > 0 && b.col > a.col;
    var byTop = b.y - altoNodo(nb) / 2;
    // Rama que no sale por la derecha: usa el vértice de arriba o el de abajo, con
    // su escalón si a ese lado le tocó más de una.
    if (rama && rama.lado !== "der" && b.col > a.col) {
      var sube = rama.lado === "arriba";
      var ey = sube ? a.y - altoNodo(na) / 2 : a.y + altoNodo(na) / 2;
      var sep = 24 + rama.k * 34;
      var y1 = sube ? ey - sep : ey + sep;
      d = porArriba
        ? "M" + a.x + "," + ey + " V" + y1 + " H" + b.x + " V" + byTop
        : "M" + a.x + "," + ey + " V" + y1 + " H" + (bx - 14) + " V" + b.y + " H" + bx;
      etqP = { x: a.x + 22, y: y1 + (sube ? -7 : 15) };
      var etq2 = '<text class="fx-etq" x="' + etqP.x + '" y="' + etqP.y + '" text-anchor="middle">' + esc(e.etq) + '</text>';
      return '<path class="fx-arista" d="' + d + '" marker-end="url(#fxflecha)"/>' + etq2;
    }
    if (b.col > a.col) {
      // ¿hay un nodo en medio y a la misma altura? La recta lo atravesaría, y la
      // rama larga de un rombo se vería como si no saliera de él.
      // El trazado lleva dos tramos horizontales, uno a la altura de salida y otro
      // a la de llegada. Basta con que un nodo intermedio estorbe UNO de los dos
      // para que la rama lo atraviese y su flecha quede tapada detrás de la caja.
      // El trazado son tres tramos: sale en horizontal a la altura de salida, sube o
      // baja en vertical por el centro, y entra en horizontal a la de llegada. Se
      // comprueba la GEOMETRÍA de los tres contra la caja de cada nodo, no la columna:
      // mirar solo las columnas intermedias dejaba pasar el caso que de verdad se ve,
      // que es la bajada rozando un nodo de la MISMA columna del destino en un carril
      // de en medio. Ahí la flecha atraviesa la caja de lado a lado.
      var midx0 = (ax + bx) / 2, excl = [e.de, e.a];
      var choca = !tramoLibre(L, excl, ax, a.y, midx0, a.y) ||
                  !tramoLibre(L, excl, midx0, a.y, midx0, b.y) ||
                  !tramoLibre(L, excl, midx0, b.y, bx, b.y);
      if (choca) {
        // Rodea por encima de las dos alturas, pero dejando pasar al nodo MÁS ALTO que hay
        // en medio: con 40 px fijos, un rombo con la pregunta larga sigue sobresaliendo y
        // la flecha le pasa por dentro.
        var alto = 0;
        Object.keys(L.pos).forEach(function (id) {
          if (id === e.de || id === e.a) return;
          var p = L.pos[id];
          if (p.col <= a.col || p.col > b.col) return;
          if (Math.abs(p.y - Math.min(a.y, b.y)) > LANE_H / 2) return;
          alto = Math.max(alto, altoNodo(L.idx[id]) / 2);
        });
        var yr = Math.min(a.y, b.y) - Math.max(40, alto + 22);
        // Si por arriba no cabe, se rodea por DEBAJO de las dos alturas: salirse del
        // lienzo deja la flecha sin dibujar, que es peor que un desvío largo.
        var porDebajo = yr < PAD_T + 10;
        if (porDebajo) yr = Math.max(a.y, b.y) + Math.max(40, alto + 22);
        // La bajada tampoco puede caer sobre una caja: se prueban posiciones cada vez
        // más a la izquierda hasta dar con una libre. Bajar siempre pegado al destino
        // metía la flecha por dentro del nodo que ocupa esa columna en otro carril.
        var xd = porArriba ? b.x : bx - 10;
        for (var k = 0; k < 14; k++) {
          var cand = (porArriba ? b.x : bx - 10) - k * 16;
          if (cand <= ax + 12) break;
          if (tramoLibre(L, excl, cand, yr, cand, porArriba ? byTop : b.y)) { xd = cand; break; }
        }
        d = porArriba
          ? "M" + ax + "," + a.y + " h10 V" + yr + " H" + xd + " V" + byTop
          : "M" + ax + "," + a.y + " h10 V" + yr + " H" + xd + " V" + b.y + " H" + bx;
      } else {
        var midx = (ax + bx) / 2;
        d = porArriba
          ? "M" + ax + "," + a.y + " H" + b.x + " V" + byTop
          : "M" + ax + "," + a.y + " H" + midx + " V" + b.y + " H" + bx;
      }
      // La etiqueta se ancla SIEMPRE a la salida del nodo, también cuando la rama
      // rodea: si viaja con el trazado acaba a dos carriles de su propio rombo.
      etqP = { x: ax + 14, y: a.y - 8 };  // pegada a SU rombo: con dos rombos seguidos,
      // una etiqueta a 26 px del borde de uno ancho cae casi a medio camino del otro
      // y deja de poder atribuirse, ni a ojo ni midiendo.
    } else if (b.col === a.col) {
      // mismo nivel, distinto carril
      d = "M" + a.x + "," + (a.y + altoNodo(na) / 2) + " V" + (b.y - altoNodo(nb) / 2);
      etqP = { x: a.x + 22 + (rama ? rama.k : 0) * 48, y: a.y + altoNodo(na) / 2 + 16 };
    } else {
      // retorno (loop-back): sale por abajo, va a la izquierda, sube
      var y0 = a.y + altoNodo(na) / 2 + 16;
      d = "M" + a.x + "," + (a.y + altoNodo(na) / 2) + " V" + y0 +
        " H" + (b.x - anchoNodo(nb) / 2 - 24) + " V" + b.y + " H" + (b.x - anchoNodo(nb) / 2);
      etqP = { x: a.x + 22 + (rama ? rama.k : 0) * 48, y: y0 - 6 };
    }
    var etq = e.etq ? '<text class="fx-etq" x="' + etqP.x + '" y="' + etqP.y + '" text-anchor="middle">' + esc(e.etq) + '</text>' : "";
    return '<path class="fx-arista" d="' + d + '" marker-end="url(#fxflecha)"/>' + etq;
  }

  function anchoNodo(n) { if (n.tipo === "decision") { medidaRombo(n); return n._rw; } return n.tipo === "inicio" || n.tipo === "fin" ? EVT : NODE_W; }
  function altoNodo(n) { if (n.tipo === "decision") { medidaRombo(n); return n._rh; } return n.tipo === "inicio" || n.tipo === "fin" ? EVT : NODE_H; }
  // ¿Estorba algún nodo a un tramo recto? Se mide contra la CAJA, no contra la columna:
  // una bajada puede rozar un nodo que está en la misma columna del destino, en un
  // carril de en medio, y ahí la flecha atraviesa la caja de lado a lado.
  function tramoLibre(L, excl, x0, y0, x1, y1) {
    var ok = true;
    Object.keys(L.pos).forEach(function (id) {
      if (!ok || excl.indexOf(id) >= 0) return;
      var p = L.pos[id], q = L.idx[id];
      var hw = anchoNodo(q) / 2 + 8, hh = altoNodo(q) / 2 + 8;
      if (Math.max(x0, x1) > p.x - hw && Math.min(x0, x1) < p.x + hw &&
          Math.max(y0, y1) > p.y - hh && Math.min(y0, y1) < p.y + hh) ok = false;
    });
    return ok;
  }

  function dibujarCuerpo(flujo, L) {
    var s = '<defs><marker id="fxflecha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">' +
      '<path d="M0,0 L10,5 L0,10 z" fill="var(--tinta-media)"/></marker></defs>';
    flujo.carriles.forEach(function (c, i) {
      var y = PAD_T + i * LANE_H;
      // La alternancia se marca aquí, por índice de carril. Con :nth-child en el CSS
      // contaban también los textos de cada rótulo (de 1 a 4 renglones), y dos
      // carriles seguidos podían salir del mismo tono.
      s += '<rect class="fx-lane' + (i % 2 ? ' fx-lane-alt' : '') + '" x="' + PAD_L + '" y="' + y + '" width="' + (L.w - PAD_L - 20) + '" height="' + LANE_H + '"/>';
    });
    var ramas = ramasDecision(flujo, L);
    var llegadas = {};
    flujo.aristas.forEach(function (e, i) {
      var k = llegadas[e.a] || 0;
      s += aristaSVG(e, L, ramas[i], k);
      llegadas[e.a] = k + 1;
    });
    flujo.nodos.forEach(function (n) { s += nodoSVG(n, L.pos[n.id]); });
    return s;
  }

  function dibujarCabeceras(flujo, x0) {
    var s = "";
    flujo.carriles.forEach(function (c, i) {
      var y = PAD_T + i * LANE_H;
      s += '<rect class="fx-lane-cab" x="' + x0 + '" y="' + y + '" width="150" height="' + LANE_H + '"/>';
      // Cuatro líneas, no tres: el carril tiene 132 px de alto y un cargo con país
      // se come cuatro renglones. Con tres, la última quedaba reducida a «…».
      lineas(c, 20, 4).forEach(function (t, k, arr) {
        s += '<text class="fx-lane-t" x="' + (x0 + 75) + '" y="' + (y + LANE_H / 2 - (arr.length - 1) * 7 + k * 13) + '" text-anchor="middle">' + esc(t) + '</text>';
      });
    });
    return s;
  }

  function svg(flujo) {
    if (!flujo || !flujo.nodos || !flujo.nodos.length) return "";
    var L = disponer(flujo);
    var s = '<svg class="fx-svg" viewBox="0 0 ' + L.w + ' ' + L.h + '" width="' + L.w + '" height="' + L.h + '" xmlns="' + NS + '">';
    s += dibujarCuerpo(flujo, L);
    s += dibujarCabeceras(flujo, PAD_L - 150);
    s += "</svg>";
    return s;
  }

  function svgPartes(flujo) {
    if (!flujo || !flujo.nodos || !flujo.nodos.length) return null;
    var L = disponer(flujo);
    var wCuerpo = Math.max(200, L.w - PAD_L);
    var cabs = '<svg class="fx-svg" viewBox="0 0 152 ' + L.h + '" width="152" height="' + L.h + '" xmlns="' + NS + '">' +
      dibujarCabeceras(flujo, 1) + "</svg>";
    var cuerpo = '<svg class="fx-svg" viewBox="' + PAD_L + ' 0 ' + wCuerpo + ' ' + L.h + '" width="' + wCuerpo + '" height="' + L.h + '" xmlns="' + NS + '">' +
      dibujarCuerpo(flujo, L) + "</svg>";
    return { cabs: cabs, cuerpo: cuerpo };
  }

  function habilitarArrastre(sc) {
    var drag = null;
    function mover(e) {
      if (!drag) return;
      if (e.pointerId != null && e.pointerId !== drag.id) return;
      sc.scrollLeft = drag.sl - (e.clientX - drag.x);
      sc.scrollTop = drag.st - (e.clientY - drag.y);
    }
    function soltar(e) {
      if (!drag) return;
      if (e && e.pointerId != null && e.pointerId !== drag.id) return;
      drag = null;
      sc.classList.remove("fx-drag");
      window.removeEventListener("pointermove", mover);
      window.removeEventListener("pointerup", soltar);
      window.removeEventListener("pointercancel", soltar);
    }
    sc.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "touch" || e.button !== 0) return;
      var rect = sc.getBoundingClientRect();
      // Deja libres las barras nativas de desplazamiento.
      if (e.clientX >= rect.left + sc.clientWidth || e.clientY >= rect.top + sc.clientHeight) return;
      if (sc.scrollWidth <= sc.clientWidth && sc.scrollHeight <= sc.clientHeight) return;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, sl: sc.scrollLeft, st: sc.scrollTop };
      sc.classList.add("fx-drag");
      window.addEventListener("pointermove", mover);
      window.addEventListener("pointerup", soltar);
      window.addEventListener("pointercancel", soltar);
      e.preventDefault();
    });
    sc.addEventListener("scroll", function () {
      sc.classList.toggle("fx-con-scroll", sc.scrollLeft > 4);
    }, { passive: true });
  }

  function montar(cont, flujo, titulo) {
    var partes = svgPartes(flujo);
    if (!partes) { cont.innerHTML = '<div class="f2-vacio">Flujograma pendiente.</div>'; return; }
    cont.innerHTML =
      '<div class="fx-marco">' +
      '<div class="fx-scroll"><div class="fx-pista">' +
      '<div class="fx-cabs-sticky">' + partes.cabs + '</div>' +
      '<div class="fx-lienzo">' + partes.cuerpo + '</div>' +
      '</div></div>' +
      '<button class="fx-ampliar" type="button">⤢ Ampliar</button>' +
      '</div>';
    habilitarArrastre(cont.querySelector(".fx-scroll"));
    cont.querySelector(".fx-ampliar").addEventListener("click", function () {
      abrirLightbox(svg(flujo), titulo || "Flujo de actividades");
    });
  }

  function abrirLightbox(html, titulo) {
    var ov = document.createElement("div");
    ov.className = "fx-lb";
    ov.innerHTML = '<div class="fx-lb-bar"><b>' + esc(titulo) + '</b><button type="button" class="fx-lb-x">✕</button></div>' +
      '<div class="fx-lb-vp"><div class="fx-lb-world">' + html + '</div></div>';
    document.body.appendChild(ov);
    var vp = ov.querySelector(".fx-lb-vp"), world = ov.querySelector(".fx-lb-world");
    var cam = { x: 20, y: 20, s: 1 };
    function ap() { world.style.transform = "translate(" + cam.x + "px," + cam.y + "px) scale(" + cam.s + ")"; }
    ap();
    vp.addEventListener("wheel", function (e) {
      e.preventDefault();
      var f = Math.pow(1.0015, -e.deltaY), ns = Math.min(3, Math.max(.2, cam.s * f)); f = ns / cam.s;
      cam.x = e.offsetX - (e.offsetX - cam.x) * f; cam.y = e.offsetY - (e.offsetY - cam.y) * f; cam.s = ns; ap();
    }, { passive: false });
    var drag = null;
    vp.addEventListener("pointerdown", function (e) { drag = { x: e.clientX, y: e.clientY }; vp.setPointerCapture(e.pointerId); });
    vp.addEventListener("pointermove", function (e) {
      if (!drag) return;
      cam.x += e.clientX - drag.x; cam.y += e.clientY - drag.y; drag = { x: e.clientX, y: e.clientY }; ap();
    });
    vp.addEventListener("pointerup", function () { drag = null; });
    function cerrar() { ov.remove(); document.removeEventListener("keydown", onk); }
    function onk(e) { if (e.key === "Escape") cerrar(); }
    ov.querySelector(".fx-lb-x").addEventListener("click", cerrar);
    document.addEventListener("keydown", onk);
  }

  window.FlujoRender = { svg: svg, montar: montar };
})();

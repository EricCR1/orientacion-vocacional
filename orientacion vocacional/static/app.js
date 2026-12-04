// ---------- Armar la lista de preguntas ----------
function barajar(lista) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const marcar = (lista, seccion) => lista.map((p) => ({ ...p, seccion }));

const mezcladas = marcar(barajar(aptitudes), "aptitudes");

const preguntas = [
  ...marcar(intereses.slice(0, 15), "intereses"),
  { ...controles.intereses, seccion: "intereses", control: true },
  ...marcar(intereses.slice(15), "intereses"),
  ...mezcladas.slice(0, 15),
  { ...controles.aptitudes, seccion: "aptitudes", control: true },
  ...mezcladas.slice(15),
];

const respuestas = {};
let actual = 0;

// ---------- Mostrar una pregunta ----------
function mostrar() {
  const p = preguntas[actual];
  const sec = SECCIONES[p.seccion];

  document.getElementById("progreso").textContent =
    `Pregunta ${actual + 1} de ${preguntas.length}`;
  document.getElementById("barra-progreso").style.width =
    `${(actual / preguntas.length) * 100}%`;
  document.getElementById("instruccion").textContent = sec.instruccion;
  document.getElementById("encabezado").textContent = sec.encabezado;
  document.getElementById("pregunta").textContent = p.texto;
  document.getElementById("atras").hidden = actual === 0;

  const cont = document.getElementById("opciones");
  cont.innerHTML = "";
  sec.etiquetas.forEach((etiqueta, i) => {
    const valor = i + 1;
    const b = document.createElement("button");
    b.innerHTML = `<span class="num">${valor}</span>${etiqueta}`;
    if (respuestas[p.id] === valor) b.classList.add("elegida");
    b.onclick = () => elegir(valor);
    cont.appendChild(b);
  });
}

function elegir(valor) {
  respuestas[preguntas[actual].id] = valor;
  if (actual < preguntas.length - 1) {
    actual++;
    mostrar();
  } else {
    terminar();
  }
}

document.getElementById("atras").onclick = () => {
  if (actual > 0) {
    actual--;
    mostrar();
  }
};

// ---------- Terminar: revisar controles y mandar al motor ----------
function terminar() {
  const fallo = preguntas.some((p) => p.control && respuestas[p.id] !== p.esperado);
  if (fallo) {
    document.getElementById("test").hidden = true;
    document.getElementById("alerta").hidden = false;
    return;
  }
  enviar();
}

async function enviar() {
  // Solo se mandan las 60 respuestas que puntúan (las de control no).
  const datos = {};
  for (const [id, v] of Object.entries(respuestas)) {
    if (id.startsWith("i_") || id.startsWith("a_")) datos[id] = v;
  }

  document.getElementById("test").hidden = true;
  const res = document.getElementById("resultado");
  res.hidden = false;
  res.innerHTML = "<p>Calculando tu resultado…</p>";

  try {
    const r = await fetch("/resultado", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datos),
    });
    if (!r.ok) throw new Error("Error del servidor");
    mostrarResultado(await r.json());
  } catch (e) {
    res.innerHTML =
      "<p>Ocurrió un error al calcular el resultado. Revisa la terminal de Flask.</p>";
  }
}

// ---------- Mostrar el resultado ----------
function mostrarResultado(datos) {
  const areas = Object.entries(datos).sort((a, b) => b[1] - a[1]);
  const res = document.getElementById("resultado");

  let html = `<h2>Tu resultado</h2>
    <p class="sub">Tu perfil se acerca más al área:</p>
    <p class="ganadora">${areas[0][0]}</p>
    <div class="barras">`;

  for (const [area, valor] of areas) {
    const ancho = Math.max(0, Math.min(100, valor));
    html += `<div class="fila">
      <div class="etiqueta"><span>${area}</span><span>${valor}%</span></div>
      <div class="pista"><div class="relleno" style="width:${ancho}%"></div></div>
    </div>`;
  }

  html += `</div>
    <p class="nota">Este resultado es una guía basada en tus respuestas, no un diagnóstico.</p>
    <button class="secundario" onclick="location.reload()">Volver a hacer el test</button>`;
  res.innerHTML = html;
}

mostrar();
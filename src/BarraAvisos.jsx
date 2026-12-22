import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// ================= BARRA DE AVISOS =================
// Lista de avisos. Se enseñan TODOS los que estén vigentes, uno debajo de otro.
// Para quitar todos: deja la lista vacía →  const AVISOS = [];
//
// texto:       lo que se lee en la barra
// enlace:      (opcional) a qué página lleva el botón, y su texto
// cuentaAtras: (opcional) fecha y hora límite. Se muestra un contador y el aviso
//              desaparece solo al llegar a esa hora. Formato: 'AAAA-MM-DDTHH:MM:00+01:00'
//              (+01:00 es la hora de España en invierno; en verano sería +02:00)
// hasta:       (opcional) fecha en la que DEJA de verse sola (AAAA-MM-DD). Ese día ya no aparece.
// fondo:       color de la barra
const AVISOS = [
  {
    texto:
      "📦 Por las fiestas, los pedidos de esta semana se enviarán el lunes 28.",
    hasta: "2026-12-28",
    fondo: "#3e4f22",
  },
  {
    texto:
      "🎁 ¿Lo quieres antes del 24? Haz tu pedido antes del lunes 21 a las 10:00.",
    cuentaAtras: "2026-12-21T10:00:00+01:00",
    fondo: "#8b1e1e",
  },
  // Cuando acabe el plazo de Navidad, sale este solo
  {
    texto:
      "🥂 ¿Lo quieres para Nochevieja? Haz tu pedido antes del lunes 28 a las 16:00.",
    cuentaAtras: "2026-12-28T16:00:00+01:00",
    fondo: "#8b1e1e",
  },
];

function vigente(aviso, ahora) {
  if (aviso.cuentaAtras && ahora >= new Date(aviso.cuentaAtras).getTime())
    return false;
  if (aviso.hasta && new Date(ahora).toISOString().slice(0, 10) >= aviso.hasta)
    return false;
  return true;
}

// "1 d 03 h 25 min 10 s" → lo que queda hasta la hora límite
function tiempoRestante(limite, ahora) {
  const total = Math.max(
    0,
    Math.floor((new Date(limite).getTime() - ahora) / 1000),
  );
  const d = Math.floor(total / 86400);
  const h = Math.floor((total % 86400) / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const dos = (n) => String(n).padStart(2, "0");
  return { d, h: dos(h), m: dos(m), s: dos(s) };
}

function Contador({ limite, ahora }) {
  const t = tiempoRestante(limite, ahora);
  const caja = (valor, unidad) => (
    <span
      className="d-inline-block bg-white text-dark rounded px-2 mx-1 fw-bold"
      style={{ minWidth: "2.6em" }}
    >
      {valor}
      <span className="fw-normal small ms-1">{unidad}</span>
    </span>
  );
  return (
    <span className="d-inline-block my-1" aria-hidden="true">
      {t.d > 0 && caja(t.d, "d")}
      {caja(t.h, "h")}
      {caja(t.m, "min")}
      {caja(t.s, "s")}
    </span>
  );
}

function BarraAvisos() {
  const [cerrado, setCerrado] = useState(false);
  const [ahora, setAhora] = useState(() => Date.now());

  const avisos = AVISOS.filter((a) => vigente(a, ahora));

  // El contador se actualiza cada segundo (solo si algún aviso tiene cuenta atrás)
  const conContador = avisos.some((a) => a.cuentaAtras);
  useEffect(() => {
    if (!conContador) return undefined;
    const id = setInterval(() => setAhora(Date.now()), 1000);
    return () => clearInterval(id);
  }, [conContador]);

  if (cerrado || avisos.length === 0) return null;

  return (
    <div className="position-relative" role="region" aria-label="Avisos">
      {avisos.map((aviso) => (
        <div
          key={aviso.texto}
          className="text-white text-center small py-2 px-5"
          style={{ backgroundColor: aviso.fondo }}
        >
          <span className="fw-semibold">{aviso.texto}</span>
          {aviso.cuentaAtras && (
            <>
              {" "}
              <span className="text-nowrap">
                Quedan <Contador limite={aviso.cuentaAtras} ahora={ahora} />
              </span>
            </>
          )}
          {aviso.enlace && (
            <Link to={aviso.enlace.ruta} className="text-white fw-bold ms-2">
              {aviso.enlace.texto}
            </Link>
          )}
        </div>
      ))}

      <button
        type="button"
        className="btn-close btn-close-white position-absolute top-50 end-0 translate-middle-y me-3"
        style={{ fontSize: "0.7rem" }}
        aria-label="Cerrar avisos"
        onClick={() => setCerrado(true)}
      ></button>
    </div>
  );
}

export default BarraAvisos;
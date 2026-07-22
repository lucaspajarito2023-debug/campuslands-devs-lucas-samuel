// Lista de reservas
const reservas = [
  {
    nombre: "Ana",
    destino: "Cancún",
    actividad: "Snorkel",
    edad: 25,
    costoBase: 1500
  },
  {
    nombre: "Luis",
    destino: "Puerto Vallarta",
    actividad: "Paracaidismo",
    edad: 16,
    costoBase: 3500
  },
  {
    nombre: "María",
    destino: "Los Cabos",
    actividad: "Paracaidismo",
    edad: 28,
    costoBase: 4000
  },
  {
    nombre: "Carlos",
    destino: "Oaxaca",
    actividad: "Senderismo",
    edad: 17,
    costoBase: 1200
  }
];

// Función para validar la reserva
function validarReserva(reserva) {
  if (reserva.actividad === "Paracaidismo" && reserva.edad < 18) {
    return false;
  }
  return true;
}

// Función para calcular el costo con impuesto
function calcularCostoFinal(costoBase) {
  const impuesto = costoBase * 0.12;
  return costoBase + impuesto;
}

// Procesamiento de reservas
const reservasAprobadas = reservas
  .filter(validarReserva)
  .map((reserva) => ({
    ...reserva,
    costoFinal: calcularCostoFinal(reserva.costoBase)
  }));

// Mostrar resumen
console.log("=== RESUMEN DE RESERVAS APROBADAS ===");

reservasAprobadas.forEach((reserva) => {
  console.log(`
Cliente: ${reserva.nombre}
Destino: ${reserva.destino}
Actividad: ${reserva.actividad}
Edad: ${reserva.edad}
Costo Base: $${reserva.costoBase.toFixed(2)}
Costo Final: $${reserva.costoFinal.toFixed(2)}
----------------------------------------
`);
});

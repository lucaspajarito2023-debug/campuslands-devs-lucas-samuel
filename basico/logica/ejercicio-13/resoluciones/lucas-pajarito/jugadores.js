// Lista de jugadores
const jugadores = [
  {
    nombre: "Carlos",
    partidos: 12,
    victorias: 9,
    puntosFavor: 980,
    puntosContra: 850
  },
  {
    nombre: "Ana",
    partidos: 15,
    victorias: 11,
    puntosFavor: 1120,
    puntosContra: 980
  },
  {
    nombre: "Luis",
    partidos: 0,
    victorias: 0,
    puntosFavor: 0,
    puntosContra: 0
  },
  {
    nombre: "María",
    partidos: 10,
    victorias: 7,
    puntosFavor: 900,
    puntosContra: 820
  }
];

// Función para procesar jugadores
function analizarJugadores(lista) {
  const jugadoresValidos = [];

  for (const jugador of lista) {

    // Validación
    if (jugador.partidos === 0) {
      console.log(`⚠️ ${jugador.nombre} no puede ser evaluado porque tiene 0 partidos.`);
      continue;
    }

    // Winrate
    jugador.winrate = ((jugador.victorias / jugador.partidos) * 100).toFixed(2);

    // Diferencia de puntos
    jugador.diferencia = jugador.puntosFavor - jugador.puntosContra;

    jugadoresValidos.push(jugador);
  }

  // Ordenar
  jugadoresValidos.sort((a, b) => {
    if (b.winrate != a.winrate) {
      return b.winrate - a.winrate;
    }
    return b.diferencia - a.diferencia;
  });

  return jugadoresValidos;
}

// Procesar información
const ranking = analizarJugadores(jugadores);

// Mostrar resultados
console.log("🏆 Ranking de Jugadores\n");

ranking.forEach((jugador, index) => {
  console.log(`${index + 1}. ${jugador.nombre}`);
  console.log(`   Partidos: ${jugador.partidos}`);
  console.log(`   Victorias: ${jugador.victorias}`);
  console.log(`   Winrate: ${jugador.winrate}%`);
  console.log(`   Diferencia de puntos: ${jugador.diferencia}`);
  console.log("--------------------------------");
});
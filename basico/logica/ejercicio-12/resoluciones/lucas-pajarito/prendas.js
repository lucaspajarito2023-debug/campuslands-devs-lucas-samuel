// Lista de prendas
const prendas = [
  {
    nombre: "Playera",
    talla: "M",
    stock: 8,
    ventasSemana: 6
  },
  {
    nombre: "Pantalón",
    talla: "L",
    stock: 3,
    ventasSemana: 5
  },
  {
    nombre: "Sudadera",
    talla: "M",
    stock: 10,
    ventasSemana: 2
  },
  {
    nombre: "Chamarra",
    talla: "XL",
    stock: 2,
    ventasSemana: 8
  },
  {
    nombre: "Short",
    talla: "S",
    stock: 6,
    ventasSemana: 1
  }
];

// Procesamiento de las prendas
const reporte = prendas.map(prenda => {
  const bajoStock = prenda.stock < 5;

  let reposicion = (prenda.ventasSemana * 2) - prenda.stock;

  // Evitar reposición negativa
  if (reposicion < 0) {
    reposicion = 0;
  }

  return {
    ...prenda,
    bajoStock,
    reposicion
  };
});

// Mostrar reporte agrupado por talla
const tallas = [...new Set(reporte.map(prenda => prenda.talla))];

console.log("===== REPORTE DE INVENTARIO =====");

tallas.forEach(talla => {
  console.log(`\nTalla: ${talla}`);

  reporte
    .filter(prenda => prenda.talla === talla)
    .forEach(prenda => {
      console.log(`
Prenda: ${prenda.nombre}
Stock: ${prenda.stock}
Ventas Semana: ${prenda.ventasSemana}
Bajo Stock: ${prenda.bajoStock ? "Sí" : "No"}
Reposición Recomendada: ${prenda.reposicion}
---------------------------------------
`);
    });
});

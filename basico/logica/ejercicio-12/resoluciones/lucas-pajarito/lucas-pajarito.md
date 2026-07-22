# Sistema de Control de Inventario de Prendas

## Descripción

Este programa administra el inventario de una tienda de ropa, permitiendo identificar prendas con bajo stock, calcular la cantidad recomendada para reposición y generar un reporte organizado por talla.

El sistema facilita la toma de decisiones para mantener un inventario adecuado de acuerdo con las ventas registradas durante la semana.

---

# Objetivos

El programa realiza las siguientes tareas:

1. Define una lista de prendas con su información.
2. Identifica cuáles tienen bajo stock.
3. Calcula la cantidad recomendada para reposición.
4. Evita que la reposición tenga valores negativos.
5. Genera un reporte organizado por talla.

---

# Estructura de los datos

Cada prenda contiene la siguiente información:

| Campo | Descripción |
|--------|-------------|
| nombre | Nombre de la prenda |
| talla | Talla disponible |
| stock | Cantidad disponible en inventario |
| ventasSemana | Número de unidades vendidas durante la semana |

Ejemplo:

```javascript
{
    nombre: "Playera",
    talla: "M",
    stock: 8,
    ventasSemana: 6
}
```

---

# Funcionamiento del programa

## 1. Registro de prendas

Se crea un arreglo llamado `prendas` que almacena toda la información del inventario.

---

## 2. Identificación de bajo stock

El programa verifica si una prenda tiene menos de cinco unidades disponibles.

Condición utilizada:

```javascript
stock < 5
```

Si se cumple, la propiedad `bajoStock` toma el valor **true**.

---

## 3. Cálculo de reposición

Para conocer la cantidad recomendada para reabastecer una prenda se utiliza la siguiente fórmula:

```text
Reposición = (Ventas de la semana × 2) − Stock
```

Esta operación estima el inventario necesario considerando el comportamiento reciente de las ventas.

Implementación:

```javascript
let reposicion = (ventasSemana * 2) - stock;
```

---

## 4. Evitar reposición negativa

Si el cálculo produce un número menor que cero, el programa asigna automáticamente el valor **0**.

```javascript
if (reposicion < 0) {
    reposicion = 0;
}
```

Esto evita solicitar reposiciones innecesarias cuando existe suficiente inventario.

---

## 5. Generación del reporte

Las prendas se agrupan por talla y se muestra la siguiente información:

- Nombre de la prenda.
- Stock disponible.
- Ventas de la semana.
- Estado de bajo stock.
- Cantidad recomendada para reposición.

Para ello se utilizan los métodos:

- `map()`
- `filter()`
- `forEach()`

---

# Flujo del programa

```text
Registrar prendas
        │
        ▼
Evaluar stock
        │
        ▼
¿Stock menor a 5?
        │
        ▼
Marcar bajo stock
        │
        ▼
Calcular reposición
        │
        ▼
Si es negativa → asignar 0
        │
        ▼
Agrupar por talla
        │
        ▼
Mostrar reporte
```

---

# Ejemplo de salida

```text
===== REPORTE DE INVENTARIO =====

Talla: M

Prenda: Playera
Stock: 8
Ventas Semana: 6
Bajo Stock: No
Reposición Recomendada: 4

Prenda: Sudadera
Stock: 10
Ventas Semana: 2
Bajo Stock: No
Reposición Recomendada: 0

Talla: L

Prenda: Pantalón
Stock: 3
Ventas Semana: 5
Bajo Stock: Sí
Reposición Recomendada: 7

Talla: XL

Prenda: Chamarra
Stock: 2
Ventas Semana: 8
Bajo Stock: Sí
Reposición Recomendada: 14

Talla: S

Prenda: Short
Stock: 6
Ventas Semana: 1
Bajo Stock: No
Reposición Recomendada: 0
```

---

# Conclusión

Este programa permite gestionar de forma sencilla el inventario de una tienda de ropa. Mediante la validación del stock, el cálculo de la reposición y la generación de reportes por talla, facilita el control de existencias y ayuda a planificar el reabastecimiento de productos de manera eficiente.

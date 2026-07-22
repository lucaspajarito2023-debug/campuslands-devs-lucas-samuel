# Sistema de Gestión de Reservas Turísticas

## Descripción

Este programa administra un conjunto de reservas turísticas aplicando reglas de negocio para validar la información de los clientes y calcular el costo final de cada reserva.

El flujo del programa consiste en:

1. Crear una lista de reservas.
2. Validar si la reserva cumple con las restricciones de edad.
3. Calcular el costo final agregando un impuesto del 12%.
4. Filtrar las reservas inválidas.
5. Mostrar un resumen únicamente de las reservas aprobadas.

---

# Estructura del código

## 1. Creación de reservas

Se define un arreglo llamado `reservas` que contiene la información de cada cliente.

Cada reserva posee los siguientes atributos:

| Campo | Descripción |
|--------|-------------|
| nombre | Nombre del cliente |
| destino | Lugar que visitará |
| actividad | Actividad turística seleccionada |
| edad | Edad del cliente |
| costoBase | Precio antes de impuestos |

Ejemplo:

```javascript
{
    nombre: "Ana",
    destino: "Cancún",
    actividad: "Snorkel",
    edad: 25,
    costoBase: 1500
}
```

---

## 2. Validación de edad

La función `validarReserva()` verifica que los clientes cumplan con la edad mínima requerida.

### Regla implementada

- Si la actividad es **Paracaidismo**, el cliente debe tener **18 años o más**.

```javascript
function validarReserva(reserva) {
    if (reserva.actividad === "Paracaidismo" && reserva.edad < 18) {
        return false;
    }
    return true;
}
```

Si la reserva no cumple esta condición, será descartada.

---

## 3. Cálculo del impuesto

La función `calcularCostoFinal()` agrega un impuesto del **12%** al costo base.

Fórmula utilizada:

```text
Costo Final = Costo Base + (Costo Base × 0.12)
```

Implementación:

```javascript
function calcularCostoFinal(costoBase) {
    const impuesto = costoBase * 0.12;
    return costoBase + impuesto;
}
```

---

## 4. Filtrado de reservas

Se utiliza el método `filter()` para conservar únicamente las reservas válidas.

```javascript
.filter(validarReserva)
```

Posteriormente, mediante `map()` se agrega el costo final a cada reserva.

```javascript
.map(reserva => ({
    ...reserva,
    costoFinal: calcularCostoFinal(reserva.costoBase)
}))
```

---

## 5. Generación del resumen

Finalmente, el programa recorre las reservas aprobadas utilizando `forEach()` y muestra un resumen con la información del cliente.

El resumen incluye:

- Nombre
- Destino
- Actividad
- Edad
- Costo base
- Costo final con impuestos

---

# Flujo del programa

```text
Lista de reservas
        │
        ▼
Validar edad mínima
        │
        ▼
Eliminar reservas inválidas
        │
        ▼
Calcular impuesto (12%)
        │
        ▼
Generar costo final
        │
        ▼
Mostrar resumen de reservas aprobadas
```

---

# Ejemplo de salida

```text
=== RESUMEN DE RESERVAS APROBADAS ===

Cliente: Ana
Destino: Cancún
Actividad: Snorkel
Edad: 25
Costo Base: $1500.00
Costo Final: $1680.00

----------------------------------------

Cliente: María
Destino: Los Cabos
Actividad: Paracaidismo
Edad: 28
Costo Base: $4000.00
Costo Final: $4480.00

----------------------------------------

Cliente: Carlos
Destino: Oaxaca
Actividad: Senderismo
Edad: 17
Costo Base: $1200.00
Costo Final: $1344.00
```

> **Nota:** La reserva de **Luis** no aparece en el resumen porque no cumple con la edad mínima requerida para realizar la actividad de paracaidismo.

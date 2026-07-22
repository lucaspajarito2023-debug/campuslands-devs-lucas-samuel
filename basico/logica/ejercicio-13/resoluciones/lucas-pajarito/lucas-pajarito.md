# Análisis y Ranking de Jugadores

## Objetivo

Desarrollar un programa en JavaScript que permita almacenar información de varios jugadores, calcular su rendimiento y generar un ranking según sus estadísticas.

---

## Funcionalidad del código

El programa realiza las siguientes operaciones:

1. Guarda la información de varios jugadores:
   - Nombre
   - Partidos jugados
   - Victorias
   - Puntos a favor
   - Puntos en contra

2. Valida que cada jugador haya disputado al menos un partido. Si un jugador tiene **0 partidos**, el programa muestra un mensaje de advertencia y lo excluye del análisis para evitar una división entre cero.

3. Calcula el **Winrate** utilizando la fórmula:

   Winrate = (Victorias / Partidos) × 100

4. Calcula la **diferencia de puntos** mediante la siguiente operación:

   Diferencia = Puntos a favor − Puntos en contra

5. Ordena a los jugadores:
   - Primero por mayor porcentaje de victorias (Winrate).
   - En caso de empate, por mayor diferencia de puntos.

6. Muestra un ranking final con las estadísticas de cada jugador.

---

## Resultado esperado

Al ejecutar el programa se obtiene:

- Validación de jugadores con datos incorrectos.
- Cálculo automático del porcentaje de victorias.
- Cálculo de la diferencia de puntos.
- Ranking ordenado según el rendimiento de los jugadores.

---

## Conclusión

Este programa demuestra el uso de arreglos de objetos, funciones, validaciones, cálculos matemáticos y ordenamiento de datos en JavaScript para generar un ranking de jugadores de forma automática.
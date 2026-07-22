# Práctica: Buenas prácticas para la creación de commits en Git

## Objetivo

Aplicar buenas prácticas al momento de registrar cambios en un repositorio Git mediante la creación de commits claros, específicos y fáciles de entender por otros desarrolladores.

---

# Objetivos de la práctica

- Crear tres cambios pequeños en el proyecto.
- Escribir mensajes de commit utilizando verbos claros.
- Evitar mensajes genéricos como `update`, `cambios` o `fix`.
- Listar el historial de commits.
- Evaluar si otro desarrollador puede comprender el historial.

---

# Desarrollo

## 1. Crear tres cambios pequeños

Se dividió el trabajo en tres partes independientes para facilitar el seguimiento de los cambios.

### Cambio 1

Se creó la estructura inicial del proyecto con las carpetas necesarias.

**Commit**

```bash
git commit -m "Agregar estructura inicial del proyecto y carpetas principales"
```

---

### Cambio 2

Se añadió la documentación del proyecto, explicando la función de cada carpeta y los tipos de evidencias aceptadas.

**Commit**

```bash
git commit -m "Añadir documentación de carpetas y tipos de evidencias aceptadas"
```

---

### Cambio 3

Se implementó el sistema de reservas turísticas y se documentó su funcionamiento.

**Commit**

```bash
git commit -m "Implementar sistema de reservas y documentar su funcionamiento"
```

---

# Mensajes de commit

Los mensajes utilizados cumplen con las siguientes recomendaciones:

- Inician con un verbo en infinitivo.
- Describen claramente el cambio realizado.
- Representan una única modificación por commit.
- Son fáciles de entender sin necesidad de revisar el código.

---

# Mensajes que deben evitarse

No es recomendable utilizar mensajes poco descriptivos como:

```text
update
cambios
fix
trabajo
última versión
commit final
```

Estos mensajes no permiten identificar qué se modificó en el proyecto.

---

# Historial de commits

El historial del repositorio quedaría de la siguiente manera:

```text
a1b2c3d Agregar estructura inicial del proyecto y carpetas principales

d4e5f6g Añadir documentación de carpetas y tipos de evidencias aceptadas

h7i8j9k Implementar sistema de reservas y documentar su funcionamiento
```

---

# Evaluación del historial

Sí, otro desarrollador podría comprender el historial porque:

- Cada commit representa un cambio específico.
- Los mensajes describen claramente el trabajo realizado.
- El historial refleja el orden lógico en el que evolucionó el proyecto.
- Es posible identificar rápidamente cuándo se creó la estructura, cuándo se añadió la documentación y cuándo se implementó la funcionalidad principal.

---

# Conclusión

Dividir el trabajo en cambios pequeños y utilizar mensajes de commit claros mejora la organización del proyecto y facilita la colaboración entre desarrolladores. Un historial bien documentado permite revisar, mantener o revertir cambios de forma más sencilla y eficiente.

# Anexos

![1](./img/commits.png)
![2](./img/listar.png)
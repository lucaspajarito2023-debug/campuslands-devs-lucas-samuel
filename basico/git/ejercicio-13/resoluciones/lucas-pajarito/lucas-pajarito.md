# Resolución de Conflictos en Git con Ramas

## Objetivo

Practicar el uso de ramas en Git y aprender a resolver conflictos de fusión (merge) cuando dos ramas modifican el mismo archivo (`estructura.md`), conservando los cambios de ambas.

---

## Descripción del ejercicio

Durante el desarrollo se trabajó con dos ramas diferentes:

- **Rama 1:** agregó la sección **Modelado** al archivo `estructura.md`.
- **Rama 2:** agregó la sección **Renders** al mismo archivo.

Al intentar realizar el **merge**, Git detectó un conflicto porque ambas ramas modificaron la misma parte del archivo.

---

## Problema encontrado

Git marcó el archivo `estructura.md` con indicadores de conflicto para que fueran revisados manualmente.

Ejemplo:

```text
<<<<<<< HEAD
Sección Modelado
=======
Sección Renders
>>>>>>> rama-renders
```

---

## Solución aplicada

Se resolvió el conflicto realizando los siguientes pasos:

1. Abrir el archivo `estructura.md`.
2. Revisar las diferencias entre ambas ramas.
3. Conservar las dos secciones:
   - Modelado
   - Renders
4. Eliminar las marcas de conflicto generadas por Git.
5. Guardar el archivo.
6. Agregar el archivo al área de preparación.

```bash
git add estructura.md
```

7. Crear el commit de resolución.

```bash
git commit -m "Resolver conflicto conservando modelado y renders"
```

---

## Resultado

Después de resolver el conflicto:

- ✅ Se conservaron las secciones **Modelado** y **Renders**.
- ✅ El merge se completó correctamente.
- ✅ Se registró un commit con la resolución del conflicto.
- ✅ El historial de Git quedó actualizado sin pérdida de información.

---

## Conclusión

Este ejercicio permitió comprender el proceso de resolución de conflictos en Git, identificando las diferencias entre ramas y fusionando correctamente los cambios para mantener el trabajo realizado por ambos desarrolladores.
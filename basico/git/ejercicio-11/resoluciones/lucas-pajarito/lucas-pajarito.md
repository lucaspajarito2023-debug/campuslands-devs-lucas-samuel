# Comandos básicos de Git

Este documento describe tres comandos fundamentales de Git que ayudan a conocer el estado del repositorio y a gestionar cambios temporales durante el desarrollo.

---

# `git status`

Muestra el estado actual del repositorio.

Permite conocer:

- Archivos modificados.
- Archivos nuevos que aún no están siendo rastreados.
- Archivos preparados (*staged*) para el próximo commit.
- La rama actual.
- Si el repositorio está sincronizado con el remoto.

## Sintaxis

```bash
git status
```

## Ejemplo

```bash
$ git status

On branch main

Changes not staged for commit:
  modified:   src/app.js

Untracked files:
  docs/readme.md
```

## ¿Cuándo usarlo?

Es recomendable ejecutarlo antes de realizar:

- `git add`
- `git commit`
- `git push`
- `git stash`

De esta forma se verifica qué cambios existen en el repositorio.

---

# `git stash`

Guarda temporalmente los cambios que aún no se desean confirmar mediante un commit.

Los cambios se almacenan en una pila (*stash*) y el directorio de trabajo vuelve al último commit realizado.

Es útil cuando:

- Se necesita cambiar de rama rápidamente.
- Es necesario resolver un error urgente.
- Se desea guardar trabajo incompleto sin crear un commit.

## Sintaxis

```bash
git stash
```

## Ejemplo

Antes:

```
archivo.js (modificado)
README.md (modificado)
```

Ejecutando:

```bash
git stash
```

Resultado:

- Los cambios desaparecen del directorio de trabajo.
- Git los guarda temporalmente.

---

# `git stash pop`

Recupera el último conjunto de cambios almacenados con `git stash` y lo elimina de la pila.

## Sintaxis

```bash
git stash pop
```

## Ejemplo

```bash
git stash
```

Se cambia de rama y posteriormente:

```bash
git stash pop
```

Resultado:

- Los archivos vuelven a aparecer con sus modificaciones.
- El stash utilizado se elimina automáticamente.

---

# Flujo de trabajo

```text
Modificar archivos
        │
        ▼
   git status
        │
        ▼
¿Necesitas cambiar de rama?
        │
       Sí
        │
        ▼
    git stash
        │
        ▼
 Cambiar de rama
        │
        ▼
 Volver a la rama original
        │
        ▼
  git stash pop
        │
        ▼
 Continuar trabajando
```

---

# Resumen

| Comando | Descripción |
|---------|-------------|
| `git status` | Muestra el estado actual del repositorio y los cambios pendientes. |
| `git stash` | Guarda temporalmente los cambios sin realizar un commit. |
| `git stash pop` | Recupera los cambios guardados y elimina el stash utilizado. |


# Evidencias

- Git status
![status](./img/status.png)

- Git stash
![stash](./img/stash.png)

- Git stash pop
![stash pop](./img/stash-pop.png)
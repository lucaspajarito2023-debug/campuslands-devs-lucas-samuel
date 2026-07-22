# Estructura del Proyecto

Este proyecto organiza sus recursos en diferentes carpetas según su propósito dentro del flujo de trabajo de diseño, modelado y documentación.

## Estructura

```text
.
├── docs/
├── materiales/
├── modelos/
├── planos/
└── renders/
```

## Descripción de las carpetas

### 📄 docs/

Contiene toda la documentación del proyecto, por ejemplo:

- Especificaciones técnicas.
- Manuales de uso.
- Requisitos.
- Memorias descriptivas.
- Documentación de procesos.
- Archivos README adicionales.

---

### 🎨 materiales/

Almacena los materiales utilizados en los modelos y renders.

Ejemplos:

- Texturas.
- Mapas PBR (Albedo, Normal, Roughness, etc.).
- Materiales personalizados.
- Bibliotecas de materiales.
- Imágenes de referencia para acabados.

---

### 🧩 modelos/

Contiene los modelos 3D del proyecto.

Puede incluir:

- Modelos originales.
- Versiones editables.
- Componentes reutilizables.
- Objetos importados.
- Archivos de software CAD o modelado (Blender, SketchUp, SolidWorks, etc.).

---

### 📐 planos/

Incluye toda la documentación técnica en formato de planos.

Ejemplos:

- Planos de planta.
- Cortes.
- Elevaciones.
- Detalles constructivos.
- Planos de fabricación.
- Exportaciones en PDF o DWG.

---

### 🖼️ renders/

Contiene las imágenes generadas para la presentación del proyecto.

Puede incluir:

- Renders finales.
- Vistas preliminares.
- Imágenes para documentación.
- Animaciones o secuencias de render (si aplica).

---

## Flujo de trabajo recomendado

```text
Modelos
    │
    ▼
Materiales
    │
    ▼
Renders

Modelos
    │
    ▼
Planos

Todo el proceso
    │
    ▼
Documentación (docs)
```

## Recomendaciones

- Mantener nombres de archivos claros y descriptivos.
- No almacenar archivos temporales o de caché.
- Organizar versiones cuando existan múltiples iteraciones.
- Documentar cambios importantes dentro de `docs/`.

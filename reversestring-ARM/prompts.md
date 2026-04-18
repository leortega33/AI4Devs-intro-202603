# Plan de desarrollo: Reverse String

## Objetivo
Crear una página web con lógica en JavaScript que invierta el orden de una cadena de texto ingresada por el usuario.

**Ejemplo:** si el usuario ingresa `AI4Devs`, la aplicación debe retornar `sveD4IA`.

---

## Chatbot utilizado
**Claude Sonnet (claude-sonnet-4-5)**

---

## Plan de desarrollo

### Fase 1 — Estructura HTML (`index.html`)
- Agregar un campo de texto (`<input>`) para que el usuario ingrese la cadena.
- Agregar un botón inicialmente oculto (`display: none`) que solo se muestre cuando el texto tenga más de 3 caracteres.
- Agregar un elemento de visualización (por ejemplo, `<p>` o `<div>`) donde se muestre el resultado en tiempo real.
- Enlazar el archivo `script.js` al final del `<body>`.

### Fase 2 — Lógica JavaScript (`script.js`)
- Implementar una función `reverseString(str)` que:
  1. Reciba la cadena como parámetro.
  2. La convierta en un arreglo de caracteres con `.split('')`.
  3. Invierta el arreglo con `.reverse()`.
  4. Una los caracteres de vuelta en una cadena con `.join('')`.
  5. Retorne el resultado.
- Agregar un manejador de evento `input` sobre el campo de texto (no `click`) que:
  1. Lea el valor del campo en cada pulsación de tecla.
  2. Muestre u oculte el botón según si el texto tiene más de 3 caracteres.
  3. Llame a `reverseString()` con el valor actual.
  4. Actualice el resultado en tiempo real sin necesidad de pulsar el botón.
  5. Limpie el resultado si el texto queda vacío.
- El botón puede mantenerse como acción secundaria opcional (por ejemplo, copiar o limpiar).

### Fase 3 — Estilos (CSS en línea o `<style>`)
- Centrar el contenido en la página.
- Aplicar estilos básicos al input, botón y resultado para mejorar la legibilidad.
- El botón debe usar `display: none` por defecto y mostrarse con `display: block` desde JavaScript cuando corresponda.
- Agregar transición suave (`transition`) en la aparición del botón.

### Fase 4 — Validación y pruebas
- Verificar el ejemplo del enunciado: `AI4Devs` → `sveD4IA`.
- Verificar que el resultado se actualiza en tiempo real mientras se escribe.
- Verificar que el botón está oculto con 0, 1, 2 o 3 caracteres.
- Verificar que el botón aparece al ingresar el 4to carácter.
- Verificar que el botón vuelve a ocultarse si se borra hasta quedar con 3 o menos caracteres.
- Probar con caracteres especiales, números y espacios.

---

## Prompts utilizados

### Prompt 1 (prompt de diseño y generación de código)
> Tengo dos archivos base: `index.html` (con estructura HTML mínima que ya enlaza `script.js`) y `script.js` (vacío). Necesito una página web con lógica en JavaScript que invierta el orden de una cadena de texto ingresada por el usuario. Ejemplo: si el usuario ingresa `AI4Devs`, debe mostrar `sveD4IA`. La interfaz debe incluir un campo de texto, un botón para ejecutar la inversión y un área para mostrar el resultado. Agrega estilos básicos en línea para que se vea limpio y centrado. Genera el contenido completo de ambos archivos.

### Prompt 2 (nuevos requisitos de comportamiento)
> Modifica la solución anterior para cumplir dos nuevos requisitos: (1) el botón debe estar oculto por defecto y solo mostrarse cuando el texto ingresado tenga más de 3 caracteres; (2) la cadena invertida debe actualizarse en tiempo real mientras el usuario escribe, sin necesidad de pulsar el botón. Usa el evento `input` en lugar de `click` como disparador principal.

---

## Resultado esperado
Una página web funcional, sin dependencias externas, con HTML, CSS básico y JavaScript puro, que muestre la cadena invertida en tiempo real mientras el usuario escribe, y que presente un botón solo cuando el texto supere los 3 caracteres.

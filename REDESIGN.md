# PROMPT — Rediseño del portafolio GaboDev (v3.0.0) estilo menú de MGS Master Collection

## 1. Rol y objetivo

Actuá como desarrollador frontend senior con foco en UI animada y fidelidad visual pixel-perfect.

Tenés que **rediseñar por completo el frontend público** del portafolio de GaboDev (proyecto descripto en `CONTEXT.md`) para que funcione como el **menú de la Metal Gear Solid Master Collection**: una experiencia de pantallas (título → menú principal → submenús) con transiciones animadas, y no como una web de scroll con secciones.

El resultado tiene que verse **exactamente como las 3 imágenes de referencia** y llevar las animaciones propias de ese estilo de menú.

## 2. Material de entrada

- `CONTEXT.md`: documentación técnica del proyecto actual. Leelo completo antes de tocar nada.
- Imágenes de referencia (1920×1080):
  - `inicio.png`: pantalla de título ("PULSA UN BOTÓN").
  - `pantalla_2.png`: menú principal.
  - `Portafolio.png`: selección de proyecto.
- Carpeta **`Portafolio boceto`**: contiene los recursos gráficos (retrato en tinta, logo GABODEV!, texturas, emblema, etc.).
- **`CV.pdf`** (raíz del proyecto; mi CV actual, también adjunto como `GaboDev-CV.pdf`): es la **fuente de verdad del contenido** de las pantallas de información (formación, experiencia, habilidades, contacto). Si el `CV.pdf` del repo no coincide con el adjunto, avisame.

### Paso 0 (obligatorio, antes de escribir código)

1. Listá el contenido de `Portafolio boceto` y describí qué es cada archivo (nombre, tamaño, transparencia, uso previsto).
2. Mirá las 3 imágenes de referencia y escribí un plan corto: estructura de pantallas, assets que usás en cada una, y qué falta.
3. **No inventes assets.** Si falta algo (por ejemplo la textura de telaraña o el emblema), usá un placeholder claramente marcado y avisame al final con una lista.
4. Presentame el plan y seguí con la implementación.

## 3. Restricciones técnicas

- Mantener el stack actual: **HTML5 + CSS3 + JavaScript vanilla** en `public/`. Sin React, Vue, Tailwind ni bundlers.
- **No tocar el backend**, con **una única excepción**: la ruta `/cv` (ver la pantalla CV en la sección 8). El resto (`server.js`, API REST, MongoDB, Cloudinary, sesiones, `/api/projects`, `/api/work-previews`) queda igual. El panel `/admin` tiene que seguir funcionando igual.
- Tipografías: partí de las ya usadas (Bebas Neue, Barlow Condensed, Rajdhani, Share Tech Mono) y ajustá comparando contra las referencias hasta que el peso, el ancho y el espaciado coincidan.
- Colores: **muestreá los colores directamente de las imágenes de referencia** (el rojo del logo es un rojo más puro que el `--red: #D90429` actual). Definilos como variables CSS.
- Diseño base en **1920×1080 (16:9)**. En escritorio, construí un "stage" de 1920×1080 que escale proporcionalmente al viewport (letterbox si hace falta) para conservar las proporciones de las referencias. En móvil (< 768 px) usá un layout alternativo apilado (ver sección 9).
- Reemplazá `index.html`, `styles.css` y `main.js` por la nueva versión. Podés dividir en módulos JS/CSS si ayuda a ordenar, pero sin build step.

## 4. Arquitectura de pantallas

Una sola página con "pantallas" que se activan por estado (con hash en la URL para que funcione el botón Atrás del navegador):

| Hash | Pantalla |
|---|---|
| `#inicio` | Título: "PULSA UN BOTÓN" |
| `#menu` | Menú principal |
| `#proyectos` | Selección de proyecto |
| `#formacion` | Formación y Títulos |
| `#habilidades` | Habilidades Técnicas |
| `#servicios` | Servicios |
| `#cv` | Visor del CV |
| `#contacto` | Contacto |

La opción **CV** del menú abre la pantalla `#cv`, que **muestra el CV dentro del sitio**. No se descarga automáticamente.

## 5. Especificación visual de las 3 pantallas de referencia

Las medidas son aproximadas, sobre un lienzo de 1920×1080. Usalas como punto de partida y afiná comparando con las imágenes.

### 5.1 Pantalla de título (`inicio.png`)

- Fondo blanco.
- **Izquierda:** retrato en tinta/acuarela (rojo, negro, gris) a sangre en el borde inferior izquierdo, ocupando aprox. x 0–1060.
- **Abajo a la izquierda:** dos franjas blancas semitransparentes que se desvanecen hacia la derecha, con texto fino en gris oscuro: "Portafolio de GaboDev" (y ≈ 955–990, ancho ≈ 510) y "Ver.3.0.0" (y ≈ 1025–1058, ancho ≈ 330).
- **Derecha:** barra roja vertical a altura completa (x ≈ 1530–1600) con el texto **"PULSA UN BOTÓN"** en negro, mayúsculas, con mucho espaciado entre letras, rotado 90° (se lee de arriba hacia abajo), centrado verticalmente.
- A su derecha, el **logo GABODEV!** en rojo, grande y rotado, ocupando casi toda la altura (x ≈ 1630–1880). Sobre una banda roja lleva la palabra **PROGRAMADOR** en blanco, con letras muy espaciadas y rotadas.

### 5.2 Menú principal (`pantalla_2.png`)

- **Izquierda:** el logo GABODEV! ahora en el borde izquierdo (x ≈ 10–260), con la banda roja y "PROGRAMADOR" en blanco. Junto a él, el mismo retrato ocupando el centro-izquierda, sobre un fondo gris claro con **textura de telaraña con gotas de rocío** (tonos grises muy suaves).
- **Línea divisoria** vertical negra de ~2 px en x ≈ 1195. Todo lo que está a la derecha es el panel de información.
- **Cabecera del panel (y 0–310):**
  - "Programando desde" (texto chico, condensado) y debajo **"2022"** en tipografía condensada enorme y negra.
  - Corchetes/ticks verticales finos que enmarcan el bloque (x ≈ 1186, 1840, 1905) y un **"!" rojo** grande.
  - Emblema gris translúcido grande arriba a la derecha (centro ≈ 1750, 150; radio ≈ 140).
  - Línea horizontal inferior (y ≈ 308) con una **muesca a 45°** hacia arriba en x ≈ 1605–1630 y continuación a y ≈ 288 hasta el borde derecho.
- **Biografía** (x ≈ 1217, y ≈ 325–530), texto gris (#555 aprox.), fuente condensada ~22 px, interlineado ~26 px:
  > Programador web y desarrollador de software orientado a la resolución de problemas y a la construcción de soluciones prácticas y escalables. Trabajo con Python, JavaScript y TypeScript tanto en frontend como en backend, con dominio de SQL y bases de datos.
  >
  > Cursando último año de la carrera Técnico Superior en Desarrollo de Software + IA en Instituto Nuevo Cuyo (incuyo.edu.ar), con experiencia real como QA Tester, Prompt Engineer y Ayudante de Cátedra.
- **Lista de opciones** (6 filas de ~60 px de alto, separadas ~9 px, x ≈ 1207–1908):
  1. **Portafolio** (seleccionada: relleno rojo sólido, texto blanco, con una pestaña roja que sobresale a la izquierda de la fila hasta x ≈ 1182)
  2. Formación y Títulos
  3. Habilidades Técnicas
  4. Servicios
  5. CV
  6. Contacto

  Las filas no seleccionadas tienen fondo transparente, borde negro de ~2 px y texto negro condensado (~30 px, peso medio) a x ≈ 1220.

### 5.3 Selección de proyecto (`Portafolio.png`)

- **Izquierda (x 0–1097):** panel negro con la **vista previa del proyecto seleccionado** (en la referencia, la captura de la landing de "Spider-Web ARG" es solo un ejemplo; las notas "foto del proyecto*" no deben aparecer en el sitio). El logo GABODEV! queda superpuesto en el borde izquierdo, igual que en el menú.
- **Columna gris** (x 1097–1195) con la textura, y una etiqueta vertical **"INTRODUCTION"** en fuente monoespaciada chica, rotada, abajo (x ≈ 1127, y ≈ 950–1050), con una línea fina de cierre.
- **Cabecera del panel:** igual que en el menú (Programando desde 2022, "!", emblema, línea con muesca), más una **tira de código de barras** con el contador **"[ 001 ]"** y líneas de microtexto decorativo superpuesto (en la referencia parece leerse "Shadow Moses Island Incident"; reemplazalo por texto propio, por ejemplo "GABODEV PORTFOLIO").
- **Barra de título** (y ≈ 350–392, líneas finas arriba y abajo, de x ≈ 1185 al borde derecho): ticks rojo a la izquierda y el texto **"Selección de Proyecto"** (~28 px).
- **Lista de proyectos** (x ≈ 1222–1920): tarjetas de ~154 px de alto separadas por una línea fina gris. Cada tarjeta tiene fondo negro (con la imagen del proyecto oscurecida) y el **nombre del proyecto alineado a la derecha** (blanco, condensado, ~40 px, bold).
- **Indicador de selección:** barra roja vertical fina (x ≈ 1199–1207) pegada a la izquierda de la tarjeta activa, de la misma altura que la tarjeta. Una línea vertical negra acompaña la lista (x ≈ 1210).
- Los textos "Imagen de fondo del proyecto*" son marcadores de posición: se reemplazan por la imagen real del proyecto.

## 6. Animaciones (parte central del encargo)

Todas con CSS (transform/opacity, `will-change` donde convenga) y JS solo para orquestar. Respetá `prefers-reduced-motion` (versión sin movimiento, solo fundidos).

**Pantalla de título**
- Entrada: barra roja y logo entran deslizando desde la derecha; el retrato aparece con un fundido + leve barrido (reveal) desde la izquierda; las franjas de texto se "dibujan" de izquierda a derecha.
- "PULSA UN BOTÓN" parpadea/pulsa suavemente en loop (opacidad 1 → 0.25, ~1.2 s).
- Leve parallax del retrato con el movimiento del mouse (muy sutil).

**Transición título → menú**
- Al presionar cualquier tecla, clic o toque: destello blanco/rojo breve (~120 ms), la barra roja barre la pantalla, y el **logo viaja de la derecha al borde izquierdo** mientras el retrato se acomoda al centro-izquierda y la textura de telaraña aparece con fundido.
- El panel derecho entra deslizando desde la derecha; la línea divisoria se dibuja de arriba hacia abajo.

**Menú principal**
- "2022" con efecto de entrada tipo glitch (desplazamiento horizontal con cortes RGB de ~300 ms) y luego estático.
- El emblema gris rota muy lentamente (≈ 60 s por vuelta) con opacidad baja.
- La biografía aparece con efecto máquina de escribir rápido (o línea por línea con fundido).
- Las 6 opciones entran en **cascada escalonada** (~60 ms entre cada una) con deslizamiento desde la derecha.
- Cambio de selección: el relleno rojo **se desplaza** de una fila a otra (transición de ~150 ms) y la pestaña roja izquierda acompaña. Opcional: micro-flicker de scanline al cambiar.

**Selección de proyecto**
- Entrada: cabecera, barra de título y tarjetas entran en cascada; el contador "[ 001 ]" cambia a "[ 002 ]", "[ 003 ]"… según el proyecto seleccionado, y las barras del código de barras se animan sutilmente.
- Al cambiar de proyecto: la **vista previa de la izquierda hace un crossfade con leve zoom** (scale 1.04 → 1) y un corte glitch corto; el indicador rojo se desliza a la nueva tarjeta; el título/etiqueta se actualiza.
- Tarjeta activa: imagen de fondo con más brillo y pequeño desplazamiento; las inactivas, más oscuras.
- Si hay más tarjetas que las visibles, la lista hace scroll suave siguiendo la selección.

**Entre pantallas**
- Navegar a un submenú o volver usa la misma transición (barrido rojo + desplazamiento del panel derecho). Volver es la animación inversa.

## 7. Navegación e interacción

- **Teclado:** ↑ / ↓ cambian la selección, Enter confirma, Esc o Backspace vuelven atrás, cualquier tecla avanza en la pantalla de título. En Selección de proyecto, ← / → cambian de categoría (ver sección 8).
- **Mouse:** hover selecciona la fila, clic confirma. Rueda del mouse mueve la selección en listas.
- **Táctil:** tocar selecciona y confirma.
- Foco visible y navegable para accesibilidad; roles ARIA adecuados (`menu`, `menuitem`, `listbox`, etc.).
- Sonidos de interfaz: **opcional**. Si los implementás, que estén silenciados por defecto, con un botón discreto para activarlos y usando solo archivos que existan en la carpeta de recursos.

## 8. Contenido y datos por pantalla

- **Selección de proyecto:** cargar desde `GET /api/projects` (respetando `order`) y mostrar `title`, `imageUrl` en la tarjeta y la vista previa, `description`, `tags`, categoría. Filtro de categorías (Todos, Programación, Desarrollo Web, Diseño, Video) como chips pequeños en el espacio libre de la barra de título, manteniendo el aspecto de la referencia.
  - **Enter** sobre un proyecto abre una **vista de detalle** con el mismo lenguaje visual (no el modal anterior sin estilizar): galería/carrusel de `images`, video (embed de YouTube o `<video>`), enlaces a demo (`link`) y repositorio (`githubUrl`). Esc vuelve a la lista.
  - Estados de carga, vacío y error con estilo coherente (por ejemplo "SIN SEÑAL").
- **Formación y Títulos** (contenido tomado del CV). Organizalo en sub-secciones navegables con ← / → (o pestañas chicas), con el mismo estilo del menú:
  - **Educación:**
    - Técnico Superior en Desarrollo de Software + IA — Instituto Nuevo Cuyo (INCUYO), incuyo.edu.ar — Marzo 2025 – actualmente cursando último año.
    - Bachiller en Ciencias Naturales — Escuela Secundaria Roberto Azzoni 4-050, Mendoza, Argentina — 2017 – 2021.
  - **Títulos:** Programador Junior · Desarrollador Full Stack Junior.
  - **Certificaciones:** Técnico en Hardware y Software · Análisis y Técnicas de Sistemas · Sistemas Operativos (Linux-Windows) · Inteligencia Artificial en la Nube · Sistemas de Programación Pymes.
  - **Idiomas:** Español (nativo) · Inglés B1 (intermedio).
  - **Experiencia:**
    - Freelance | Desarrollador Web — 2022 – Actualidad: sitios web con CRUD y sistemas de registro con base de datos, con JavaScript, TypeScript y Python en back-end y front-end.
    - Freelance | Prompt Engineer — 2025 – Actualidad: escritura y optimización de código asistido por IA en Python, JavaScript y TypeScript.
    - Freelance | Profesor Particular de Programación — Mayo 2026 – Actualidad: clases de Python y bases de datos, presenciales y remotas.
    - Spider-Web ARG | Fundador y Desarrollador — 2023 – Actualidad.
    - Instituto Nuevo Cuyo | Desarrollador Web y Ayudante de Cátedra — Marzo 2026 – Actualidad: desarrollo y mantenimiento de incuyo.edu.ar, apoyo en clases y dictado de contenidos de Python, SQL e IA.
    - Spider-Web ARG / Instituto Nuevo Cuyo | QA Tester — Enero 2026 – Actualidad: detección y resolución de errores en JavaScript y TypeScript.
- **Habilidades Técnicas:** los **nombres de las habilidades salen del CV**: HTML5, CSS3, Python, JavaScript, TypeScript, Java, C++, SQL, Docker, APIs, Infraestructura, Bases de datos relacionales y no relacionales (MongoDB), Git, GitHub, Visual Studio Code, Linux, IA, LLMs, buenas prácticas de programación asistida por IA, Arduino, Electrónica, Mantenimiento de Hardware y Software, N8N / Automatizaciones, Kubernetes.
  - Las que ya tienen porcentaje en `CONTEXT.md` se muestran como **barras animadas** que se llenan al entrar, agrupadas por categoría (Frontend, Backend y Bases de Datos, IA y QA, Diseño y Video).
  - Las que no tienen porcentaje se muestran como **chips/etiquetas** (por ejemplo Arduino, Electrónica, Mantenimiento de Hardware y Software, Kubernetes).
  - Al final, bloque de **habilidades blandas** (chips): Trabajo remoto, Resolución de problemas, Trabajo en equipo, Proactividad, Puntualidad.
  - Las habilidades que están en `CONTEXT.md` pero **no** aparecen en el CV (React, Photoshop / Illustrator, Premiere / Sony Vegas) no las borres: dejalas y listalas en el resumen final para que yo confirme si siguen.
- **Servicios:** las 5 tarjetas de servicios de `CONTEXT.md`. Agregá una tarjeta de **Clases particulares de programación** (Python y bases de datos, presencial y remota), que figura en el CV, y listala en el resumen final para que yo la apruebe.
- **CV (`#cv`): mostrar, no descargar.**
  - La pantalla usa el mismo esqueleto del menú (logo a la izquierda, panel derecho con cabecera y barra de título "Curriculum Vitae"). El PDF se muestra **embebido** (`<iframe>` o `<object>`) dentro de un marco con el estilo de las tarjetas, ocupando el máximo espacio útil, con fondo negro y borde fino.
  - Ruta `/cv` (única modificación permitida al backend): servir `CV.pdf` **en línea** en lugar de como adjunto, por ejemplo:
    ```js
    app.get('/cv', (req, res) => {
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', 'inline; filename="GaboDev-CV.pdf"');
      res.sendFile(path.join(__dirname, 'CV.pdf'));
    });
    ```
    Adaptalo a cómo está implementada hoy y verificá que `CV.pdf` siga incluido en el despliegue de Vercel. La ruta no debe usar `res.download` ni `attachment`.
  - Si el navegador no puede mostrar el PDF embebido (típico en móviles), mostrá un botón **"Abrir CV"** que lo abra en una pestaña nueva (`target="_blank"`, también en línea). **No agregues un botón de descarga**: el visor del navegador ya lo ofrece.
  - Entrada con animación coherente (marco que se dibuja, fundido del documento).
- **Contacto** (datos del CV): Mendoza, Argentina · **Disponible para trabajo remoto** · teléfono (+54) 261 556-2919 · gabrielreina052@gmail.com · portafolio-gabo-dev.vercel.app. Mantené los accesos a GitHub, LinkedIn, Telegram y WhatsApp que ya existen en el código actual (el WhatsApp puede apuntar al número del CV), el formulario y el efecto de terminal con máquina de escribir, con el mismo mecanismo que ya tienen.
- **Nombre y rol:** usá **"Gabriel Reina"** (como figura en el CV) y los roles "Programador Web · Desarrollador de Software · Técnico en Hardware y Software" donde haga falta un subtítulo.
- Estas pantallas **no tienen referencia visual**: usá exactamente el mismo esqueleto (logo a la izquierda, panel derecho con cabecera "Programando desde 2022", barra de título y contenido) y la misma tipografía, colores y animaciones, para que se sientan parte del mismo menú. La etiqueta vertical inferior ("INTRODUCTION") cambia según la pantalla (por ejemplo "SKILLS", "SERVICES", "CONTACT").

## 9. Responsive, rendimiento y accesibilidad

- **Escritorio:** stage 1920×1080 escalado. Verificar en 1366×768, 1920×1080 y 2560×1440.
- **Móvil (< 768 px):** layout apilado conservando la estética (logo vertical a un costado, retrato arriba, opciones del menú a ancho completo, lista de proyectos en columna). Mismas pantallas y transiciones, simplificadas.
- Optimizá imágenes (formatos modernos si los assets lo permiten), precargá lo necesario para que la pantalla de título aparezca de inmediato y cargá el resto en segundo plano.
- Contraste y legibilidad correctos, `lang="es"`, textos alternativos, soporte de `prefers-reduced-motion`.

## 10. Páginas secundarias

- `404.html` y `admin/login.html`: aplicarles el mismo estilo visual (colores, tipografías, logo) sin cambiar su lógica.
- El dashboard `/admin` queda funcionalmente intacto; solo se admite un retoque de colores si no rompe nada.

## 11. Modo claro / oscuro

Las referencias son únicamente en **modo claro**. Implementá ese diseño como único tema. Eliminá el toggle de tema del menú. Si más adelante quiero una variante oscura, la pido aparte.

## 12. Verificación (usá el navegador integrado)

1. Levantá el proyecto (`npm run dev`) y abrí cada pantalla.
2. Sacá capturas a 1920×1080 de `#inicio`, `#menu` y `#proyectos` (con el primer proyecto seleccionado) y **compará lado a lado con las imágenes de referencia**. Corregí posiciones, tamaños, colores y tipografías hasta que la diferencia sea mínima.
3. Probá toda la navegación (teclado, mouse, táctil con emulación), el botón Atrás del navegador y las transiciones de ida y vuelta.
4. Probá con datos reales de `/api/projects`, con lista vacía y con error de red. Verificá que `/cv` **se abre en el navegador sin descargarse** (en escritorio, embebido en `#cv` y también abriendo la URL directa) y que el botón alternativo funciona en móvil.
5. Revisá la consola: sin errores ni warnings.
6. Probá en móvil (emulación 390×844).

## 13. Entregables y criterios de aceptación

- Código nuevo en `public/` (`index.html`, `styles.css`, `main.js` y módulos auxiliares si los hay), sin romper backend ni admin.
- `CONTEXT.md` actualizado: nueva estructura de archivos, descripción de las pantallas, animaciones, atajos de teclado y assets usados.
- Resumen final con: lista de assets usados, placeholders pendientes, decisiones que tomaste y diferencias que hayan quedado respecto a las referencias.
- Criterios de aceptación:
  - Las 3 pantallas coinciden visualmente con las referencias a 1920×1080.
  - Todas las animaciones de la sección 6 funcionan, con y sin `prefers-reduced-motion`.
  - Los proyectos reales se cargan desde la API y el detalle muestra imágenes, video y enlaces.
  - La opción CV muestra el PDF en pantalla (nunca lo descarga solo) y el contenido de Formación, Habilidades y Contacto coincide con el CV.
  - Navegación completa por teclado, mouse y táctil.
  - Sin errores en consola; `/admin`, `/cv` y `404` funcionan.

## 14. Fuera de alcance

- Cambios en el modelo de datos, la API o el despliegue en Vercel.
- Frameworks o dependencias nuevas en el cliente.
- Modo oscuro.
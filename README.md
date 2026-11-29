# RAMCE’S 360° — prototipo privado v0.4

## Publicar y probar
1. Extrae el ZIP completo (en Windows: clic derecho → Extraer todo). No abras index.html directamente desde el ZIP.
2. Entra en `ramces-demo` y abre `index.html` en Chrome o Edge. Los archivos deben permanecer juntos. El modo local utiliza los archivos `.glb.js` para evitar el bloqueo de fetch con file://. Si no hay WebGL, utiliza un visor 360° por imágenes.
3. Para GitHub Pages, sube **todo el contenido** de esa carpeta al repositorio, incluidas las carpetas `assets/models/`, `assets/photos/` y `assets/turntables/`. `index.html` debe quedar en la raíz de publicación.
4. Settings → Pages → Deploy from a branch → main → /(root) → Save. No requiere npm, servidor de pago, API ni base de datos.
5. Alternativa local por HTTP: desde la carpeta `ramces-demo`, ejecuta `python -m http.server 8000` y abre `http://localhost:8000`.

## Catálogo y modelos 3D
13 fichas, 6 con experiencia 3D. Se mantienen los tres anillos conceptuales de la primera versión y se incorporan tres reconstrucciones con malla GLB:
- `colgante-69`: Medalla San Expedito → `assets/models/san-expedito.glb` (versión HD).
- `colgante-68`: Colgante rostro de Cristo → `assets/models/cristo.glb`.
- `colgante-serpiente-demo`: Colgante serpiente y pentagrama → `assets/models/serpiente.glb`. Ficha nueva a partir de la foto aportada; material, peso, medidas, precio y disponibilidad pendientes de confirmar. Se agrupa provisionalmente bajo Plata por su aspecto. El enlace dirige al catálogo general, no a una ficha específica.

Cada ficha muestra el render de portada, y ofrece fotografía original y vista 3D con giro, zoom, restablecimiento y ampliación. Los GLB se cargan al entrar en la vista 3D; se liberan recursos al salir. Si WebGL no está disponible o el modelo no carga, las tres medallas tienen una alternativa interactiva 360° de 24 imágenes renderizadas desde sus mallas GLB reales. Permite giro horizontal, zoom, giro automático y ampliación; no ofrece inclinación vertical libre. Las fotos aportadas de estas tres piezas están en `assets/photos/`. Los demás productos conservan sus enlaces originales.

## Archivos
- `styles.css`: diseño responsive.
- `catalogo.js`: productos, datos de referencia y asociación de modelos.
- `visor.js`: renderizador WebGL, geometría procedural y respaldo Canvas 2D para los anillos.
- `glb.js`: lector de los GLB estáticos incluidos (glTF 2.0, triángulos indexados, sin compresión ni transformaciones de nodo); calcula normales suaves. Usa el sombreado metálico del visor, no un motor PBR completo.
- `turntable.js`: visor de respaldo por imágenes con giro y zoom.
- `assets/models/*.glb.js`: copias codificadas de los GLB para apertura local sin fetch.
- `assets/turntables/`: 72 vistas WebP, 24 por colgante.
- `app.js`: búsqueda, filtros, favoritos locales, ficha, controles, carga bajo demanda y asistente de regalos.
- `assets/`: fotografías, renders y GLB.

## Optimización v0.4
95 archivos en total. Se conservan todos los GLB y sus copias locales; el giro alternativo usa 24 vistas por pieza.

## Alcance y límites
- Propuesta privada, no web oficial. Obtener autorización de la joyería antes de publicación pública o uso comercial de imágenes y marca.
- Los modelos son recreaciones ilustrativas de referencia, no escaneos ni especificaciones de fabricación; reverso, grosor y relieve estimados. Los datos originales no son inventario confirmado y no se inventaron precios.
- No hay pagos, carrito, login, backend ni panel administrativo. El botón de consulta enlaza al sitio oficial. Las fotografías remotas de otras piezas requieren conexión y permiso del sitio de origen.
- Validación v0.3: sintaxis JS, integridad de GLB y copias locales, 108 imágenes verificadas en v0.3. Prueba aislada en Chromium con imágenes reales incrustadas para evitar restricciones de navegación del entorno: 13 fichas, filtro de 6 piezas 3D, giro por imágenes, zoom, giro automático, ampliación y fotografía. Sin errores JS observados. La navegación directa file:// y la renderización WebGL de GPU siguen sin poder probarse en este entorno; tampoco se ha publicado en GitHub Pages.

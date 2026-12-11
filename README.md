# IPET N.º 66 — propuesta de sitio institucional

Proyecto Next.js basado en el archivo original. La interfaz incluye navegación agrupada, diseño adaptable y controles accesibles con teclado. El rediseño conserva las secciones, el recorrido académico interactivo, los artículos y el código de la mesa de entradas; incorpora el escudo recibido y utiliza fotografías reales con atribución en el sitio. Se quitó la calculadora de la ley de Ohm a pedido.

## Ejecutar localmente

Requisitos: Node.js 20.9 o superior y npm.

```bash
npm install
npm run dev
```

Abrir http://localhost:3000. `npm run typecheck` verifica TypeScript; `npm run build` genera la versión de producción.

## Mesa de entradas y base de datos

Sin `DATABASE_URL`, el sitio funciona como vista pública y muestra un aviso de que la mesa de entradas digital no está configurada. La sección de recursos utiliza los textos incluidos en el proyecto sin necesitar base de datos.

Para habilitar la mesa de entradas se necesita PostgreSQL, definir `DATABASE_URL` en `.env.local` y crear las tablas descritas en `src/db/schema.ts`, por ejemplo con `npx drizzle-kit push --config=drizzle.config.ts`. El formulario original guarda solicitudes y permite consultarlas por código y correo, pero no incluye un panel administrativo, notificaciones, ni un flujo para que el personal las gestione. Antes de usarlo con datos reales hay que desarrollar y revisar esos componentes, seguridad, controles de acceso, políticas de privacidad y respaldo. No conectar la vista de prueba a datos personales reales.

## Revisión previa a publicar

- Confirmar con la escuela correo electrónico, teléfono, horarios, requisitos, oferta y toda la información que pueda cambiar.
- La imagen de portada fue compartida por el usuario; la otra fotografía de la fachada procede de Inspección Técnica Zona I (2017), y la fotografía de Balseiro fue publicada por ENUla; las fuentes están enlazadas en la página. Confirmar permisos de uso y créditos con los titulares antes de publicar.
- Los artículos son contenidos editoriales incluidos en el proyecto original, no comunicados oficiales ni novedades verificadas. Revisarlos con la institución antes de publicarlos.
- El ZIP original mencionaba imágenes que no estaban incluidas; no se atribuyen fotografías inexistentes al archivo escolar.

- Las imágenes de la galería y los enlaces de Instagram y WhatsApp provienen de la página compartida https://white-crow-885154.hostingersite.com/. Verificar los canales, la autoría y los permisos, en particular los consentimientos para imágenes de estudiantes, antes de publicar. El retrato de Tamburini conserva la identificación de esa página y requiere verificación.

## Fotografías recientes

La galería incluye portadas de publicaciones del Instagram @ipet66.balseiro sobre ONIET 2026, Expo Balseiro 2026 Chicas en Ingeniería, CARLA 2026 y actividades de la comunidad; también incluye una publicación de Educación Técnica Córdoba sobre ONIET. La imagen del encuentro en la escuela procede de una nota de la Universidad Blas Pascal. Cada imagen reciente enlaza a su fuente. Verificar derechos de reproducción y autorizaciones de las personas fotografiadas, especialmente estudiantes menores, antes de publicar.

## Materias y temarios

La sección incluye enlaces a programas de la carpeta de Google Drive compartida, ordenados por año. Los temas se consultan al abrir cada documento. La lista está guardada en `src/lib/temarios.json` y no se sincroniza sola: al agregar, cambiar o eliminar archivos en Drive hay que actualizarla y volver a compilar. Los enlaces a la carpeta de cada año permiten consultar siempre su contenido actual. Las fechas, vigencia, permisos y disponibilidad de cada documento deben confirmarse con la escuela; existen archivos de diferentes ciclos.

## Chip Laboratory 66

El apartado de recursos enlaza al sitio externo https://chiplabs66.pages.dev/ y menciona a Alejandro Cantón y al Centro de Estudiantes. La web institucional no aloja sus herramientas ni su cuenta: el ingreso, la disponibilidad, los datos y sus condiciones dependen del servicio externo.

## Tipografía

DM Sans y Newsreader se sirven desde `public/fonts`, sin depender de un CDN durante la navegación. Son familias de Google Fonts bajo licencia SIL Open Font License; sus textos se incluyen junto a los archivos de tipografía.

## Revisión visual y accesibilidad

Se revisaron la navegación, la legibilidad y el comportamiento de las pestañas en desktop y celular. El apartado de formación reemplaza los esquemas decorativos por información de cada etapa; los contenidos y materias son orientativos y necesitan aprobación institucional. Referencias de criterio visual: [OpenDesign: Odins Crow](https://www.opendesign.cc/en/sites/odins-crow) y [OpenDesign: Godly](https://opendesign.cc/en/sites/godly), adaptadas a los colores de la escuela.

**Antes de publicación oficial:** además de lo indicado arriba, se necesita una revisión institucional del plan de estudios y textos, confirmación de canales de contacto y horarios, autorización de las fotos (especialmente fotos de estudiantes), y revisión legal de la política de privacidad. La mesa de entradas es un prototipo sin panel ni notificaciones y no debe activarse para datos personales hasta completar una revisión de seguridad y un flujo de atención a cargo de la escuela.

## Abrir en Windows con doble clic

Extraé todo el ZIP, instalá Node.js LTS 22 y ejecutá `INICIAR_WEB.bat`. La primera vez instala dependencias con `npm ci`, compila la versión de producción, inicia el servidor en `127.0.0.1:32166` y abre el navegador cuando responde. Para detenerlo, cerrá la ventana del servidor. Ver `LEEME-WINDOWS.txt` si necesitás ayuda. Esto solo inicia una vista local; no publica el sitio en Internet.

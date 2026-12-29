# INYECTANDO SALUD

Sitio corporativo y prototipo navegable de una plataforma empresarial de bienestar para HSEQ, Recursos Humanos, colaboradores y el equipo de INYECTANDO SALUD.

La portada sigue la composición de la referencia visual: escena holográfica a ancho completo, titular con relleno fotográfico y accesos superpuestos para empresas. Los recursos de la portada están organizados en `public/images/hero/`.

La navegación organiza el contenido en Inicio, Soluciones HSEQ, Soluciones RRHH, Servicios, Empresas, Portal privado, Conocimiento y Contacto. Las secciones reúnen el portafolio, la experiencia de jornada, los modelos de operación, indicadores, cumplimiento y la ruta de implementación.

## Requisitos

- Node.js 18 o superior

## Estructura del proyecto

- `src/`: aplicación React y componentes. Las fotos de las tarjetas están en `src/assets/images/audiences/`.
- `public/css/`: estilos del sitio.
- `public/images/brand/`: logotipo, wordmark y holograma de marca.
- `public/images/hero/`: recursos de portada.
- `public/images/products/`: imágenes de productos.
- `.github/workflows/`: compilación y publicación automática en GitHub Pages.

## Ejecutar localmente

```bash
npm install
npm run dev
```

Abre la URL que muestra Vite (normalmente [http://localhost:5173](http://localhost:5173)). El proyecto está construido con React y Vite.

Para compilar y servir la versión de producción:

```bash
npm start
```

`npm start` genera el directorio `dist` y lo sirve en [http://localhost:3000](http://localhost:3000). También puedes ejecutar `npm run build` para compilar sin iniciar el servidor.

## Publicación en GitHub Pages

El sitio se publica en [https://jecortes23-dev.github.io/Inyectando_salud/](https://jecortes23-dev.github.io/Inyectando_salud/) mediante GitHub Actions. Cada actualización en `main` compila el proyecto y publica `dist`; también se puede iniciar el flujo manualmente desde la pestaña Actions.

La política de cookies se publica en `/cookies.html` y está enlazada desde el pie de página. `robots.txt` permite el rastreo a todos los agentes y publica la ubicación del sitemap.

Los cuatro portales contienen datos ilustrativos y acciones de demostración. No hay cuentas, persistencia ni reservas reales. El formulario de contacto abre la aplicación de correo de la persona con un mensaje preparado para `johncorts@hotmail.com`; la persona debe revisarlo y enviarlo, y el sitio no almacena esos datos. La sección de productos muestra siete artículos a $77.000 cada uno. El carrito aplica $277.000 al agregar una unidad de cada producto facial y $197.000 por tres unidades capilares combinadas.

## Pedidos contraentrega

El carrito incluye datos de entrega y registra pedidos con pago contraentrega. Al iniciar el servidor por primera vez, si existe el archivo previo `data/pedidos.csv`, sus pedidos se migran al nuevo formato del panel.

El panel privado está disponible en `/admin`. Allí se consultan los datos de despacho y se filtran pedidos por cliente, teléfono, ciudad y estado; cada pedido se puede mover entre Pendiente, En proceso y Realizado. Los pedidos se almacenan en `data/pedidos.json`, fuera de los archivos públicos del sitio. El administrador debe configurar `ADMIN_PASSWORD` en el servidor:

```powershell
$env:ADMIN_PASSWORD = "usa-una-clave-larga-y-unica"
npm start
```

El panel crea una sesión protegida por cookie y no expone archivos de pedidos al comprador. Los pedidos se registran únicamente cuando el navegador puede conectarse a este servidor; no se guardan en el almacenamiento local ni se descargan CSV al cliente.

El acceso administrativo bloquea nuevos intentos desde la misma IP tras cinco contraseñas incorrectas durante 15 minutos y responde con `429` y `Retry-After`. Este límite es en memoria; en producción detrás de un proxy o con varias instancias, añade también limitación de intentos en el proxy o proveedor de alojamiento.

GitHub Pages solo publica archivos estáticos y no ejecuta `server.js`. Para aceptar pedidos y usar el panel en producción, se debe alojar la aplicación con Node.js en un servicio con HTTPS y almacenamiento persistente, configurando `ADMIN_PASSWORD` como secreto del servicio. El modo `npm run dev` sirve la interfaz de desarrollo, no la API de pedidos.

## Alcance responsable

Los servicios de bienestar son complementarios y no sustituyen evaluaciones médicas ocupacionales ni otras actividades reguladas del SG-SST. Antes de ofrecer servicios reales, se deben verificar las habilitaciones y competencias profesionales, los soportes laborales y las obligaciones aplicables de protección de datos.

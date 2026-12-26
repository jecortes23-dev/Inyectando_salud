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

Los cuatro portales contienen datos ilustrativos y acciones de demostración. No hay cuentas, persistencia ni reservas reales. El formulario de contacto abre la aplicación de correo de la persona con un mensaje preparado para `johncorts@hotmail.com`; la persona debe revisarlo y enviarlo, y el sitio no almacena esos datos. La sección de productos muestra siete artículos a $77.000 cada uno. El carrito aplica $277.000 al agregar una unidad de cada producto facial y $197.000 por tres unidades capilares combinadas; no se procesan pedidos ni pagos.

## Alcance responsable

Los servicios de bienestar son complementarios y no sustituyen evaluaciones médicas ocupacionales ni otras actividades reguladas del SG-SST. Antes de ofrecer servicios reales, se deben verificar las habilitaciones y competencias profesionales, los soportes laborales y las obligaciones aplicables de protección de datos.

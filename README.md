# INYECTANDO SALUD

Sitio corporativo y prototipo navegable de una plataforma empresarial de bienestar para HSEQ, Recursos Humanos, colaboradores y el equipo de INYECTANDO SALUD.

La portada sigue la composición de la referencia visual: escena holográfica a ancho completo, titular con relleno fotográfico y accesos superpuestos para empresas. La escena y el titular se sirven como recursos locales en `public/hero-reference-scene.jpg` y `public/hero-title-texture.png`.

La navegación organiza el contenido en Inicio, Soluciones HSEQ, Soluciones RRHH, Servicios, Empresas, Portal privado, Conocimiento y Contacto. Las secciones reúnen el portafolio, la experiencia de jornada, los modelos de operación, indicadores, cumplimiento y la ruta de implementación.

## Requisitos

- Node.js 18 o superior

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

Los cuatro portales contienen datos ilustrativos y acciones de demostración. No hay cuentas, persistencia, reservas reales ni captura de datos personales en esta versión. La sección de productos muestra siete artículos a $77.000 cada uno. El carrito aplica $277.000 al agregar una unidad de cada producto facial y $197.000 por tres unidades capilares combinadas; no se procesan pedidos ni pagos.

## Alcance responsable

Los servicios de bienestar son complementarios y no sustituyen evaluaciones médicas ocupacionales ni otras actividades reguladas del SG-SST. Antes de ofrecer servicios reales, se deben verificar las habilitaciones y competencias profesionales, los soportes laborales y las obligaciones aplicables de protección de datos.

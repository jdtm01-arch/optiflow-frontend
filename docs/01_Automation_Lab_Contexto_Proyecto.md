# Automation Lab - Contexto del Proyecto

## 1. Objetivo del proyecto

Automation Lab es un portafolio profesional de automatización
empresarial creado como CV público y demostración técnica.

El objetivo principal es mostrar a empresas que muchas tareas
repetitivas del día a día pueden optimizarse mediante tecnología.

El proyecto debe poder crecer durante años agregando nuevas ideas,
demos, casos de uso, artículos y servicios.

## 2. Objetivo profesional

El proyecto busca funcionar como una presentación profesional para
conseguir oportunidades laborales y demostrar:

-   Experiencia entendiendo problemas operativos reales.
-   Capacidad para analizar procesos.
-   Aprendizaje autodidacta en desarrollo y automatización.
-   Enfoque en mejora continua mediante tecnología.

Mensaje principal:

"Yo ayudo a empresas a ordenar procesos, reducir tareas manuales y hacer
uso eficiente del tiempo mediante automatización tecnológica."

## 3. Público objetivo

Usuarios principales:

-   Dueños de pequeñas empresas.
-   Empresas medianas.
-   Personas interesadas en automatización.

Comunicación:

-   Técnica suficiente para demostrar capacidad.
-   Empresarial suficiente para conectar con responsables de negocio.

## 4. Concepto general

Aplicación web tipo One Page con posibilidad de crecimiento.

Debe incluir:

-   Presentación personal.
-   Problemas empresariales.
-   Mi enfoque.
-   Automatizaciones.
-   Servicios.
-   Casos de uso.
-   Contacto.
-   Demos interactivas.
-   Panel CMS privado.

## 5. Arquitectura tecnológica

Frontend:

-   React separado.
-   Vite.
-   TypeScript.
-   Tailwind CSS.
-   React Router DOM.
-   Axios.

Backend:

-   Laravel API.
-   PostgreSQL.
-   Railway plan de 5 USD mensuales.

Hosting:

-   Frontend en Vercel.
-   Backend y base de datos en Railway.

Archivos:

-   Inicialmente Railway.
-   Evaluar Cloudflare R2 a futuro.

Arquitectura desacoplada preparada para crecimiento.

## 6. Filosofía de costos

Decisiones:

-   Railway será un gasto fijo mínimo para mantener disponibilidad.
-   Sin dominio propio inicialmente.
-   Evitar servicios externos con costos innecesarios.
-   WhatsApp será manual desde administración cuando sea necesario.
-   Sin CI/CD adicional porque Railway y Vercel realizan deploy
    automático.

## 7. Diseño

Principios:

-   Mobile first.
-   Full responsive.
-   Prioridad al uso desde teléfonos.
-   Diseño tech profesional.
-   Limpio.
-   Empresarial.

## 8. Estructura de la landing

Orden actual:

1.  Hero.
2.  Problemas empresariales.
3.  Mi enfoque.
4.  Automatizaciones.
5.  Servicios.
6.  Casos de uso.
7.  Sobre mí.
8.  Contacto.
9.  Footer.

Mi enfoque no aparece en el Navbar para evitar sobrecargar la
navegación.

## 9. Automatizaciones consideradas

-   WhatsApp empresarial.
-   Bots de atención.
-   Seguimiento de clientes.
-   Automatización con Excel y Google Sheets.
-   Reportes automáticos.
-   Dashboards empresariales.
-   Inventarios.
-   CRM.
-   Gestión de tareas internas.
-   Procesos de aprobación.
-   Inteligencia artificial aplicada.
-   Automatización de documentos.

## 10. Demos

Tipos:

-   Algunas reales.
-   Algunas simuladas.

Decisiones:

-   El visitante podrá ejecutar simulaciones temporales.
-   Usar datos ficticios precargados cuando sea necesario.
-   Mostrar avisos indicando que los datos son demostrativos.

Objetivo:

Generar confianza y evitar exposición de información empresarial.

## 11. Demos prioritarias

1.  Seguimiento de clientes.

Bots para seguimiento y alertas a supervisores cuando un cliente
requiere atención.

2.  Gestión de tareas internas.

Control de tareas pendientes, responsables y estados.

3.  Gestión de pagos a proveedores.

Control de pagos realizados, pendientes y anticipos.

También consideradas:

-   Inventario con alertas.
-   Reportes automáticos de producción.

## 12. Primera demo seleccionada

Reporte automático a gerencia y socios.

Ejemplo:

Una empresa de producción registra cantidades producidas diariamente y
la información llega automáticamente a responsables.

## 13. CMS privado

Debe permitir administrar:

-   Automatizaciones.
-   Demos.
-   Casos.
-   Artículos.
-   Servicios.
-   Visibilidad pública o privada.

Inicialmente visible solamente para administración propia.

## 14. Datos y seguridad

Decisiones:

-   PostgreSQL.
-   UUID.
-   Soft delete.
-   Preparación para crecimiento.

No almacenar información real de empresas en demos públicas.

## 15. Contacto

Formulario:

-   Nombre.
-   Correo.
-   Empresa.
-   Tipo de automatización necesaria.
-   Descripción del problema.

Procesamiento:

-   Guardar información en base de datos.
-   Notificación WhatsApp manual desde panel para evitar costos.

## 16. Estado actual frontend

Completado:

-   Proyecto React + Vite + TypeScript.
-   ESLint.
-   React Router DOM.
-   Axios.
-   Tailwind.

Componentes trabajados:

-   Navbar.
-   Footer.
-   Layout.
-   Hero.
-   ProblemSection.
-   ApproachSection.
-   AutomationsSection.
-   ServicesSection.
-   CasesSection.
-   AboutSection.
-   ContactSection.

## 17. Navbar actual

Características:

-   Global dentro del Layout.
-   Fixed.
-   Responsive.
-   Menú móvil.
-   Iconos Menu/X.
-   Fondo transparente inicial.
-   Fondo translúcido con blur al hacer scroll.
-   Logo y enlaces azul oscuro.

## 18. Decisiones visuales

Footer:

-   Diferente al Contacto.
-   Contacto: fondo oscuro.
-   Footer: slate-900 para separación visual.

SectionTitle:

-   Soporta tema claro y oscuro.

Navbar:

-   Mantener contraste con azul oscuro porque el Hero actual es claro.

## 19. Próximos pasos

Antes del backend:

1.  Revisión completa responsive.
2.  Ajustes visuales.
3.  Revisar textos.
4.  Mejorar Hero.
5.  Agregar imágenes o animaciones si aportan valor.
6.  Preparar demos.

Después:

-   Crear Laravel API.
-   Diseñar base de datos.
-   Crear autenticación admin.
-   Crear CMS.
-   Conectar React con Laravel mediante Axios.

## 20. Indicaciones para futuros agentes

Mantener:

-   Arquitectura desacoplada.
-   Mobile first.
-   Costos bajos.
-   Código mantenible.
-   Preparación para crecimiento.
-   Orientación profesional hacia empresas y reclutadores.

Este documento funciona como contexto principal del proyecto.

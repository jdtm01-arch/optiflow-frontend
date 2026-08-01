# Configuración de EmailJS

## Pasos para configurar el envío de correos:

### 1. Crear cuenta en EmailJS
- Ve a [emailjs.com](https://www.emailjs.com)
- Regístrate con tu email
- Confirma tu cuenta

### 2. Obtener tu Public Key
- En el Dashboard, ve a **Account** → **General**
- Copia tu **Public Key**

### 3. Conectar un servicio de correo
- En el Dashboard, ve a **Email Services**
- Haz clic en **Add Service**
- Elige tu proveedor (Gmail, Outlook, etc.)
- Sigue los pasos de autenticación
- Copia el **Service ID** que aparece

### 4. Crear un Template
- Ve a **Email Templates**
- Haz clic en **Create New Template**
- Configura tu plantilla con estos campos:
  ```
  {{name}} - Nombre del usuario
  {{email}} - Correo del usuario
  {{company}} - Empresa
  {{automation_type}} - Tipo de automatización
  {{message}} - Mensaje/descripción
  ```
- Guarda el template
- Copia el **Template ID**

### 5. Configurar variables de entorno
- Copia el archivo `.env.example` a `.env.local`
- Reemplaza los valores con los datos de EmailJS:
  ```
  VITE_EMAILJS_PUBLIC_KEY=tu_public_key
  VITE_EMAILJS_SERVICE_ID=tu_service_id
  VITE_EMAILJS_TEMPLATE_ID=tu_template_id
  ```

### 6. Probar
- Ejecuta `npm run dev`
- Ve a la sección de contacto
- Prueba el formulario

## Límites gratuitos
- 200 correos/mes en la versión gratuita
- Suficiente para landing pages pequeñas
- Upgrade disponible si necesitas más

## Notas
- Las variables de entorno deben comenzar con `VITE_` para ser accesibles desde Vite
- En Vercel, agrega las variables de entorno en Project Settings → Environment Variables

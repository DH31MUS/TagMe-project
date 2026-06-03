# 🚀 TAGme - Digital Identity & Access Control

TAGme es una plataforma moderna construida para gestionar tarjetas de presentación digitales corporativas y control de accesos. Integra perfiles públicos detallados con una terminal de validación (ideal para iPads o tótems) que permite autenticar a los empleados mediante PIN o escaneo de códigos QR / NFC.

## 🌟 Características Principales

- **Tarjetas Digitales Públicas:** Perfiles corporativos elegantes con foto, bio, botones de contacto y descarga de vCard.
- **Terminal de Validación Segura:** Interfaz dedicada (`/validar/[slug]`) para verificar la identidad del personal mediante un PIN de 4 dígitos.
- **Panel de Administración:** Sistema CRUD completo y protegido para gestionar empleados, crear tarjetas, asignar PINs y subir fotos de perfil localmente.
- **Modo Oscuro Dinámico:** Interfaz adaptativa con paleta premium (*Antigravity & Terracotta*) e intercambio inteligente de logotipos.
- **Almacenamiento Local de Avatares:** Carga de imágenes optimizada con validación de tamaño (<2MB) directamente en el sistema de archivos del servidor.

## 🛠️ Tecnologías Utilizadas

- **Framework:** [Astro](https://astro.build/) (Renderizado ultra rápido e híbrido SSR).
- **Estilos:** [Tailwind CSS v4](https://tailwindcss.com/) (Diseño responsivo y dark mode nativo).
- **Base de Datos:** PostgreSQL.
- **ORM:** [Drizzle ORM](https://orm.drizzle.team/) (Consultas tipo-seguras y migraciones automáticas).
- **Autenticación:** JSON Web Tokens (jose) y bcryptjs.

## ⚙️ Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:
- **Node.js** (v22 o superior recomendado)
- **PostgreSQL** (Servidor local o remoto en la nube, ej. Neon, Supabase)

## 🚀 Instalación y Configuración

**1. Clonar el repositorio:**
```sh
git clone https://github.com/tu-usuario/tagme-project.git
cd tagme-project
```

**2. Instalar dependencias:**
```sh
npm install
```

**3. Configurar variables de entorno:**
Duplica el archivo `.env.example`, renómbralo a `.env` y configura tus credenciales de base de datos y tu clave secreta para JWT:
```env
DATABASE_URL="postgres://usuario:contraseña@localhost:5432/tagme"
JWT_SECRET="tu-clave-secreta-ultra-segura-aqui"
```

**4. Empujar la estructura a la base de datos:**
```sh
npm run db:push
```

**5. Poblar la base de datos (Seed):**
Este comando generará automáticamente un Administrador Principal y un Perfil de Empleado de demostración (Armando).
```sh
npm run db:seed
```
*Credenciales de prueba:*
- Admin: `admin@tagme.com` / `admin123`
- Perfil demo: `http://localhost:4321/tarjeta/armando` (PIN: `1234`)

**6. Iniciar el servidor de desarrollo:**
```sh
npm run dev
```
La aplicación estará disponible en `http://localhost:4321`.

## 🧞 Comandos Disponibles

| Comando             | Descripción                                                          |
| :------------------ | :------------------------------------------------------------------- |
| `npm run dev`       | Inicia el servidor de desarrollo local en `localhost:4321`           |
| `npm run build`     | Construye el proyecto optimizado para producción en `./dist/`        |
| `npm run preview`   | Previsualiza la versión construida (`build`) de manera local         |
| `npm run db:push`   | Sincroniza tu esquema de Drizzle con tu base de datos PostgreSQL     |
| `npm run db:studio` | Abre el panel gráfico de Drizzle para visualizar/editar tus tablas   |
| `npm run db:seed`   | Llena la base de datos con los datos iniciales y perfiles de ejemplo |

## 📦 Despliegue en Producción (SSR)

Este proyecto está configurado con el adaptador de **Node.js** para renderizado del lado del servidor (SSR), necesario para el funcionamiento de la base de datos y autenticación.
Al hacer `npm run build`, se generará un servidor Node listo para correr con `node ./dist/server/entry.mjs`. Recuerda crear el directorio `public/uploads` en tu servidor de producción y otorgarle permisos de escritura para que la subida de avatares funcione correctamente.

---
*Desarrollado con ❤️ para transformar la identidad corporativa.*

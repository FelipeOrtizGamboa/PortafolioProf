# 💼 Portafolio Profesional · Felipe Ortiz Gamboa

Portafolio personal responsive de **Felipe Ortiz Gamboa**, desarrollador Full Stack de Bogotá, Colombia. Está construido con **HTML, CSS y JavaScript** puros (sin frameworks) como un sitio **multipágina**: cada sección (perfil, habilidades, formación, servicios, proyectos y contacto) tiene su propia página.

## ✨ Características

- Diseño **responsive** para móvil, tablet y escritorio.
- **Tema claro y oscuro** con botón de cambio; la preferencia se guarda en `localStorage`.
- **Menú de navegación** con versión móvil desplegable y enlace activo según la página actual.
- **Animaciones al cargar y hacer scroll** con ScrollReveal.
- **Carrusel de proyectos** con Swiper (navegación con flechas y paginación).
- **Formulario de contacto** que envía correos con EmailJS, con validación de campos y mensaje de confirmación.
- Botón de contacto directo por **WhatsApp** con mensaje predefinido.
- Enlaces a **LinkedIn**, **GitHub** y descarga de la **hoja de vida** en PDF.
- Botón **"volver arriba"** y cambio de fondo del encabezado al hacer scroll.

## 🧭 Páginas

| Página | Archivo | Contenido |
| --- | --- | --- |
| **Inicio** | `index.html` | Presentación, foto de perfil, enlaces a LinkedIn, GitHub y hoja de vida, años de experiencia y proyectos completados |
| **Skills** | `skills.html` | Front-End (HTML, CSS, JavaScript, GitHub) y Backend & Terminal (SQL, Node.js, Bash) |
| **Títulos** | `titulos.html` | Educación (SENA, Generation Colombia, CIES) y experiencia laboral |
| **Servicios** | `servicios.html` | Desarrollo de páginas web |
| **Proyectos** | `proyectos.html` | Ratón de Biblioteca (ecommerce de librería virtual) y TaskPlanning, en un carrusel |
| **Contacto** | `contacto.html` | Correo, WhatsApp y formulario de proyecto |

Todas las páginas comparten el mismo menú, pie de página, `css/styles.css` y `js/app.js`. Swiper solo se carga en `proyectos.html` y EmailJS solo en `contacto.html`.

## 🛠️ Tecnologías

- **HTML5** y **CSS3** (variables CSS, Grid, Flexbox y *media queries*)
- **JavaScript (ES6)**
- [Swiper](https://swiperjs.com/) · carrusel de proyectos
- [ScrollReveal](https://scrollrevealjs.org/) · animaciones al hacer scroll
- [EmailJS](https://www.emailjs.com/) · envío de correos desde el formulario
- [Remix Icon](https://remixicon.com/) · iconos

## 📁 Estructura del proyecto

```
Portafolio/
├── index.html          # Inicio
├── skills.html
├── titulos.html
├── servicios.html
├── proyectos.html
├── contacto.html
├── README.md
├── css/
│   ├── styles.css
│   └── swiper-bundle.min.css
├── js/
│   ├── app.js
│   ├── scrollreveal.min.js
│   └── swiper-bundle.min.js
├── img/              # foto de perfil, capturas de proyectos e iconos de skills
└── documents/
    └── HV_FelipeOrtizGamboa_Desarrollo_Software.pdf
```

## 🌐 Deploy

El portafolio está publicado con GitHub Pages:

👉 **[Portafolio Felipe — Fullstack Developer](https://felipeortizgamboa.github.io/PortafolioProf/index.html)**

https://felipeortizgamboa.github.io/PortafolioProf/index.html

## 🚀 Cómo ejecutarlo

1. Clona o descarga el repositorio:
   ```bash
   git clone https://github.com/FelipeOrtizGamboa/Portfolio.git
   ```
2. Abre la carpeta del proyecto.
3. Abre `index.html` en tu navegador (o usa la extensión *Live Server* de VS Code).

No requiere instalación de dependencias: las librerías de Swiper y ScrollReveal están incluidas en `css/` y `js/`, y Remix Icon y EmailJS se cargan desde CDN, por lo que se necesita conexión a internet.

## ⚙️ Configuración del formulario de contacto

El formulario usa EmailJS. En `js/app.js` se configura con tu *Service ID*, *Template ID* y *Public Key*:

```js
emailjs.sendForm('SERVICE_ID', 'TEMPLATE_ID', '#contact-form', 'PUBLIC_KEY')
```

Si quieres usar tu propia cuenta, crea un servicio y una plantilla en [emailjs.com](https://www.emailjs.com/) y reemplaza esos valores. La plantilla debe usar los campos `user_name`, `user_email` y `user_project`.

## 🎨 Personalización

- **Colores y tipografía:** variables CSS al inicio de `css/styles.css` (modo claro y modo oscuro `.dark-theme`).
- **Proyectos:** agrega un nuevo bloque `swiper-slide` dentro de la sección `#projects` en `proyectos.html` con su imagen en `img/`.
- **Skills y títulos:** edita directamente `skills.html` (`#skills`) y `titulos.html` (`#qualification`).

## 🔗 Proyectos destacados

- **Ratón de Biblioteca** · Ecommerce de librería virtual: [ver demo](https://andresflorezdev.github.io/COUDEX_FRONT_GROUP_6/)
- **TaskPlanning** · Aplicación web: [ver demo](https://felipeortizgamboa.github.io/TaskPlanning/)

## 📬 Contacto

- 📍 Bogotá, Colombia
- 📧 pipegambortiz@gmail.com
- 💼 [LinkedIn](https://www.linkedin.com/in/felipe-ortiz-gamboa-desarrollador-fullstack/)
- 🐙 [GitHub](https://github.com/FelipeOrtizGamboa)

---

Hecho con ❤️ por **Felipe Ortiz Gamboa**.

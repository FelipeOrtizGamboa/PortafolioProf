# 💼 Portafolio Profesional · Felipe Ortiz Gamboa

Portafolio personal responsive de **Felipe Ortiz Gamboa**, desarrollador Full Stack de Bogotá, Colombia. Está construido con **HTML, CSS y JavaScript** puros (sin frameworks) y presenta su perfil, habilidades, formación, experiencia, servicios, proyectos y un formulario de contacto.

## ✨ Características

- Diseño **responsive** para móvil, tablet y escritorio.
- **Tema claro y oscuro** con botón de cambio; la preferencia se guarda en `localStorage`.
- **Menú de navegación** con versión móvil desplegable y enlace activo según la sección visible.
- **Animaciones al hacer scroll** con ScrollReveal.
- **Carrusel de proyectos** con Swiper (navegación con flechas y paginación).
- **Formulario de contacto** que envía correos con EmailJS, con validación de campos y mensaje de confirmación.
- Botón de contacto directo por **WhatsApp** con mensaje predefinido.
- Enlaces a **LinkedIn**, **GitHub** y descarga de la **hoja de vida** en PDF.
- Botón **"volver arriba"** y cambio de fondo del encabezado al hacer scroll.

## 🧭 Secciones

| Sección | Contenido |
| --- | --- |
| **Inicio** | Presentación, foto de perfil, biografía, datos de contacto, años de experiencia y proyectos completados |
| **Skills** | Front-End (HTML, CSS, JavaScript, GitHub) y Backend & Terminal (SQL, Node.js, Bash) |
| **Títulos** | Educación (SENA, Generation Colombia, CIES) y experiencia laboral |
| **Servicios** | Desarrollo de páginas web |
| **Proyectos** | Ratón de Biblioteca (ecommerce de librería virtual) y TaskPlanning |
| **Contacto** | Correo, WhatsApp y formulario de proyecto |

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
├── index.html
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
- **Proyectos:** agrega un nuevo bloque `swiper-slide` dentro de la sección `#projects` en `index.html` con su imagen en `img/`.
- **Skills y títulos:** edita directamente las secciones `#skills` y `#qualification` en `index.html`.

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

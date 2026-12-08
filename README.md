# Sitio web Maulogic

Sitio estático (HTML, CSS y JavaScript, sin base de datos ni formularios). Así casi no hay superficie de ataque: no hay contraseñas, datos ni código de servidor que se puedan robar o vulnerar.

## 1. Antes de publicar: datos que debes completar

| Qué | Dónde | Cómo |
|---|---|---|
| Número de WhatsApp | Listo: +56 9 6148 6296 | Para cambiarlo, buscar y reemplazar `56961486296` en todos los archivos (código de país, sin + ni espacios) |
| Correo de contacto | Todos los archivos | Buscar y reemplazar `contacto@maulogic.cl` si usarás otro |
| Dominio | Todos los archivos | Buscar y reemplazar `maulogic.cl` si el dominio es otro |
| Razón social, RUT, dirección, ciudad, proveedores | `privacidad.html` y `terminos.html` | Buscar `[COMPLETAR` y rellenar cada uno |

Recomendación: que un abogado revise las páginas legales antes de publicarlas.

## 2. Estructura

```
index.html            Página principal
privacidad.html       Política de privacidad (Ley 19.628 / Ley 21.719)
terminos.html         Términos y condiciones
404.html              Página de error
css/styles.css        Estilos
js/main.js            Interacciones (menú, pestañas, chat animado)
fonts/                Tipografías alojadas en el propio sitio
img/                  Logo (SVG), ícono y la imagen que se ve al compartir en redes
img/marca/            Logo en alta resolución (PNG 2048 px, fondo oscuro y transparente) y símbolo en SVG
robots.txt, sitemap.xml, site.webmanifest
.well-known/security.txt   Contacto para reportar fallas de seguridad
.htaccess             Configuración de seguridad para hosting Apache (cPanel, Hostinger)
_headers              Lo mismo para Netlify o Cloudflare Pages
vercel.json           Lo mismo para Vercel
```

Sube **todas** las carpetas y archivos, incluidos los que empiezan con punto (`.htaccess`, `.well-known`). En algunos gestores de archivos hay que activar "mostrar archivos ocultos".

## 3. Seguridad incluida

- **Política de seguridad de contenido (CSP):** el navegador solo ejecuta código y carga recursos del propio dominio. Bloquea la inyección de scripts (XSS).
- **Sin dependencias externas:** las fuentes están en el propio sitio; no se carga nada de Google ni de otros terceros.
- **HTTPS obligatorio** (HSTS y redirección automática).
- **Antiembebido:** nadie puede meter el sitio dentro de otra página para engañar a usuarios (clickjacking).
- **Sin cookies ni rastreadores.**
- Enlaces externos con `noopener noreferrer`.
- Listado de carpetas desactivado y archivos ocultos bloqueados.

## 4. Al publicar

1. Activa el certificado SSL gratuito (Let's Encrypt) en tu hosting. Sin él, el HTTPS forzado no funcionará.
2. Revisa los encabezados en https://securityheaders.com (debería dar nota A o A+).
3. Prueba los botones de WhatsApp desde el celular.
4. Activa la verificación en dos pasos en la cuenta del hosting y del dominio.

## 5. Si después agregas analítica o un formulario

La política de seguridad bloqueará cualquier servicio externo nuevo (Google Analytics, Meta Pixel, formularios externos). Habrá que agregar su dominio a la CSP en los 3 archivos de configuración y en la etiqueta `Content-Security-Policy` de cada página HTML, y actualizar la política de privacidad (que hoy dice que no hay cookies).

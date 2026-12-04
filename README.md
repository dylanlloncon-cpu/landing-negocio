# Landing para negocio de barrio · Amasandería Doña Rosa

> Página web para una amasandería de Maipú: muestra en vivo a qué hora sale el pan, los precios del mesón, el horario y recibe pedidos por WhatsApp.

**🔗 Demo:** https://01-landing-negocio.vercel.app

![Captura del proyecto](docs/captura.png)

## 💼 El problema que resuelve
Una amasandería vive de la gente del barrio, pero casi ninguna tiene web: los clientes no saben si está abierta, a qué hora sale el pan caliente ni cómo hacer un encargo. Esta landing responde esas tres preguntas en segundos y lleva al cliente directo a WhatsApp, el canal que el negocio ya usa.

## ✨ Funcionalidades
- **Pizarra de hornadas en vivo:** calcula cuánto falta para la próxima hornada según la hora de Chile, aunque el visitante esté en otra zona horaria.
- **Estado "abierto / cerrado ahora"** y horario semanal con el día de hoy destacado.
- **Lista de precios** en pesos chilenos con formato local.
- **Pedidos y encargos por WhatsApp** con el mensaje ya escrito.
- **Mapa de Google** embebido, sin necesitar clave de API.
- **SEO local:** metadatos, Open Graph y datos estructurados `Bakery` de schema.org para aparecer mejor en Google.
- **Accesible y responsive:** enlace para saltar al contenido, foco visible, respeta "reducir movimiento" y tiene un botón flotante de WhatsApp en celulares que solo aparece al bajar.
- **Reutilizable:** todo el contenido del negocio está en [`src/negocio.js`](src/negocio.js). Para otro cliente se edita solo ese archivo.

## 🛠️ Tecnologías
- HTML + JavaScript (sin framework, carga ultra rápida: ~10 kB comprimido)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Vite](https://vite.dev)
- Desplegado en [Vercel](https://vercel.com)

## 🚀 Cómo correrlo localmente
```bash
git clone https://github.com/dylanlloncon-cpu/landing-negocio.git
cd landing-negocio
npm install
npm run dev        # http://localhost:5173
npm run build      # genera dist/ para publicar
```

## 📂 Estructura
```
.
├── index.html        # estructura y SEO
├── src/
│   ├── negocio.js    # ← datos del negocio (lo único que cambia por cliente)
│   ├── main.js       # hornadas, horario, WhatsApp, datos estructurados
│   └── style.css     # tema (colores pizarra/tiza/kraft) y componentes
└── docs/captura.png
```

## 🗺️ Próximas mejoras
- Fotos reales de los productos.
- Aviso de "se acabó" por producto, editable por el dueño.
- Versión multi-cliente dentro del "Kit Pyme".

---
**Negocio ficticio**, creado como proyecto de portafolio.
Hecho por **Dylan Llon** · [GitHub](https://github.com/dylanlloncon-cpu) · ¿Quieres algo así para tu negocio? Contáctame.

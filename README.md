# CurrencyPro — Conversor de Divisas en Tiempo Real

Aplicación web responsiva para la conversión instantánea de divisas internacionales mediante tasas de cambio actualizadas en tiempo real. 

Desarrollado con **JavaScript moderno (ES6+)** bajo una arquitectura modular y orientada a la **optimización de rendimiento**, **accesibilidad web** y **consumo eficiente de múltiples APIs REST**.

  **[Ver Demo](https://currency-pro-exchange.vercel.app/)**

---

## Funcionalidades Clave

- **Detección automática de moneda local:** Identifica la ubicación del usuario mediante su IP al iniciar la aplicación y preselecciona su divisa local con respaldo (*fallback*) ante fallos de red.
- **Conversión bidireccional instantánea:** Cálculo reactivo y sincronizado al escribir tanto en la moneda de origen ("De") como en la de destino ("A").
- **Buscador accesible con filtrado en tiempo real:** Selectores desplegables con búsqueda dinámica por código ISO o nombre de divisa e integración visual de banderas.
- **Intercambio rápido (Swap):** Inversión inmediata de divisas seleccionadas con recálculo automático.
- **Feedback visual y estados de carga:** Implementación de *spinners* y manejo de estados asíncronos durante las peticiones HTTP para garantizar una buena experiencia de usuario (UX).

---

## Stack Tecnológico e Integraciones

- **Core:** HTML5 Semántico, CSS3 (Flexbox, Responsive Design), JavaScript (ES6+ Modules).
- **Tooling & Control de Versiones:** Vite, pnpm, Git / GitHub.
- **APIs REST Integradas:**
  - **ExchangeRate-API:** Obtención de divisas soportadas y tasas de conversión en vivo.
  - **REST Countries API + FlagCDN:** Asociación de códigos monetarios con banderas nacionales (incluyendo manejo de paginación).
  - **Abstract IP Intelligence API:** Geolocalización por IP para configuración inicial automática.

---

## Arquitectura y Buenas Prácticas Aplicadas

- **Consumo e Integración de APIs REST (`Fetch`):** Peticiones asíncronas con `fetch` y `async/await`, manejo de paginación, validación de respuestas HTTP y control robusto de errores (`try / catch / finally`) con valores por defecto.
- **Gestión de Estado Centralizado:** Implementación de un objeto de estado único (`estadoApp`) como fuente de verdad para sincronizar divisas, montos, tasas y actualizaciones en la interfaz (concepto base aplicable a Redux/Zustand).
- **Optimización de Rendimiento:** Uso de técnicas de **Debounce** (`setTimeout` / `clearTimeout`) en los eventos de entrada (`input`) para reducir ejecuciones innecesarias y optimizar el renderizado.
- **Semántica Web y Accesibilidad (a11y):** Uso estricto de etiquetas semánticas HTML5, atributos `aria-label` para lectores de pantalla y atributos `data-*` para desacoplar la lógica del estilo.
- **Arquitectura Modular y Separación de Responsabilidades:** Código desacoplado en módulos ES6 independientes (patrón de separación entre capa de datos/servicios, lógica de negocio y capa de vista/DOM).
- **Diseño Responsivo (*Mobile-First*):** Adaptación fluida a distintos tamaños de pantalla y navegadores mediante Flexbox y CSS3.
- **Seguridad:** Gestión de credenciales y *API Keys* mediante variables de entorno (`.env` e `import.meta.env`).

---

## Estructura Modular del Proyecto

```text
exchange-rate/
├── index.html                      # Estructura semántica y atributos de accesibilidad (ARIA)
├── package.json                    # Dependencias y scripts de Vite
└── src/
    ├── main.js                     # Punto de entrada, estado global centralizado y orquestación de APIs
    ├── rate.js                     # Servicio de consulta de tasas de cambio (API REST)
    ├── calculate.js                # Lógica pura de negocio para conversión bidireccional
    ├── delayInput.js               # Optimización de rendimiento (Debounce) en inputs numéricos
    ├── configurarEventosModales.js # Gestión de eventos, filtros en tiempo real y acción Swap
    ├── paint.js                    # Renderizado dinámico de divisas y banderas en el DOM
    ├── paintMonto.js               # Sincronización visual de montos calculados
    ├── spinner.js                  # Control de estados de carga asíncronos
    └── style.css                   # Estilos modulares y diseño responsivo (Flexbox)

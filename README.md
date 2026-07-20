# 🚀 Playwright Automation Framework

Framework de automatización desarrollado con **Playwright + TypeScript** para automatizar tareas repetitivas dentro de aplicaciones internas.

Actualmente el proyecto comenzó para **WOS (Warehouse Operating System)** y fue diseñado para extenderse fácilmente hacia otros sistemas como **SCE (Supply Chain Execution)**.

---

# Objetivos

- Automatizar tareas repetitivas realizadas por operadores.
- Reducir tiempos de ejecución.
- Evitar errores manuales.
- Generar evidencia automática (screenshots, videos y logs).
- Facilitar el mantenimiento mediante una arquitectura modular.

---

# Tecnologías

- Playwright
- TypeScript
- Node.js
- npm
- dotenv
- Playwright Test Runner

---

# Estructura del proyecto

```
playwright-automation/
│
├── tests/
│   ├── wos/
│   │      login.spec.ts
│   │      createOrder.spec.ts
│   │
│   └── sce/
│          login.spec.ts
│          processShipment.spec.ts
│
├── pages/
│   ├── common/
│   │      BasePage.ts
│   │
│   ├── wos/
│   │      LoginPage.ts
│   │      DashboardPage.ts
│   │      OrdersPage.ts
│   │
│   └── sce/
│          LoginPage.ts
│          ShipmentPage.ts
│
├── helpers/
│      logger.ts
│      wait.ts
│      screenshot.ts
│      download.ts
│
├── fixtures/
│      users.json
│      orders.json
│
├── utils/
│      constants.ts
│      environment.ts
│
├── reports/
│
├── screenshots/
│
├── videos/
│
├── playwright.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

---

# Instalación

## Clonar el repositorio

```bash
git clone https://github.com/usuario/playwright-automation.git
```

Entrar al proyecto

```bash
cd playwright-automation
```

Instalar dependencias

```bash
npm install
```

Instalar navegadores

```bash
npx playwright install
```

---

# Variables de entorno

Crear un archivo

```
.env
```

Ejemplo

```env
BASE_URL=https://localhost:5001

USER=test.user

PASSWORD=********
```

Nunca subir este archivo al repositorio.

---

# Ejecutar pruebas

Todas las pruebas

```bash
npx playwright test
```

Solo WOS

```bash
npx playwright test tests/wos
```

Solo SCE

```bash
npx playwright test tests/sce
```

Una prueba específica

```bash
npx playwright test tests/sce/login.spec.ts
```

Modo UI

```bash
npx playwright test --ui
```

Modo Debug

```bash
npx playwright test --debug
```

Modo Headed

```bash
npx playwright test --headed
```

---

# Reportes

Luego de ejecutar:

```bash
npx playwright show-report
```

Playwright genera un reporte HTML con:

- Estado de cada prueba
- Tiempo de ejecución
- Screenshots
- Videos
- Trace Viewer

---

# Arquitectura

Se utiliza el patrón **Page Object Model (POM)**.

Cada pantalla de la aplicación se representa mediante una clase.

Ejemplo:

```
LoginPage
DashboardPage
OrdersPage
ShipmentPage
```

Esto permite:

- reutilización
- mantenimiento sencillo
- menor duplicación de código

---

# Flujo de automatización

```
Test

↓

Login

↓

Dashboard

↓

Seleccionar módulo

↓

Realizar acción

↓

Validar resultado

↓

Logout
```

---

# Helpers

El proyecto incluye helpers reutilizables.

Ejemplos:

- Esperas inteligentes
- Captura de pantalla
- Descarga de archivos
- Logging
- Manejo de fechas
- Manejo de errores

---

# Evidencias

Cada ejecución puede generar:

- Screenshot en errores
- Video
- Trace
- HTML Report

Configuración desde:

```
playwright.config.ts
```

---

# Casos de uso

## WOS

- Login
- Crear orden
- Buscar orden
- Aprobar orden
- Validar estado
- Descargar documentación
- Logout

---

## SCE

- Login
- Buscar Shipment
- Crear Shipment
- Actualizar estado
- Confirmar operación
- Descargar comprobantes
- Logout

---

# Convenciones

## Archivos

```
login.spec.ts

create-order.spec.ts

shipment.spec.ts
```

---

## Pages

```
LoginPage.ts

DashboardPage.ts

OrdersPage.ts
```

---

## Métodos

```ts
login()

logout()

createOrder()

searchOrder()

approveOrder()
```

---

# Buenas prácticas

✔ No utilizar Selectores XPath cuando exista otra alternativa.

✔ Preferir:

- getByRole()
- getByLabel()
- getByText()
- getByPlaceholder()
- data-testid

Ejemplo

```ts
page.getByRole("button", {
    name: "Guardar"
});
```

---

# Esperas

Evitar:

```ts
waitForTimeout()
```

Preferir:

```ts
await expect(locator).toBeVisible();

await locator.waitFor();
```

---

# Logs

Cada prueba registra:

- Inicio
- Usuario
- Acción realizada
- Resultado
- Tiempo de ejecución
- Error (si existe)

---

# Escalabilidad

El framework fue diseñado para soportar múltiples aplicaciones.

Ejemplo:

```
tests/

    wos/

    sce/

    crm/

    portal/

    billing/
```

Cada sistema posee:

- Pages
- Fixtures
- Tests

independientes.

---

# Próximas mejoras

- Integración con Azure DevOps
- Ejecución automática mediante Pipeline
- Ejecución nocturna
- Envío de reportes por correo
- Integración con Teams
- Generación de métricas
- Reintentos automáticos
- Ejecución paralela
- Docker
- GitHub Actions

---

# Comandos útiles

Actualizar Playwright

```bash
npm install @playwright/test@latest
```

Actualizar navegadores

```bash
npx playwright install
```

Generar código

```bash
npx playwright codegen
```

Mostrar reporte

```bash
npx playwright show-report
```

Abrir Trace Viewer

```bash
npx playwright show-trace trace.zip
```

---

# Roadmap

- [x] Framework base
- [x] Login WOS
- [x] Automatización inicial WOS
- [ ] Migración de automatizaciones a SCE
- [ ] Librería de componentes reutilizables
- [ ] Integración con CI/CD
- [ ] Dashboard de ejecución
- [ ] Notificaciones automáticas

---

# Licencia

Proyecto interno destinado a automatizar procesos operativos y de testing dentro de la organización.
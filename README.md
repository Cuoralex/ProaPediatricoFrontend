# 🏥 PROA Pediátrico Frontend

Sistema web desarrollado para apoyar el **Programa de Optimización de Antimicrobianos (PROA)** en población pediátrica hospitalaria.

La aplicación permite gestionar usuarios clínicos, realizar rondas PROA, monitorear tratamientos antimicrobianos, registrar intervenciones, visualizar indicadores institucionales y apoyar la toma de decisiones mediante herramientas especializadas para infectología pediátrica.

---

# 📋 Tabla de Contenido

* Descripción General
* Objetivos
* Tecnologías Utilizadas
* Arquitectura del Proyecto
* Estructura de Carpetas
* Funcionalidades
* Flujo de Autenticación
* Dashboard Clínico
* Ronda Clínica
* Indicadores PROA
* Calculadora Pediátrica
* Antibióticos Restringidos
* Testing
* Instalación
* Variables de Entorno
* Scripts Disponibles
* Cobertura de Pruebas
* Equipo de Desarrollo

---

# 🎯 Objetivos del Proyecto

* Optimizar el uso de antimicrobianos.
* Facilitar la vigilancia epidemiológica.
* Mejorar la seguridad del paciente pediátrico.
* Apoyar las decisiones clínicas del equipo PROA.
* Centralizar indicadores institucionales.
* Reducir errores de dosificación.
* Fortalecer el seguimiento farmacoterapéutico.

---

# 🚀 Tecnologías Utilizadas

## Frontend

* React 19
* Vite
* JavaScript ES6+
* React Router DOM
* Axios

## UI / UX

* TailwindCSS
* Radix UI
* Lucide React
* Framer Motion
* Sonner

## Visualización de Datos

* Recharts

## Testing

* Vitest
* React Testing Library
* User Event
* Jest DOM

---

# 🏗 Arquitectura

El proyecto sigue una arquitectura basada en componentes reutilizables y separación de responsabilidades.

```text
Frontend React
        │
        ▼
Servicios API (Axios)
        │
        ▼
Backend Spring Boot
        │
        ▼
SQL Server
```

---

# 📁 Estructura del Proyecto

```text
src/
│
├── components/
│   ├── ui/
│   ├── AppLayout.jsx
│   ├── AppSidebar.jsx
│   ├── ProtectedRoute.jsx
│   ├── StatCard.jsx
│   ├── NavLink.jsx
│
├── context/
│   ├── AuthContext.jsx
│   ├── AuthProvider.jsx
│
├── hooks/
│   ├── useAuth.jsx
│   ├── useToast.js
│
├── pages/
│   ├── Index.jsx
│   ├── Register.jsx
│   ├── Dashboard.jsx
│   ├── ClinicalRound.jsx
│   ├── Indicators.jsx
│   ├── DataUpload.jsx
│   ├── Register.jsx
│   ├── RestrictedAntibiotics.jsx
│   ├── PediatricCalculator.jsx
│
├── services/
│   ├── api.js
│   ├── dataService.js
│
├── test/
│   ├── ClinicalRound.test.jsx
│   ├── Dashboard.test.jsx
│   ├── Indicators.test.jsx
│   ├── Login.test.jsx
│   ├── Register.test.jsx
│
├── App.jsx
├── main.jsx
```

---

# 🔐 Sistema de Autenticación

La autenticación se implementa mediante Context API.

## Funcionalidades

* Inicio de sesión.
* Registro de usuarios.
* Persistencia de sesión.
* Cierre de sesión.
* Rutas protegidas.
* Gestión de roles.

## Roles

### 👨‍⚕️ Infectólogo

* Validación clínica.
* Intervenciones PROA.
* Seguimiento terapéutico.

### 💊 Farmacéutico

* Seguimiento farmacoterapéutico.
* Validación de dosis.
* Optimización antimicrobiana.

### 👨‍💼 Administrador

* Gestión de usuarios.
* Acceso completo al sistema.

---

# 🔑 Flujo de Autenticación

```text
Usuario
   │
   ▼
Login
   │
   ▼
API Backend
   │
   ▼
JWT / Usuario
   │
   ▼
AuthContext
   │
   ▼
Dashboard
```

---

# 📊 Dashboard Clínico

Permite visualizar indicadores estratégicos del programa PROA.

## Métricas

* Pacientes activos.
* Uso adecuado de antimicrobianos.
* Alertas pendientes.
* Antibióticos restringidos.
* Distribución por servicio.
* Tendencias de intervenciones.
* Indicadores institucionales.

## Visualizaciones

* Gráficos de barras.
* Gráficos circulares.
* Indicadores KPI.
* Distribución por servicios clínicos.

---

# 🏥 Ronda Clínica

Permite el seguimiento de pacientes hospitalizados.

## Funcionalidades

* Consulta de pacientes.
* Búsqueda por nombre.
* Filtrado por servicio.
* Visualización de tratamientos.
* Registro de observaciones.

## Intervenciones PROA

* Escalar.
* Desescalar.
* Suspender.
* Reportar RAM.

---

# 📈 Indicadores PROA

Visualización de métricas institucionales obtenidas desde la base de datos.

## Indicadores principales

* Adecuación terapéutica.
* Tratamientos empíricos.
* Tratamientos dirigidos.
* Intervenciones realizadas.
* Distribución por servicio.
* Tendencias mensuales.

---

# 💊 Antibióticos Restringidos

Control y seguimiento de antimicrobianos de uso especial.

## Funcionalidades

* Solicitud de autorización.
* Registro de justificación clínica.
* Seguimiento de aprobaciones.
* Auditoría de uso.

---

# 🧮 Calculadora Pediátrica

Herramienta de apoyo para validación de dosis.

## Características

* Cálculo por peso.
* Validación de dosis.
* Prevención de errores de medicación.
* Apoyo al farmacéutico clínico.

---

# 📥 Carga de Datos

Módulo para carga y procesamiento de información clínica.

## Funciones

* Importación de archivos.
* Validación de registros.
* Eliminación de duplicados.
* Resumen de procesamiento.
* Retroalimentación mediante notificaciones.

---

# 🧪 Testing Automatizado

Se implementó testing utilizando Vitest y React Testing Library.

## Register.test.jsx

Casos cubiertos:

* Renderizado correcto.
* Contraseñas diferentes.
* Longitud mínima.
* Aceptación de términos.
* Selección de servicio.
* Registro exitoso.
* Error de backend.

Resultado:

```text
7/7 pruebas aprobadas
```

---

## Login.test.jsx

Casos cubiertos:

* Renderizado del formulario.
* Escritura de credenciales.
* Login exitoso.
* Credenciales incorrectas.
* Formulario vacío.
* Validación de envío.
* Múltiples intentos de autenticación.

Resultado:

```text
7/7 pruebas aprobadas
```

---

# 📦 Instalación

Clonar repositorio:

```bash
git clone <repositorio>
```

Ingresar al proyecto:

```bash
cd ProaPediatricoFrontend
```

Instalar dependencias:

```bash
npm install
```

---

# ⚙ Variables de Entorno

Crear archivo:

```env
.env
```

Ejemplo:

```env
VITE_API_URL=http://localhost:8080
```

---

# ▶ Ejecución

Modo desarrollo:

```bash
npm run dev
```

Compilación:

```bash
npm run build
```

Vista previa:

```bash
npm run preview
```

---

# 🧪 Scripts de Testing

Ejecutar todos los tests:

```bash
npx vitest run
```

Ejecutar Login:

```bash
npx vitest run src/test/Login.test.jsx
```

Ejecutar Register:

```bash
npx vitest run src/test/Register.test.jsx
```

Cobertura:

```bash
npx vitest run --coverage
```

---

# 📊 Estado Actual

## Funcionalidades Operativas

✅ Autenticación

✅ Registro

✅ Dashboard

✅ Indicadores

✅ Ronda Clínica

✅ Antibióticos Restringidos

✅ Calculadora Pediátrica

✅ Testing Login

✅ Testing Registro

✅ Integración Backend

---

# 👨‍💻 Equipo de Desarrollo

## Judy Cuartas

Frontend Developer

* React
* Dashboard
* Autenticación
* Indicadores
* Integración Backend

## Stibel Baena

Frontend Developer

* React
* Gestión de usuarios
* Rutas protegidas
* Componentes reutilizables

---

# 📄 Licencia

Proyecto académico desarrollado para el Programa PROA Pediátrico.

Uso educativo y demostrativo.

No destinado para uso clínico productivo sin validación institucional, regulatoria y médica correspondiente.

---

# 👨‍⚕️ Autores

Proyecto desarrollado para el sistema PROA Pediátrico.

## 👨‍💻 Equipo de Desarrollo

| 👤 | Nombre | Rol | Descripción |
|----|--------|-----|------------|
| <img src="https://github.com/cuoralex.png" width="80"/> | **Judy Cuartas** | Frontend | React, Auth, rutas protegidas, dashboard y carga de datos clínicos. |

| 👤 | Nombre | Rol | Descripción |
|----|--------|-----|------------|
| <img src="https://github.com/stibel40.png" width="80"/> | **Stibel Baena** | Frontend | React, Auth, rutas protegidas, dashboard y carga de datos clínicos. |

---

## 📸 Mockups de la Aplicación

### 🔐 Login
<img src="public/mockups/Foto1.jpeg" width="500"/>

### 📝 Registro
<img src="public/mockups/Foto7.jpeg" width="500"/>

### 📊 Dashboard
<img src="public/mockups/Foto6.jpeg" width="500"/>

### 📥 Ronda clínica
<img src="public/mockups/Foto5.jpeg" width="500"/>

### 📥 Calculadora dosis
<img src="public/mockups/Foto10.jpeg" width="500"/>

### 📥 Antibióticos restringidos
<img src="public/mockups/Foto9.jpeg" width="500"/>

### 📥 Indicadores
<img src="public/mockups/Foto2.jpeg" width="500"/>

### 📥 Carga de datos
<img src="public/mockups/Foto8.jpeg" width="500"/>
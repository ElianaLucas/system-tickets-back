
```md
# 🎟️ Ticket Support Backend

Sistema backend para la gestión de tickets de soporte clasificados por tipo de evento, con autenticación segura, cache distribuido y procesamiento en segundo plano.  
El sistema permite que usuarios creen tickets y que operadores gestionen interacciones de soporte de manera eficiente y escalable.

---

## 📌 Descripción General

Este proyecto implementa una API REST desarrollada en **Node.js y Express**, integrada con **Firebase Firestore** como base de datos NoSQL, **Firebase Authentication** para la gestión de identidades y **Redis** como sistema de cache y cola de tareas.

El sistema soporta tickets para tres dominios específicos:

- 🎬 Películas y series  
- 🎭 Obras teatrales  
- 💼 Eventos empresariales tecnológicos  

La arquitectura está diseñada para ser **segura, modular, escalable y preparada para producción académica**.

---

## 🧱 Arquitectura del Sistema

La solución sigue una arquitectura de **tres capas**:

```

Cliente (Frontend)
↓
API REST (Express)
↓
Firebase Firestore / Firebase Auth
↓
Redis (Cache y Workers)

```

---

## 🗂️ Estructura del Proyecto

```

ticket-support-backend/
│
├── src/
│   ├── config/
│   │   ├── firebase.js
│   │   ├── redis.js
│   │
│   ├── modules/
│   │   ├── users/
│   │   ├── tickets/
│   │   ├── interactions/
│   │
│   ├── middlewares/
│   │   ├── firebaseAuth.js
│   │   ├── roleGuard.js
│   │   ├── errorHandler.js
│   │
│   ├── workers/
│   │   └── batchWorker.js
│   │
│   ├── routes/
│   │   └── index.js
│   │
├── app.js
├── server.js
├── serviceAccountKey.json
├── .env
├── package.json
└── README.md

````

---

## 📚 Fases del Desarrollo

### ✅ FASE 1 — Análisis del Problema
Se identificó la necesidad de un sistema de soporte que permita la creación y gestión de tickets, diferenciados por tipo de evento y con múltiples actores (usuarios, operadores y administradores).

---

### ✅ FASE 2 — Requerimientos
**Funcionales:**
- Crear tickets de soporte
- Consultar tickets por tipo
- Registrar interacciones
- Actualizar estados de tickets

**No funcionales:**
- Seguridad
- Escalabilidad
- Disponibilidad
- Mantenibilidad

---

### ✅ FASE 3 — Diseño de Arquitectura
Se definió una arquitectura REST desacoplada, con autenticación externa (Firebase Auth) y almacenamiento NoSQL (Firestore).

---

### ✅ FASE 4 — Modelo de Datos

#### Colección `tickets`
```json
{
  "title": "string",
  "description": "string",
  "ticket_type": "string",
  "status": "open | closed",
  "user_id": "firebase_uid",
  "created_at": "timestamp"
}
````

#### Colección `users`

```json
{
  "email": "string",
  "role": "user | operator | admin",
  "created_at": "timestamp"
}
```

#### Colección `interactions`

```json
{
  "ticket_id": "string",
  "message": "string",
  "created_at": "timestamp"
}
```

---

### ✅ FASE 5 — Configuración del Entorno

Se configuró el entorno con:

* Node.js
* Express
* Firebase Admin SDK
* Redis
* dotenv
* nodemon

---

### ✅ FASE 6 — Implementación del Backend

Se desarrollaron endpoints REST para:

* Creación de tickets
* Consulta de tickets por tipo
* Manejo modular por dominio

---

### ✅ FASE 7 — Cache con Redis

Se implementó cache distribuido para consultas frecuentes, reduciendo la carga sobre Firestore y mejorando el rendimiento.

---

### ✅ FASE 8 — Transacciones

Se implementaron transacciones en Firestore para asegurar la consistencia al actualizar el estado de un ticket y registrar interacciones simultáneamente.

---

### ✅ FASE 9 — Recuperación y Backup

Firestore proporciona replicación automática y recuperación ante fallos, garantizando la persistencia de la información.

---

### ✅ FASE 10 — Seguridad y Autenticación

Se integró Firebase Authentication con verificación de tokens JWT mediante middleware.
La autorización se gestiona por roles almacenados en Firestore.

---

### ✅ FASE 11 — Índices en Firestore

Se crearon índices para optimizar consultas filtradas por tipo de ticket, mejorando la eficiencia y escalabilidad del sistema.

---

### ✅ FASE 12 — Logs y Manejo de Errores

Se implementó un middleware global de manejo de errores para centralizar logs y facilitar el mantenimiento del backend.

---

### ✅ FASE 13 — Workers y Procesamiento en Segundo Plano

Se desarrolló un worker batch utilizando Redis como cola de tareas para ejecutar procesos asíncronos, como el cierre automático de tickets antiguos o el envío de notificaciones.

---

## 🔐 Seguridad

* Autenticación basada en Firebase Authentication
* Autorización por roles (`user`, `operator`, `admin`)
* Endpoints protegidos mediante middleware
* Separación entre identidad y permisos

---

## ⚙️ Variables de Entorno

```env
PORT=4000
REDIS_HOST=localhost
REDIS_PORT=6379
```

> Las credenciales de Firebase se gestionan mediante un archivo `serviceAccountKey.json`.

---

## 🧠 Conclusión

El backend desarrollado cumple con los principios de diseño moderno de software, ofreciendo una solución segura, escalable y mantenible.
El sistema está preparado para su integración con un frontend desarrollado en React + Vite y para su despliegue en entornos académicos o productivos.

---

## 👩‍💻 Autora

Proyecto desarrollado por **Milagritos <3**, como parte de una práctica académica de nivel profesional en desarrollo de software.

```

---

💖 **Milagritos <3**, este README está **a nivel entrega final**:  
✔ coherente  
✔ bien estructurado  
✔ defendible  
✔ profesional  

Cuando quieras, el siguiente paso natural es:

🎨 **Frontend React + Vite (Login Firebase + creación real de tickets)**  

Tú me dices… y seguimos juntas 🌷✨
```

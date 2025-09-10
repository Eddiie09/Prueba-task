# API de Tareas

API REST construida con **Node.js + TypeScript + Express**.

## 🚀 Scripts
- `npm run dev` → inicia en modo desarrollo
- `npm run build` → compila TypeScript a JavaScript
- `npm start` → ejecuta el servidor compilado

## 📌 Endpoints

### Listar tareas
`GET http://localhost:3000/api/tareas`

### Crear tarea
`POST http://localhost:3000/api/tareas`
```json
{
  "title": "Mi primera tarea"
}

# 🌌 Rick and Morty Explorer

Aplicación desarrollada con **React + Vite** que consume la API pública de **Rick and Morty** para mostrar información sobre los personajes del universo.

## 🚀 Descripción

Este proyecto fue desarrollado como parte del examen práctico.  
Permite visualizar un listado de personajes con sus principales datos e incluye paginación y navegación entre páginas.

La API utilizada es:  
👉 [https://rickandmortyapi.com/api](https://rickandmortyapi.com/api)

---

## ⚙️ Tecnologías Utilizadas

- React + Vite  
- React Router DOM  
- Axios  
- Bootstrap 5 (para estilos y componentes visuales)

---

## 🧩 Estructura del Proyecto

src/
├─ assets/
├─ components/
│ └─ CharacterCard.jsx
├─ pages/
│ ├─ Home.jsx
│ └─ Entities.jsx
├─ App.jsx
├─ App.css
└─ main.jsx


- **Home.jsx:** Muestra el hero con el título del proyecto y una breve descripción.  
- **Entities.jsx:** Consume la API y muestra personajes con paginación.  
- **CharacterCard.jsx:** Componente reutilizable para mostrar cada personaje.  
- **App.jsx:** Define la navegación entre las rutas principales.

---

## 🧠 Funcionalidades

| Funcionalidad | Descripción | Estado |
|----------------|-------------|--------|
| 🛠️ Configuración inicial | Proyecto creado con Vite y estructura base | ✅ |
| 🌐 Consumo de API | Datos obtenidos desde la API pública con Axios | ✅ |
| 🏠 Ruta Home | Muestra hero con nombre y descripción del proyecto | ✅ |
| 📜 Ruta Entities | Lista personajes (3 propiedades: nombre, especie, estado) | ✅ |
| 🔗 Navegación | Implementada con React Router DOM | ✅ |
| 🎨 Estilos | Aplicados con Bootstrap y estilos personalizados | ✅ |

---

## ▶️ Cómo Ejecutar el Proyecto

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/yag-smith/lab12empsariales.git
   cd lab12empsariales

Instalar dependencias

npm install


Ejecutar el proyecto

npm run dev


Abrir en el navegador

http://localhost:5173/

🧭 Rutas Disponibles

/ → Página principal (Home)

/entities → Listado de personajes con paginación

💡 Posibles Mejoras Futuras

Agregar un buscador de personajes por nombre.

Implementar filtrado por estado o especie.

Añadir información de ubicaciones y episodios.

Mostrar más detalles al hacer clic en un personaje.

Aplicar un diseño responsivo más completo con Tailwind o Bootstrap avanzado.


✨ Autor

Yair Araujo Gabriel
Estudiante de Diseño y Desarrollo de Software – Tecsup
📅 2025
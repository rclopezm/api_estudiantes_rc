# API REST - Administración de Estudiantes

## Descripción

Este proyecto consiste en una API REST desarrollada con Node.js y Express.js para administrar estudiantes.

no se utiliza base de datos.

## Requisitos

* Node.js
* npm

## Instalación

Clonar el repositorio:

```bash
git clone URL_DEL_REPOSITORIO
```

Ingresar al proyecto:

```bash
cd api-estudiantes
```

Instalar dependencias:

```bash
npm install
```

Ejecutar el servidor:

```bash
npm start
```

Servidor disponible en:

```text
http://localhost:3000
```

## Endpoints

| Método | Endpoint         | Descripción                   |
| ------ | ---------------- | ----------------------------- |
| GET    | /estudiantes     | Obtener todos los estudiantes |
| GET    | /estudiantes/:id | Obtener estudiante por ID     |
| POST   | /estudiantes     | Crear estudiante              |
| PUT    | /estudiantes/:id | Actualizar estudiante         |
| DELETE | /estudiantes/:id | Eliminar estudiante           |

## Ejemplo POST

```json
{
  "nombre": "Carlos Pérez",
  "edad": 21,
  "carrera": "Ingeniería en Sistemas"
}
```

## Autor

Tu Nombre


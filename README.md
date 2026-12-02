# Around Express

Around Express es una API REST de solo lectura desarrollada para el Proyecto 13 de TripleTen. Permite consultar la lista de usuarios, la lista de tarjetas de lugares y los datos de un usuario por su identificador. El servidor lee los datos de `data/users.json` y `data/cards.json` y responde en formato JSON.

## Tecnologías y técnicas

- **Node.js y Express 5** para ejecutar el servidor y organizar las rutas por recurso mediante `Router`.
- **TypeScript y ES Modules** para tipar los controladores y organizar el código con `import` y `export`.
- **`node:fs/promises`** para leer los archivos JSON de forma asíncrona. **`node:path`** e **`import.meta.dirname`** para construir rutas absolutas a los datos.
- **tsx** para reiniciar el servidor automáticamente al guardar cambios durante el desarrollo.
- **ESLint, Prettier y EditorConfig** para revisar el código y mantener un formato consistente.

## Instalación y ejecución

Usa Node.js 24 y npm.

```bash
git clone https://github.com/diechilui86/web_project_around_express.git
cd web_project_around_express
npm ci
```

| Comando | Acción |
| --- | --- |
| `npm run dev` | Inicia el servidor en modo desarrollo con recarga automática. |
| `npm run build` | Compila el código TypeScript de `src/` en `dist/`. |
| `npm start` | Ejecuta el servidor compilado. Requiere ejecutar primero `npm run build`. |
| `npm run lint` | Revisa el código de `src/` con ESLint. |

El servidor escucha en `http://localhost:3000`.

## Rutas de la API

| Método | Ruta | Respuesta exitosa |
| --- | --- | --- |
| GET | `/users` | `200 OK` con la lista de usuarios. |
| GET | `/cards` | `200 OK` con la lista de tarjetas. |
| GET | `/users/:userId` | `200 OK` con el usuario cuyo `_id` coincide con `userId`. |

Los controladores devuelven `404` cuando el usuario no existe, y el enrutador devuelve `404` cuando la ruta no existe. Si falla la lectura o el procesamiento de un archivo de datos, el controlador devuelve `500`. En estos casos, el cuerpo JSON contiene un único campo, `message`.

## Demostración rápida

Con el servidor en ejecución, prueba las tres consultas y una búsqueda de usuario sin resultados.

```bash
curl -i http://localhost:3000/users
curl -i http://localhost:3000/cards
curl -i http://localhost:3000/users/8340d0ec33270a25f2413b69
curl -i http://localhost:3000/users/id-inexistente
```

La última consulta devuelve `404` con el siguiente cuerpo.

```json
{
  "message": "ID de usuario no encontrado"
}
```

## Estructura del proyecto

| Ruta | Contenido |
| --- | --- |
| `src/app.ts` | Configuración y arranque del servidor. |
| `src/routes/` | Definición de rutas para usuarios y tarjetas. |
| `src/controllers/` | Lectura de archivos y respuestas de la API. |
| `data/` | Archivos JSON con los datos de usuarios y tarjetas. |

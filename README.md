# Proyecto JavaScript - API y Formularios

## Descripción

Este proyecto fue desarrollado utilizando HTML, CSS y JavaScript con el objetivo de aplicar diferentes conceptos de programación web.

El proyecto incluye un formulario interactivo, un sistema de búsqueda y filtrado de productos y el consumo de una API pública mediante Fetch API.

## Funcionalidades

### 1. Formulario interactivo

El formulario permite registrar información del usuario y cuenta con diferentes validaciones:

- Campos obligatorios.
- Validación del nombre.
- Validación del correo electrónico mediante RegEx.
- Validación de contraseña.
- Indicador de fortaleza de contraseña.
- Confirmación de contraseña.
- Aceptación de términos y condiciones.
- Mensajes de error en tiempo real.

### 2. Filtro de productos

Se desarrolló un sistema de búsqueda de productos utilizando un array de objetos.

Permite:

- Buscar productos en tiempo real.
- Filtrar por categoría.
- Mostrar los resultados dinámicamente.
- Mostrar un mensaje cuando no existen resultados.
- Manipular arrays mediante `filter()`.

### 3. Consumo de API

Se utilizó la API pública JSONPlaceholder.

La aplicación utiliza:

- `fetch()`
- `async`
- `await`
- `try/catch`
- `response.ok`
- Conversión de respuestas mediante `.json()`.

### 4. Renderizado dinámico

Los datos obtenidos desde la API son mostrados en la interfaz mediante JavaScript.

Se utilizan métodos como:

- `document.createElement()`
- `appendChild()`
- `textContent`
- `innerHTML`
- `DocumentFragment`

Los elementos HTML son creados dinámicamente sin tener que escribir cada usuario manualmente en el HTML.

### 5. Loader y manejo de errores

Durante la petición a la API se muestra un Loader para indicar que los datos están siendo cargados.

También se implementó un sistema de manejo de errores mediante `try/catch`.

Si la petición falla, se muestra un mensaje visual indicando que ocurrió un error.

El bloque `finally` permite ocultar el Loader y volver a activar el botón después de finalizar la petición.

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- Fetch API
- JSON
- JSONPlaceholder API

## API utilizada

JSONPlaceholder:

https://jsonplaceholder.typicode.com/

## Cómo ejecutar el proyecto

1. Descargar o clonar el repositorio.
2. Abrir la carpeta del proyecto.
3. Abrir el archivo `index.html` en un navegador.
4. También se puede utilizar la extensión Live Server de Visual Studio Code.

Se necesita conexión a Internet para consultar la API.

## Objetivo

El objetivo principal del proyecto es demostrar el manejo de JavaScript en aplicaciones web mediante formularios, arrays de objetos, filtrado de información, consumo de APIs, programación asíncrona, renderizado dinámico y manejo de errores.
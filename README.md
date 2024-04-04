# <img src="./public//favicon.ico/" alt="Cloud District" width="24" /> Prueba Técnica Cloud District Frontend

<span>Proyecto desarrollado como parte del Desafío Técnico del puesto de frontend para Cloud District</span>


<p align="center">
    <img alt="Cloud District" title="#challenge-charlie" src=".github/cloud-district.png" width="75%" />
</p>

<p align="center">
  <a href="#-tecnologías">Tecnologías</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#-api">API</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#-cómo-ejecutar-el-proyecto">Cómo ejecutar el proyecto</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#-observaciones">Observaciones</a>
</p>


## 🚀 Technologías

Este proyecto ha sido desarollado con las siguientes tecnologías:

-   [ReactJS](https://reactjs.org)
-   [Redux](https://redux.js.org/)
-   [TypeScript](https://www.typescriptlang.org/)
-   [Axios](https://axios-http.com/ptbr/docs/intro)
-   [Jest](https://jestjs.io/)
-   [styled-components](https://styled-components.com/)

## ☁ API

-   [Reqres](https://reqres.in)


## 🤔 Cómo ejecutar el proyecto

1. Clonar el repositorio: `git@github.com:esiammd/prueba-tecnica-cloud-district-reactjs.git`

2. Acceder a la carpeta del proyecto en tu terminal: `cd prueba-tecnica-cloud-district-reactjs`

3. Instalar las dependencias del proyecto: `yarn`

4. Ejecutar la versión de desarrollo del proyecto: `yarn start`

5. Acceder a la aplicación: http://localhost:3000

## 📝 Observaciones

1. Según la documentación de Facabook Development, para que sea posible hacer login en ambiente de desarollo es necesario crear usuarios de test. Sin embargo, esta función está temporalmente deshabilitada, tal y como indica la [documentación](https://developers.facebook.com/docs/development/build-and-test/test-users/?locale=es_ES).

2. En el caso de que deseen testear la página con una API que guarde los datos, he creado una simulación de la API reqres ([API reqres-copy](https://github.com/esiammd/reqres-copy)).

3. Para ejecutar el proyecto con la API mencionada hay que seguir los siguientes pasos:

    3.1. En el proyecto frontend, acceder el archivo **src/services/api.ts** y cambiar el **baseURL** por **http://localhost:3333/api/**

    3.2. Clonar el repositorio: `git@github.com:esiammd/reqres-copy.git`

    3.3. Acceder a la carpeta del proyecto en tu terminal: `cd reqres-copy`

    3.4. Instalar las dependencias del proyecto: `yarn`

    3.5. Inicializar docker y ejecutar el comando: `docker compose up -d`

    3.6. Ejecutar la versión de desarrollo del proyecto: `yarn start:dev`

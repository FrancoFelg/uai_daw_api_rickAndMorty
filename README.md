# APP de Rick and Morty - Franco Lamberti

Este proyecto es una aplicacion web SPA (Single Page Application) desarrollada con JavaScript vanilla, HTML5 y CSS3 nativo. El sistema interactua de forma dinamica con la API oficial de Rick and Morty para listar, filtrar y paginar los personajes de la serie. La arquitectura esta diseñada bajo un enfoque de desarrollo limpio, modular y resiliente a errores de red o del servidor, asegurando una experiencia de usuario fluida y libre de bloqueos.

Caracteristicas Principales
Buscador Multicriterio: Permite filtrar personajes combinando multiples parametros de forma simultanea (nombre, estatus, especie, tipo y genero) o realizar busquedas globales sin ningun filtro.

Selectores Oficiales: Los campos de Estatus y Genero implementan elementos de seleccion cerrados con los valores exactos estipulados por la API, previniendo errores de escritura por parte del usuario.

Paginacion Avanzada y Persistente: Mantiene los filtros de busqueda activos de forma global mientras el usuario navega entre las diferentes paginas del catalogo.

Algoritmo de No Solapamiento: La barra de paginacion calcula dinamicamente la posicion del usuario para evitar la duplicidad de botones numericos en los extremos inicial y final.

Manejo Resiliente de Respuestas 404: Intercepta las respuestas vacias del servidor para transformarlas en flujos de datos controlados sin corromper la ejecucion del codigo JavaScript.

Alertas Flotantes de Alto Impacto: Sistema propio de notificaciones en la mitad superior de la pantalla que soporta inyeccion de HTML, temporizador de autodestruccion y propiedades no bloqueantes mediante interacciones de puntero en segundo plano.
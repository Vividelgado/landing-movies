# CineReseñas — Sitio de Reseñas de Películas

**Proyecto Frontend · Ucompensar**

Sitio web para descubrir, reseñar y comentar películas. Construido con Angular 21, Bootstrap 5 y SCSS.

- **Demo en vivo:** https://vividelgado.github.io/landing-movies/
- **Repositorio:** https://github.com/Vividelgado/landing-movies

---

## Tecnologías usadas

| Tecnología | Versión | Para qué se usa |
|---|---|---|
| Angular | 21 | Framework principal SPA |
| Bootstrap | 5 | Sistema de grillas y utilidades |
| SCSS | — | Estilos con variables y anidamiento |
| TypeScript | 5 | Tipado estático |
| Angular Router | — | Navegación entre páginas |
| Angular Forms | — | Formulario de comentarios |
| angular-cli-ghpages | — | Despliegue a GitHub Pages |

---

## Funcionalidades

- Listado de películas ordenadas por fecha con hero dinámico
- Filtros por género, año y búsqueda por título o director
- Página de detalle con tabs: Sinopsis, Actores y Galería
- Ficha técnica de cada película
- Sistema de comentarios con puntuación de 1 a 5 estrellas
- Diseño responsive para móvil, tablet y desktop
- Navbar con dropdown de géneros y buscador integrado

---

## Estructura del proyecto

```
src/app/
├── models/
│   └── movie.model.ts        ← interfaces Movie, Actor, Comment
├── movies/
│   ├── services/
│   │   └── movie.ts          ← MovieService: datos y lógica
│   ├── movie-list/           ← página principal (listado + filtros)
│   └── movie-detail/         ← página de detalle (tabs + comentarios)
└── shared/
    ├── navbar/               ← barra de navegación reutilizable
    └── footer/               ← pie de página reutilizable
```

---

## Arquitectura — explicación por bloques

### Módulos (NgModule)

La app usa dos módulos:

- **`AppModule`** — módulo raíz, arranca la aplicación y declara los componentes compartidos (Navbar, Footer).
- **`MoviesModule`** — agrupa todo lo relacionado con películas. Se carga con **lazy loading**: el navegador solo descarga su código cuando el usuario navega a `/movies`, mejorando el tiempo de carga inicial.

```typescript
// app-routing-module.ts
{ path: 'movies', loadChildren: () => import('./movies/movies-module').then(m => m.MoviesModule) }
```

### El modelo de datos

Se definen tres interfaces TypeScript que actúan como contratos de datos. Si se intenta usar un campo que no existe, TypeScript lanza un error antes de ejecutar el código.

```typescript
interface Movie {
  id: number;
  title: string;
  genre: string[];
  rating: number;
  actors: Actor[];
  comments: Comment[];
  // ...
}
```

### El servicio (MovieService)

Centraliza todos los datos y la lógica. Los componentes nunca manipulan datos directamente; siempre le piden al servicio. Al usar `providedIn: 'root'`, Angular crea una sola instancia compartida por toda la app.

```typescript
this.movieService.getMovies()                     // todas las películas
this.movieService.getMovieById(3)                 // una por ID
this.movieService.searchMovies(q, genre, year)    // con filtros
this.movieService.addComment(id, data)            // agregar comentario
```

### El routing

```typescript
// movies-routing-module.ts
{ path: '',    component: MovieList   }  // /movies
{ path: ':id', component: MovieDetail }  // /movies/3  ← :id es dinámico
```

El parámetro `:id` es extraído en el componente con `ActivatedRoute`:

```typescript
this.route.params.subscribe(params => {
  const id = +params['id']; // "+" convierte string → número
  this.movie = this.movieService.getMovieById(id);
});
```

### Responsive design (Bootstrap grid)

Se usaron las tres resoluciones exigidas por el enunciado:

```html
<div class="col-12 col-sm-6 col-md-4">
```

| Clase | Resolución | Columnas por fila |
|---|---|---|
| `col-12` | Móvil `< 576px` | 1 |
| `col-sm-6` | Tablet `≥ 576px` | 2 |
| `col-md-4` | Desktop `≥ 768px` | 3 |

### Two-way data binding (formularios y filtros)

`[(ngModel)]` sincroniza automáticamente la variable TypeScript con el input HTML en ambas direcciones:

```html
<input [(ngModel)]="searchQuery" (input)="applyFilters()" />
```

Cuando el usuario escribe, `searchQuery` se actualiza y `applyFilters()` recalcula la lista filtrada.

### Variables CSS (sistema de colores)

Los colores del tema están definidos en `styles.scss` como variables globales. Para cambiar un color en toda la app basta con editar un solo valor:

```scss
:root {
  --bg-primary:    #0a0a0f;  /* fondo negro */
  --accent-red:    #e63946;  /* rojo para acentos */
  --accent-yellow: #f5d020;  /* amarillo neón */
}
```

### Tipografía

- **Bebas Neue** → títulos (`h1`–`h6`), cargada desde Google Fonts
- **Roboto** → cuerpo del texto, también desde Google Fonts

---

## Diseño

Paleta de colores minimalista e impactante inspirada en la cartelera de cine:

- **Fondos:** negro `#0a0a0f`, azul-marino oscuro `#16162a`
- **Acentos:** rojo `#e63946`, amarillo neón `#f5d020`
- **Texto:** blanco `#ffffff`, gris suave `#c8c8d4`

---

## Correr el proyecto localmente

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo (http://localhost:4200)
ng serve

# Build de producción
ng build
```

## Desplegar a GitHub Pages

```bash
ng deploy --base-href=/landing-movies/
```

---

## Preguntas frecuentes de sustentación

**¿Por qué usaste un servicio en lugar de poner los datos en el componente?**
El servicio es compartido entre todos los componentes. Si los datos estuvieran en `MovieList`, el componente `MovieDetail` no podría accederlos. Con el servicio, ambos consumen la misma fuente de verdad y el estado es consistente.

**¿Qué es lazy loading y por qué lo usaste?**
El `MoviesModule` solo se descarga cuando el usuario navega a `/movies`. Si existiera una pantalla de login o de inicio, el usuario no descargaría el código de películas hasta necesitarlo, mejorando el tiempo de carga inicial.

**¿Por qué usas `@if` en lugar de `*ngIf`?**
`@if` es la nueva sintaxis de control de flujo nativa de Angular 17+. Hace lo mismo que `*ngIf` pero sin necesidad de importar directivas adicionales. La sintaxis anterior ya está marcada como deprecada.

**¿Cómo cambiarías el color principal de la app?**
Solo habría que modificar el valor de `--accent-red` en el bloque `:root` de `styles.scss`. Al ser una variable CSS global, el cambio se propaga automáticamente a todos los componentes.

**¿Qué es `standalone: false`?**
Indica que el componente pertenece a un módulo NgModule (arquitectura clásica de Angular). La alternativa moderna son los componentes standalone, pero el proyecto usa el patrón de módulos para practicar la arquitectura tradicional que exige el enunciado.

# Mi Tienda

Tienda online estática (HTML + CSS + JavaScript) con catálogo de productos.

## Funcionalidades

- Catálogo de productos con nombre, categoría, precio, stock y descripción.
- Búsqueda por nombre o descripción.
- Filtro por categoría.
- Etiquetas de stock (disponible / agotado).
- Diseño responsive.

## Estructura

```
.
├── index.html        Página principal (catálogo)
├── css/styles.css    Estilos
└── js/
    ├── products.js   Datos de los productos (editable)
    └── main.js       Lógica de búsqueda, filtros y render
```

## Uso

Abre `index.html` en el navegador, o sirve la carpeta con cualquier servidor estático:

```bash
npx serve .
```

## Cómo añadir o editar productos

Edita el arreglo `PRODUCTS` en `js/products.js`:

```js
{
  id: 7,
  name: "Nombre del producto",
  price: 19.99,
  category: "Categoría",
  stock: 12,
  description: "Descripción corta.",
  emoji: "📦",
}
```

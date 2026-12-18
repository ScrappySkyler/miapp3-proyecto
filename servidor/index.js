// Servidor Express: expone un webservice por GET con filtrado por querystring.
// Ejemplo: GET /api/libros?q=garcia
const express = require('express')
const cors = require('cors')

const app = express()
app.use(cors())

const libros = [
  { id: 1, titulo: 'Cien años de soledad', autor: 'Gabriel García Márquez', genero: 'Novela' },
  { id: 2, titulo: 'El amor en los tiempos del cólera', autor: 'Gabriel García Márquez', genero: 'Romance' },
  { id: 3, titulo: 'Rayuela', autor: 'Julio Cortázar', genero: 'Novela' },
  { id: 4, titulo: 'Ficciones', autor: 'Jorge Luis Borges', genero: 'Cuentos' },
  { id: 5, titulo: 'El Aleph', autor: 'Jorge Luis Borges', genero: 'Cuentos' },
  { id: 6, titulo: 'Pedro Páramo', autor: 'Juan Rulfo', genero: 'Novela' },
  { id: 7, titulo: 'La ciudad y los perros', autor: 'Mario Vargas Llosa', genero: 'Novela' },
  { id: 8, titulo: 'Don Quijote de la Mancha', autor: 'Miguel de Cervantes', genero: 'Clásico' },
  { id: 9, titulo: 'Los detectives salvajes', autor: 'Roberto Bolaño', genero: 'Novela' },
  { id: 10, titulo: 'La casa de los espíritus', autor: 'Isabel Allende', genero: 'Novela' },
  { id: 11, titulo: 'El principito', autor: 'Antoine de Saint-Exupéry', genero: 'Infantil' },
  { id: 12, titulo: 'Fundación', autor: 'Isaac Asimov', genero: 'Ciencia ficción' },
]

function normalizar(texto) {
  return String(texto || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .trim()
}

app.get('/api/libros', (req, res) => {
  const q = normalizar(req.query.q)
  const resultado = q
    ? libros.filter(
        (l) =>
          normalizar(l.titulo).includes(q) ||
          normalizar(l.autor).includes(q) ||
          normalizar(l.genero).includes(q)
      )
    : libros
  res.json(resultado)
})

const PUERTO = process.env.PORT || 3000
app.listen(PUERTO, () => {
  console.log('Servidor listo en http://localhost:' + PUERTO + '/api/libros?q=borges')
})

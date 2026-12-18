import { Injectable } from '@angular/core'
import { ApplicationSettings } from '@nativescript/core'
import { BehaviorSubject } from 'rxjs'

import { Libro } from '../models/libro'

const CLAVE = 'favoritos_guardados'

// Guarda los libros favoritos (también en el teléfono con ApplicationSettings).
@Injectable({ providedIn: 'root' })
export class FavoritosService {
  private lista = new BehaviorSubject<Libro[]>(this.cargar())
  readonly favoritos$ = this.lista.asObservable()

  esFavorito(id: number): boolean {
    return this.lista.value.some((l) => l.id === id)
  }

  /** Agrega o quita el libro. Devuelve true si quedó como favorito. */
  alternar(libro: Libro): boolean {
    const actual = this.lista.value
    const yaEsta = actual.some((l) => l.id === libro.id)
    const nueva = yaEsta
      ? actual.filter((l) => l.id !== libro.id)
      : [...actual, { id: libro.id, titulo: libro.titulo, autor: libro.autor, genero: libro.genero }]
    this.lista.next(nueva)
    ApplicationSettings.setString(CLAVE, JSON.stringify(nueva))
    return !yaEsta
  }

  private cargar(): Libro[] {
    try {
      const texto = ApplicationSettings.getString(CLAVE, '[]')
      const datos = JSON.parse(texto)
      return Array.isArray(datos) ? datos : []
    } catch (e) {
      return []
    }
  }
}

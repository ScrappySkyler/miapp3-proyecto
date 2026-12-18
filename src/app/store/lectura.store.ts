import { createAction, createFeatureSelector, createReducer, createSelector, on, props } from '@ngrx/store'

import { Libro } from '../models/libro'

// ---------- Estado ----------
export interface LecturaState {
  leyendo: Libro[]
}

export const estadoInicial: LecturaState = {
  leyendo: [],
}

// ---------- Actions ----------
export const leerAhora = createAction('[Favoritos] Leer ahora', props<{ libro: Libro }>())
export const dejarDeLeer = createAction('[Inicio] Dejar de leer', props<{ id: number }>())

// ---------- Reducer ----------
export const lecturaReducer = createReducer(
  estadoInicial,
  on(leerAhora, (estado, { libro }) =>
    estado.leyendo.some((l) => l.id === libro.id)
      ? estado
      : { ...estado, leyendo: [...estado.leyendo, libro] }
  ),
  on(dejarDeLeer, (estado, { id }) => ({
    ...estado,
    leyendo: estado.leyendo.filter((l) => l.id !== id),
  }))
)

// ---------- Selectors ----------
export const selectLectura = createFeatureSelector<LecturaState>('lectura')
export const selectLeyendo = createSelector(selectLectura, (estado) => estado.leyendo)

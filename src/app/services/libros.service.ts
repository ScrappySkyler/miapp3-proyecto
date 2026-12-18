import { Injectable } from '@angular/core'
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http'
import { Observable } from 'rxjs'

import { CONFIG } from '../config'
import { Libro } from '../models/libro'

// Service de Angular que realiza la solicitud HTTP al api de Express (vía ngrok).
// Los componentes gráficos NO hacen HTTP: solo llaman a este service.
@Injectable({ providedIn: 'root' })
export class LibrosService {
  constructor(private http: HttpClient) {}

  buscar(texto: string): Observable<Libro[]> {
    const params = new HttpParams().set('q', (texto || '').trim())
    // Evita la página de aviso que ngrok muestra a los navegadores.
    const headers = new HttpHeaders({ 'ngrok-skip-browser-warning': 'true' })
    return this.http.get<Libro[]>(CONFIG.urlApi + '/api/libros', { params, headers })
  }
}

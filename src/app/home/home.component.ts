import { Component, OnInit } from '@angular/core'
import { Store } from '@ngrx/store'
import { Observable } from 'rxjs'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application } from '@nativescript/core'

import { Libro } from '../models/libro'
import { UsuarioService } from '../services/usuario.service'
import { dejarDeLeer, selectLeyendo } from '../store/lectura.store'

@Component({
  standalone: false,
  selector: 'Home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent implements OnInit {
  nombre = ''
  // Lista reactiva: se actualiza sola cuando cambia el store de Redux.
  leyendo$: Observable<Libro[]>

  constructor(private store: Store, private usuario: UsuarioService) {
    this.leyendo$ = this.store.select(selectLeyendo)
  }

  ngOnInit(): void {
    this.nombre = this.usuario.obtenerNombre()
  }

  dejarDeLeer(libro: Libro): void {
    this.store.dispatch(dejarDeLeer({ id: libro.id }))
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}

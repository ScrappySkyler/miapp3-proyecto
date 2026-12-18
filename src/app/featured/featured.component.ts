import { Component } from '@angular/core'
import { Store } from '@ngrx/store'
import { Observable } from 'rxjs'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application } from '@nativescript/core'

import { Libro } from '../models/libro'
import { FavoritosService } from '../services/favoritos.service'
import { ToastService } from '../services/toast.service'
import { leerAhora } from '../store/lectura.store'

@Component({
  standalone: false,
  selector: 'Featured',
  templateUrl: './featured.component.html',
  styleUrls: ['./featured.component.css'],
})
export class FeaturedComponent {
  favoritos$: Observable<Libro[]>

  constructor(
    private favoritos: FavoritosService,
    private store: Store,
    private toast: ToastService
  ) {
    this.favoritos$ = this.favoritos.favoritos$
  }

  // Despacha un action al store de Redux
  leerAhora(libro: Libro): void {
    this.store.dispatch(leerAhora({ libro }))
    this.toast.mostrar('“' + libro.titulo + '” agregado a Leyendo ahora')
  }

  quitar(libro: Libro): void {
    this.favoritos.alternar(libro)
    this.toast.mostrar('Quitado de favoritos')
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}

import { ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application } from '@nativescript/core'

import { Libro } from '../models/libro'
import { FavoritosService } from '../services/favoritos.service'
import { LibrosService } from '../services/libros.service'
import { ToastService } from '../services/toast.service'

@Component({
  standalone: false,
  selector: 'Search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css'],
})
export class SearchComponent implements OnInit {
  @ViewChild('lista', { static: false }) lista!: ElementRef

  texto = ''
  resultados: Libro[] = []
  cargando = false
  error = ''

  constructor(
    private libros: LibrosService,
    private favoritos: FavoritosService,
    private toast: ToastService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.buscar()
  }

  // El componente no hace HTTP: delega en LibrosService.
  buscar(): void {
    this.cargando = true
    this.error = ''
    this.libros.buscar(this.texto).subscribe({
      next: (datos) => {
        this.resultados = datos
        this.cargando = false
        this.cdr.detectChanges()
      },
      error: () => {
        this.cargando = false
        this.error = 'No se pudo conectar con el servidor. Revisa la URL de ngrok en config.ts'
        this.toast.mostrar('Error de conexión con el servidor', true)
        this.cdr.detectChanges()
      },
    })
  }

  esFavorito(libro: Libro): boolean {
    return this.favoritos.esFavorito(libro.id)
  }

  alternarFavorito(libro: Libro): void {
    const ahora = this.favoritos.alternar(libro)
    if (this.lista && this.lista.nativeElement) {
      this.lista.nativeElement.refresh()
    }
    this.toast.mostrar(ahora ? 'Agregado a favoritos' : 'Quitado de favoritos')
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}

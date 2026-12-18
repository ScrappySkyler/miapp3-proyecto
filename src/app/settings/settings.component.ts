import { Component, OnInit } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application } from '@nativescript/core'

import { ToastService } from '../services/toast.service'
import { UsuarioService } from '../services/usuario.service'

@Component({
  standalone: false,
  selector: 'Settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.css'],
})
export class SettingsComponent implements OnInit {
  nombreGuardado = ''
  nombreNuevo = ''

  constructor(private usuario: UsuarioService, private toast: ToastService) {}

  ngOnInit(): void {
    // Lee el nombre de usuario guardado de forma persistente (ApplicationSettings)
    this.nombreGuardado = this.usuario.obtenerNombre()
    this.nombreNuevo = this.nombreGuardado
  }

  guardar(): void {
    const nombre = (this.nombreNuevo || '').trim()
    if (!nombre) {
      this.toast.mostrar('Escribe un nombre de usuario')
      return
    }
    this.usuario.guardarNombre(nombre)
    this.nombreGuardado = this.usuario.obtenerNombre()
    this.toast.mostrar('Nombre guardado')
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}

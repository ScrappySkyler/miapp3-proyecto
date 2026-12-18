import { Injectable } from '@angular/core'
import { ApplicationSettings } from '@nativescript/core'

const CLAVE = 'nombre_usuario'

// Lee y guarda el nombre de usuario de forma persistente con ApplicationSettings.
@Injectable({ providedIn: 'root' })
export class UsuarioService {
  obtenerNombre(): string {
    return ApplicationSettings.getString(CLAVE, 'Invitado')
  }

  guardarNombre(nombre: string): void {
    ApplicationSettings.setString(CLAVE, nombre.trim())
  }
}

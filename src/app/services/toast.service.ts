import { Injectable } from '@angular/core'
import { Dialogs, Utils, isAndroid } from '@nativescript/core'

declare const android: any

/** Muestra un aviso corto (toast). En Android usa el Toast nativo. */
@Injectable({ providedIn: 'root' })
export class ToastService {
  mostrar(texto: string, largo = false): void {
    if (isAndroid) {
      const contexto = Utils.android.getApplicationContext()
      const duracion = largo ? android.widget.Toast.LENGTH_LONG : android.widget.Toast.LENGTH_SHORT
      android.widget.Toast.makeText(contexto, texto, duracion).show()
    } else {
      Dialogs.alert(texto)
    }
  }
}

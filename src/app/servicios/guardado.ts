import { Injectable } from '@angular/core';
import { Directory, Filesystem } from '@capacitor/filesystem';
import { Photo } from '@capacitor/camera';

@Injectable({
  providedIn: 'root'
})
export class GuardadoService {

  constructor() { }

  async guardarFoto(foto: Photo): Promise<{ ok: boolean, mensaje: string }> {
    try {
      if (!foto.webPath) {
        return {
          ok: false,
          mensaje: 'Error: la foto no tiene una ruta válida'
        };
      }

      const response = await fetch(foto.webPath);
      const blob = await response.blob();
      const base64 = await this.convertBlobToBase64(blob) as string;

      const nombreArchivo = `foto_${new Date().getTime()}.jpeg`;

      const resultado = await Filesystem.writeFile({
        path: nombreArchivo,
        data: base64,
        directory: Directory.Documents
      });

      return {
        ok: true,
        mensaje: `La foto se ha guardado correctamente en: ${resultado.uri}`
      };

    } catch (error) {
      console.log('Error al guardar la foto', error);

      return {
        ok: false,
        mensaje: 'Se ha producido un error al guardar la foto'
      };
    }
  }

  private convertBlobToBase64(blob: Blob): Promise<string | ArrayBuffer | null> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onerror = reject;
      reader.onload = () => {
        resolve(reader.result);
      };

      reader.readAsDataURL(blob);
    });
  }
}
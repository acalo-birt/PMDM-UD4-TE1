import { Injectable } from '@angular/core';
import { SpeechRecognition } from '@capacitor-community/speech-recognition';

@Injectable({
  providedIn: 'root'
})
export class VozService {

  escuchando: boolean = false;

  constructor() { }

  async pedirPermisos(): Promise<boolean> {
    try {
      const permission = await SpeechRecognition.requestPermissions();
      return permission.speechRecognition === 'granted';
    } catch (error) {
      console.log('Error al pedir permisos de voz', error);
      return false;
    }
  }

  async comprobarPermisos(): Promise<boolean> {
    try {
      const permission = await SpeechRecognition.checkPermissions();
      return permission.speechRecognition === 'granted';
    } catch (error) {
      console.log('Error al comprobar permisos de voz', error);
      return false;
    }
  }

  async iniciarReconocimiento(
    callbackTexto: (textoReconocido: string) => void
  ): Promise<boolean> {
    try {
      const disponible = await SpeechRecognition.available();

      if (!disponible.available) {
        return false;
      }

      const tienePermiso = await this.comprobarPermisos();

      if (!tienePermiso) {
        const permisoConcedido = await this.pedirPermisos();
        if (!permisoConcedido) {
          return false;
        }
      }

      await SpeechRecognition.removeAllListeners();

      SpeechRecognition.addListener('partialResults', (data: any) => {
        if (data.matches && data.matches.length > 0) {
          callbackTexto(data.matches[0].toLowerCase().trim());
        }
      });

      SpeechRecognition.addListener('listeningState', (data: any) => {
        this.escuchando = data.status === 'started';
      });

      await SpeechRecognition.start({
        language: 'es-ES',
        partialResults: true,
        popup: false,
        maxResults: 5
      });

      this.escuchando = true;
      return true;
    } catch (error) {
      console.log('Error al iniciar reconocimiento', error);
      this.escuchando = false;
      return false;
    }
  }

  async pararReconocimiento(): Promise<void> {
    try {
      await SpeechRecognition.stop();
      this.escuchando = false;
      await SpeechRecognition.removeAllListeners();
    } catch (error) {
      console.log('Error al parar reconocimiento', error);
    }
  }

  esComandoFoto(texto: string): boolean {
    return texto.trim().toLowerCase() === 'foto';
  }
}
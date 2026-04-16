import { Component, OnInit } from '@angular/core';
import { Photo } from '@capacitor/camera';
import { VozService } from 'src/app/servicios/voz';
import { CamaraService } from 'src/app/servicios/camara';
import { GuardadoService } from 'src/app/servicios/guardado';

@Component({
  selector: 'app-voz',
  templateUrl: './voz.page.html',
  styleUrls: ['./voz.page.scss'],
  standalone: false
})
export class VozPage implements OnInit {

  escuchando: boolean = false;
  fotoActual: Photo | null = null;
  mensajeGuardado: string = '';

  constructor(
    private vozService: VozService,
    private camaraService: CamaraService,
    private guardadoService: GuardadoService
  ) { }

  ngOnInit() {
  }

  async iniciarReconocimiento() {
    this.mensajeGuardado = '';

    const iniciado = await this.vozService.iniciarReconocimiento(async (texto: string) => {

      if (this.vozService.esComandoFoto(texto)) {
        this.escuchando = false;
        this.vozService.pararReconocimiento();
        setTimeout(async () => {
          await this.hacerFoto();
        }, 500);
      }
    });

    this.escuchando = iniciado;
  }

  async pararReconocimiento() {
    await this.vozService.pararReconocimiento();
    this.escuchando = false;
  }

  async hacerFoto() {
    const foto = await this.camaraService.sacarFoto();

    if (foto) {
      this.fotoActual = foto;
      this.mensajeGuardado = '';
    }
  }

  async guardarFoto() {
    if (!this.fotoActual) {
      this.mensajeGuardado = 'No hay ninguna foto para guardar';
      return;
    }

    const resultado = await this.guardadoService.guardarFoto(this.fotoActual);
    this.mensajeGuardado = resultado.mensaje;
  }
}
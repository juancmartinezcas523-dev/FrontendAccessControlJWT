import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsuarioService } from '../../../objetos/servicios/seguridad/usuario/usuario.service';
import { CatalogoService } from '../../../objetos/servicios/portal/catalogo.service';
import { TestPaginator } from '../../../objetos/interfaces/TestPaginator';
import { InfoTestResponse } from '../../../objetos/interfaces/infoTestResponse';
import { PruebaDTO } from '../../../objetos/modelos/pruebaDTO';

@Component({
  selector: 'app-inicio',
  imports: [CommonModule],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css',
})
export class InicioComponent implements OnInit {

  userService = inject(UsuarioService);
  catService = inject(CatalogoService);
  public infoTest: InfoTestResponse;
  public testPaginator: TestPaginator;
  public pData : PruebaDTO[] = [];

  constructor(){
    this.testPaginator = {datos: null};
  }

  ngOnInit(): void {
    
  }

  loadData(): void {
    if(this.userService.isLogged()){
      this.catService.getDatos().subscribe(result =>{
        this.testPaginator = result as TestPaginator;
        this.pData = this.testPaginator.datos.datos;
      });
    }
  }

}

import { Component, inject, OnDestroy, OnInit, signal, PLATFORM_ID, Inject } from '@angular/core';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { SesionService } from './objetos/servicios/seguridad/sesion/sesion.service';
import { UsuarioService } from './objetos/servicios/seguridad/usuario/usuario.service';
import { LoaderComponent } from './componentes/portal/loader/loader.component';
import { FooterComponent } from './componentes/portal/footer/footer.component';
import { HeaderComponent } from './componentes/portal/header/header.component';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LoaderComponent, FooterComponent, HeaderComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit, OnDestroy {
  private static parserCount = 0;
  protected readonly title = signal('portalangular2');
  appId: string = "";
  encrypt: string = "";
  token: string = "";

  activatedRouteSubscription: Subscription;

  private router = inject(Router);
  private activatedRouter = inject(ActivatedRoute);
  private sesionService = inject(SesionService);
  private userService = inject(UsuarioService);

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.activatedRouteSubscription = new Subscription();
  }

  ngOnInit(): void {

    if (!this.userService.isLogged()) {
      this.activatedRouteSubscription.add(this.activatedRouter
        .queryParamMap
        .subscribe(params => {
          this.appId = params.get('appId');
          this.encrypt = params.get('encrypt');
          this.token = params.get('token');
        }
        ));

        if(this.appId !== null && this.encrypt !== null && this.token !== null){
          this.activatedRouteSubscription.add(this.sesionService
            .signIn(this.appId, this.encrypt, this.token)
            .subscribe(result => {
              localStorage.setItem('userName', result['userName']);
              localStorage.setItem('appName', result['appName']);
              localStorage.setItem('shortAppName', result['shortAppName']);
              localStorage.setItem('version', result['version']);
              localStorage.setItem('profileShortName', result['profileShortName']);
              localStorage.setItem('token', result['token']);

              this.router.navigate(['inicio']);
            })
          );
        }
    }
  }

  ngOnDestroy(): void {
    this.activatedRouteSubscription.unsubscribe();
  }

}

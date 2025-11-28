import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideHttpClient, withInterceptors, withFetch, HTTP_INTERCEPTORS, withInterceptorsFromDi } from '@angular/common/http';
import { HttpInterceptorsProviders } from './objetos/interceptors/provider/interceptor.provider';
import { SesionService } from './objetos/servicios/seguridad/sesion/sesion.service';
import { UsuarioService } from './objetos/servicios/seguridad/usuario/usuario.service';
import localeMx from '@angular/common/locales/es-MX'
import { registerLocaleData } from '@angular/common';

registerLocaleData(localeMx,'mx');

export const appConfig: ApplicationConfig = {
  providers: [
    SesionService,
    UsuarioService,
    HttpInterceptorsProviders,
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideClientHydration(withEventReplay()),
    provideHttpClient(withInterceptorsFromDi() ,withFetch()),    
    { provide: 'window', useFactory: () => window },
    { provide: LOCALE_ID, useValue: 'mx' }    
  ]
};

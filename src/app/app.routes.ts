import { Routes } from '@angular/router';
import { InicioComponent } from './componentes/portal/inicio/inicio.component';
import { UnauthorizedUserComponent } from './componentes/portal/unauthorized-user/unauthorized-user.component';
import { App } from './app';

export const routes: Routes = [
    {path: '', component: App},
    {path: 'inicio', component: InicioComponent},
    {path: 'unauthorized', component: UnauthorizedUserComponent},
];

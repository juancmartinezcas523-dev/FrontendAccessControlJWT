import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class UsuarioService {

  public isLogged(): boolean {
    if (typeof window !== 'undefined' && localStorage.getItem('token') !== null && localStorage.getItem('token') !== undefined) {
      return true;
    }
    else {
      return false;
    }
  }

  public isSuperUsuario(): boolean {
    if (this.isLogged()) {
      if (typeof window !== 'undefined' && localStorage.getItem('profileShortName') === 'CAPEX_SUPERUSER') {
        return true;
      }
      else {
        return false;
      }
    }
    return false;
  }

  public getName(): string {
    if (this.isLogged()) {
      return localStorage.getItem('userName');
    } else {
      return '';
    }
  }

  public getAppName(): string {
    if (this.isLogged()) {
      return localStorage.getItem('appName');
    } else {
      return '';
    }
  }

  public getShortAppName(): string {
    if (this.isLogged()) {
      return localStorage.getItem('shortAppName');
    } else {
      return '';
    }
  }

  public getVersion(): string {
    if (this.isLogged()) {
      return localStorage.getItem('version');
    } else {
      return '';
    }
  }

  public getProfileName(): string {
    if (this.isLogged()) {
      return localStorage.getItem('profileShortName');
    } else {
      return '';
    }
  }

  public getToken(): string {
    if (this.isLogged()) {
      return localStorage.getItem('token');
    } else {
      return '';
    }
  }

}

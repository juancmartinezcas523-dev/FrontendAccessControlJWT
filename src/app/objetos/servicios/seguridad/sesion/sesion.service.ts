import { Injectable } from '@angular/core';
import { AuthRequest } from '../../../interfaces/authRequest';
import { AuthReponseFront } from '../../../interfaces/authResponseFront';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({providedIn: 'root'})
export class SesionService {
  
  urlAuthApi = "http://localhost:8080/GTIMService/auth/getUser";

  constructor(private http: HttpClient){

  }

  public signIn(appIdAC: string, encryptAC: string, tokenAC: string) {
    const headers = new HttpHeaders({
      "Content-Type": "application/json; charset=utf-8"
    });

    const authR: AuthRequest = {
      appId: appIdAC,
      encrypt: encryptAC,
      token: tokenAC
    }

    return this.http.post(this.urlAuthApi, authR, { headers });
  }  

}

import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class CatalogoService {
 
  urlCatApi = "http://localhost:8080/GTIMService/catalogo/";

  constructor(private http: HttpClient){

  }  

  private getHeadersWithToken(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      "Content-Type": "application/json; charset=utf-8",
      "Authorization": `OXXO ${token}`
    });
  }

  private getHeaderOnlyToken(): HttpHeaders{
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      "Authorization": `OXXO ${token}`
    });    
  }  
  
  public getDatos(params = {}){
    let httpParams = new HttpParams();
    Object.keys(params).forEach(key => {
      if (params[key] !== null && params[key] !== undefined) {
        httpParams = httpParams.set(key, params[key]);
      }
    });
    return this.http.get(this.urlCatApi + "getDatos", {
      params: httpParams,
      headers: this.getHeadersWithToken()
    });        
  }  

}

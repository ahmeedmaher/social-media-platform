import { environment } from './../../../../environments/environment.development';

import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';



@Injectable({
  providedIn: 'root',
})
export class Auth {

  private readonly router= inject(Router)
  private readonly httpClient =inject(HttpClient)

  signup(data:object):Observable<any>{
    return this.httpClient.post(environment.baseUrl+'users/signup',data)
  }
  
  signin(data:object):Observable<any>{
    return this.httpClient.post(environment.baseUrl+'users/signin',data)
  }

  changePassword(data:object):Observable<any>{
    return this.httpClient.patch(environment.baseUrl+'users/change-password',data)
  }
  
logout():void{
  localStorage.removeItem('token')
  this.router.navigate(['login'])
}

}

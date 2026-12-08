import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../../../../../environments/environment.development';
import { ReturnStatement } from '@angular/compiler';

@Injectable({
  providedIn: 'root',
})
export class Commentservice {
  private readonly httpClient =inject(HttpClient)
  headers = {
  headers: {
    Authorization: `Bearer ${localStorage.getItem('token')}`
  }
}

  getallcomments(postId:string):Observable<any>{
    return this.httpClient.get(environment.baseUrl+`posts/${postId}/comments?page=1&limit=10`,this.headers)
  }


  createcomment(id:string,data:any):Observable<any>{
    return this.httpClient.post(environment.baseUrl+`posts/${id}/comments`,data,this.headers)
  }



  
}

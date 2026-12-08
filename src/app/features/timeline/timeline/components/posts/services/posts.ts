import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class PostsPosts {
private readonly httpClient=inject(HttpClient)
 
headers = {
  headers: {
    Authorization: `Bearer ${localStorage.getItem('token')}`
  }
}


getAllposts():Observable<any>{
    return this.httpClient.get(environment.baseUrl+'posts',this.headers)

  }

  getSinglePost(postId:String):Observable<any>{
    return this.httpClient.get(environment.baseUrl+`posts/${postId}`,this.headers)
  }

deletePost(postId:string):Observable<any>{
  return this.httpClient.delete(environment.baseUrl+`posts/${postId}`,this.headers)
}

createPost(post:object):Observable<any>{
 return this.httpClient.post(environment.baseUrl+'posts',post,this.headers)
}
 sharepost(id:string,data:string):Observable<any>{
  return this.httpClient.post(environment.baseUrl+`posts/${id}/share`,data,this.headers)

 }
}

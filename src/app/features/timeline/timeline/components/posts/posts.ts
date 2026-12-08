import { Details } from './../../../../details/details/details';

import { single } from 'rxjs';
import {  Postinterface } from './model/postinfo';
import {  PostsPosts } from './services/posts';
import { Component, inject, input, OnInit, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Comment } from './components/comment/comment';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-posts',
  imports: [ReactiveFormsModule, Comment, RouterLink],
  templateUrl: './posts.html',
  styleUrl: './posts.css',
})
export class Posts implements OnInit {
  ngOnInit(): void {
      
    this.getAllpost()
  this.user.set(JSON.parse(localStorage.getItem('user')!));


  
  }
  allposts=signal<Postinterface[]>([])
 user = signal<any>(null);

file = signal<File|null>(null)
imgsrc=signal<string>('')
   content = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required]
  });

 privacy = new FormControl('public', {
  nonNullable: true
});
  private readonly postservice =inject(PostsPosts)

  getAllpost():void{
    this.postservice.getAllposts().subscribe({
      next:(res)=>{
        console.log(res);
        this.allposts.set(res.data.posts)
        
      },error:(err)=>{
        console.log(err);
        
      }
    })
  }


  uploadfiles(e:Event){
  let input=  e.target as HTMLInputElement
if(input.files){
  this.file.set(input.files?.[0] ?? null);
this.imgsrc.set( URL.createObjectURL(input.files[0]))
  }
}

buildform(e:SubmitEvent){
  e.preventDefault()
 console.log( this.content.value,
  this.privacy.value,
  this.file());
 let formdata=new FormData
 if(this.content.value){
  formdata.append('body',this.content.value)
 }
 if(this.privacy.value){
  formdata.append('privacy',this.privacy.value)
 }
 if(this.file()){
  formdata.append('image',this.imgsrc())
 }

 this.postservice.createPost(formdata).subscribe({
  next:(res)=>{
    console.log(res);
    this.getAllpost()
  },
  error:(err)=>{
    console.log(err);
    
  }
 })
}



deletepost(id:string):void{
  this.postservice.deletePost(id).subscribe({
    next:(res)=>{
      console.log(res);
      
     if(res.success){
       this.getAllpost()
     }
    },
    error:(err)=>{
      console.log(err);
      
    }
  })
}
  }


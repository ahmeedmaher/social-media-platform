import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Commentservice } from '../../timeline/timeline/components/posts/components/comment/servicescomment/commentservice';
import { PostsPosts } from '../../timeline/timeline/components/posts/services/posts';
import { single } from 'rxjs';
import { Postinter } from './model/detailsinterface';
import { Comment } from '../../timeline/timeline/components/posts/components/comment/comment';

@Component({
  selector: 'app-details',
  imports: [Comment,RouterLink],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit {
  private readonly   activatedRoute =inject(ActivatedRoute)
  private readonly post=inject(PostsPosts)
  singlepost=signal<Postinter>({} as Postinter)
   ngOnInit(): void {
     this.activatedRoute.paramMap.subscribe((params)=>{
      params.get('id')
      this.getsinglecomment(params.get('id')!)

     })

     }

     getsinglecomment(id:string):void{
     
       this.post.getSinglePost(id).subscribe({
        next:(res)=>{
          console.log(res);
          this.singlepost.set(res.data.post)
        },
        error:(err)=>{
          console.log(err);
          
        }
       })
     }


















     
   }




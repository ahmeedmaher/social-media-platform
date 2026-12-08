import { CommentCreator} from './model/commentinterface';
import { Component, inject, input, OnInit, signal } from '@angular/core';
import { Commentservice } from './servicescomment/commentservice';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';


@Component({
  selector: 'app-comment',
  imports: [ReactiveFormsModule],
  templateUrl: './comment.html',
  styleUrl: './comment.css',
})
export class Comment implements OnInit {
   
   private readonly commentservice=inject(Commentservice)
 

  ngOnInit(): void {
   this.getAllcomment()
  }
  postId=input.required<string>()
  allcomments=signal<CommentCreator[]>([])

   getAllcomment():void{
    this.commentservice.getallcomments(this.postId()).subscribe({
      next:(res)=>{
        console.log(res);
        console.log(res.data.comments);
        
        if(res.data.comments){
          this.allcomments.set(res.data.comments)
        }
        
      },
      error:(err)=>{
        console.log(err);
        
      }
    })

   }
contentcomment=new FormControl(' ', {
    nonNullable: true,
    validators: [Validators.required]
  })
  createcomment(): void {
  const formData = new FormData();

  formData.append('content', this.contentcomment.value);
  

  this.commentservice.createcomment(this.postId(),formData).subscribe({
    next: (res) => {
      console.log(res);
     this.getAllcomment()
     
    },
    error: (err) => {
      console.log(err);
    }
  });
}
}



  

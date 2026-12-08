
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { PostsPosts } from '../../timeline/timeline/components/posts/services/posts';
import { ActivatedRoute } from '@angular/router';
import {  SinglePostResponse } from './model/shareinterface';

@Component({
  selector: 'app-sharecomponent',
  imports: [ReactiveFormsModule],
  templateUrl: './sharecomponent.html',
  styleUrl: './sharecomponent.css',
})
export class Sharecomponent implements OnInit {

  datasharedpost = signal<SinglePostResponse| null>(null);

  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly sharpost = inject(PostsPosts);

  data = new FormControl('');

  ngOnInit(): void {

    const id = this.activatedRoute.snapshot.paramMap.get('id');

    this.sharpost.getSinglePost(id!).subscribe({
      next: (res) => {
        console.log(res);
        this.datasharedpost.set(res);
      },
      error: (err) => {
        console.log(err);
      }
    });

  }
  myuser = JSON.parse(localStorage.getItem('user')!);

  sharePost(): void {

    const id = this.activatedRoute.snapshot.paramMap.get('id');

    this.sharpost.sharepost(id!, this.data.value!).subscribe({
      next: (res) => {
        console.log(res);
        console.log('Post shared successfully');

        this.datasharedpost.set(res);
        this.data.reset();
      },
      error: (err) => {
        console.log(err);
      }
    });

  }
}

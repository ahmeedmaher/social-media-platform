import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../../../core/auth/services/auth';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink, NgClass, RouterLinkActive],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  private readonly auth =inject(Auth)
   private readonly router =inject(Router)
  
    LoginForm=new FormGroup({
      email:new FormControl("",[Validators.required]),
      password:new FormControl("",[Validators.required,Validators.pattern( /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)]),
    
  
    })
  

    
    
    sendLoginData(): void {
     
      
  if (this.LoginForm.valid) {

    this.auth.signin(this.LoginForm.value).subscribe({

      next: (res) => {
        console.log(res);

        if (res) {

          localStorage.setItem('token', res.data.token);

          localStorage.setItem('user', JSON.stringify(res.data.user));

          this.router.navigate(['/timeline']);
        }
      },

      error: (err) => {
        console.log(err);
      }

    });

  } else {
    this.LoginForm.markAllAsTouched();
  }
}
  }
  


import { Component, inject, signal } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../../../core/auth/services/auth';
import { Router, RouterLink,RouterLinkActive  } from '@angular/router';



@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule,RouterLink,RouterLinkActive ],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
msgfail=signal('')
 private readonly auth =inject(Auth)
 private readonly router =inject(Router)

  RegisterForm=new FormGroup({
    name:new FormControl("",[Validators.required,Validators.minLength(3),Validators.pattern(/^[\p{L} ]+$/u)]),
    username:new FormControl("",[Validators.required,Validators.minLength(3)]),
    email:new FormControl("",[Validators.required,Validators.email]),
    dateOfBirth:new FormControl("",[Validators.required]),
    gender:new FormControl("",[Validators.required]),
    password:new FormControl("",[Validators.required,Validators.pattern( /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)]),
    rePassword:new FormControl("",[Validators.required])


  },{validators:[this.confirmpasswd]})

  sendRegisterData():void{
    if(this.RegisterForm.valid){
    this.auth.signup(this.RegisterForm.value).subscribe({
      next:(res)=>{
        console.log(res)
        if(res.success){
          this.router.navigate(['login'])
        }
      },
      error:(err)=>{
        console.log(err)
        this.msgfail.set(err.error.message)

      }
    })

    }else{
      this.RegisterForm.markAllAsTouched()
    }


  }

  confirmpasswd(group:AbstractControl){
    let passwd=group.get('password')?.value
    let repasswd=group.get('rePassword')?.value

    if (passwd !==repasswd) {
      return {mismatch:true}
      
    }else{
      return null
    }

  }
}

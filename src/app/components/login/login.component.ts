import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginService } from '../../services/login.service';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar'
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone : true,
  imports: [ReactiveFormsModule,CommonModule,MatSnackBarModule,RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  
  loginForm!  : FormGroup;
  submitted : boolean = false;
  constructor(private fb:FormBuilder,private loginService : LoginService,private snackBar : MatSnackBar,private router:Router){}

  ngOnInit():void{
    this.loginForm = this.fb.group({
       email : ['',[Validators.required,Validators.email]],
       password : ['',[Validators.required,Validators.minLength(6)]]
    })
  }

  get email(){
    return this.loginForm.get("email");
  }

  get password(){
    return this.loginForm.get("password");
  }

  onSubmit(){
     this.submitted = true;
     console.log(`form validation ${this.loginForm.valid}`)
     if(this.loginForm.invalid) return;

     const { email, password } = this.loginForm.value;

     this.loginService.login(email,password).subscribe({
      next : ()=>{
        console.log("login successfully");
        this.loginService.userDetails.username = email;
        this.snackBar.open("Login successful","close",{
          duration : 2000,
          horizontalPosition: 'right',
          verticalPosition: 'bottom',
          panelClass: ['success-snackbar'] // optional custom styles
        })
        this.router.navigate(['/dashboard'])
      },
      error : (err)=>{
        console.log(err);
        this.snackBar.open(err.message || 'Invalid credentials', 'close', {
          duration: 2000,
          horizontalPosition: 'right',
          verticalPosition: 'bottom',
          panelClass: ['error-snackbar'] // optional custom styles
        });
      }
     })
  }


}

import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule, AbstractControl } from '@angular/forms';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Router, RouterModule } from '@angular/router';
import { LoginService } from '../../services/login.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, CommonModule, MatSnackBarModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  registerForm!: FormGroup;
  submitted: boolean = false;
  constructor(private fb: FormBuilder, private loginService: LoginService, private snackBar: MatSnackBar, private router: Router) { }

  ngOnInit(): void {
    this.registerForm = this.fb.group({
      firstname: ['', [Validators.required]],
      lastname: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]],
      // phone: ['', [Validators.required]],
      // dob: ['', [Validators.required]]
    },
      {
        validators: this.passwordMatchValidator
      }
    )
  }

  get firstname() {
    return this.registerForm.get("firstname");
  }

  get lastname() {
    return this.registerForm.get("lastname");
  }

  get email() {
    return this.registerForm.get("email");
  }

  get password(): AbstractControl | null {
    return this.registerForm.get("password");
  }

  // get phone() {
  //   return this.registerForm.get("phone");
  // }

  get confirmPassword(): AbstractControl | null {
    return this.registerForm.get("confirmPassword");
  }

  // get dob() {
  //   return this.registerForm.get("dob");
  // }

  passwordMatchValidator(form: AbstractControl) {
    const password = form.get('password');
    const confirmPassword = form.get('confirmPassword');

    if (!password || !confirmPassword) return null;

    const confirmValue = confirmPassword.value;
    const passwordValue = password.value;

    if (confirmPassword.errors && !confirmPassword.errors['passwordMismatch']) {
      // Already has some error (like 'required') → Don't overwrite it
      return null;
    }

    if (passwordValue !== confirmValue) {
      confirmPassword.setErrors({ passwordMismatch: true });
    } else {
      confirmPassword.setErrors(null); // Clear only 'passwordMismatch', not others
    }

    return null;
  }



  onSubmit() {
    this.submitted = true;

    if (!this.registerForm.valid) return;

    console.log(this.registerForm.value);
    this.loginService.register(this.registerForm.value).subscribe({
      next : ()=>{
         this.snackBar.open("Register successful","close",{
          duration : 2000,
          horizontalPosition: 'right',
          verticalPosition: 'bottom',
          panelClass: ['success-snackbar'] // optional custom styles
        })
        this.router.navigate(['/login'])
      },
      error : (err)=>{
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

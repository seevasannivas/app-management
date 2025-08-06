import { Injectable } from '@angular/core';
import { of, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  public userDetails = {
    username : '',
    loggedIn : false
  };


  private loginData = [
    {
      email : "admin123@gmail.com",
      password : "Admin123"
    },
    {
      email : "seenivaskk18@gmail.com",
      password : "Srini@1081"
    }
  ]

  constructor() { }

  login(email : string, password : string):Observable<boolean>{
     let isUser = this.loginData.find((data)=> (data.email === email && data.password === password));
     console.log(isUser,!isUser)
     if(isUser){
       return of (true)
     }
     else{
      return throwError(()=> new Error("Invalid email or password"))
     }
     
  }

  register(registerData : any):Observable<boolean>{
    let isUser = this.loginData.find((data)=> (data.email === registerData.email));
    if(isUser){
      return throwError(()=> new Error("Email already exists!"))
    }
    else{
      this.loginData.push(registerData);
      return of (true)
    }
  }


}

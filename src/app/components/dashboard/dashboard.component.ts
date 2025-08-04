import { Component, OnInit } from '@angular/core';
import { LoginService } from '../../services/login.service';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  userEmail : string = '';
  constructor(private loginService : LoginService){}
  ngOnInit(): void {
    this.userEmail = (this.loginService.userDetails.username == "admin123@gmail.com") ? 'Admin' : "Seenivas KK";
  }
}

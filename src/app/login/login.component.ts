import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  isregister = false; // default: register mode
  constructor(private router: Router) {}
  setMode(login: boolean) {
    this.isregister = login;
    this.router.navigate(['/register']);
  }
}

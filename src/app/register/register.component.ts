import { Component } from '@angular/core';
import { User } from '../model/user';
import { UserServiceService } from '../user-service.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  isLogin = false; // default: register mode
  newUser: User = { name: '', email: '', password: '' };

  constructor(
    private userService: UserServiceService,
    private router: Router
  ) {}

  register() {
    this.userService.register(this.newUser).subscribe(() => {
      alert('user registered');
      this.newUser = { name: '', email: '', password: '' };
    });
  }
  login() {
    this.router.navigate(['/login']);
  }
  setMode(login: boolean) {
    this.isLogin = login;
    this.router.navigate(['/login']);
  }
}

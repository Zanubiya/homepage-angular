import { Component } from '@angular/core';

@Component({
  selector: 'app-toogle',
  templateUrl: './toogle.component.html',
  styleUrl: './toogle.component.css',
})
export class ToogleComponent {
  isLogin = false; // default: register mode

  setMode(login: boolean) {
    this.isLogin = login;
  }
}

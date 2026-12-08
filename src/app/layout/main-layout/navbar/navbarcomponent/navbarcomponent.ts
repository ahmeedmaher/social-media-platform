import { Component, inject, viewChild } from '@angular/core';
import { initFlowbite } from 'flowbite';
import { Auth } from '../../../../core/auth/services/auth';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { signal } from '@angular/core';

@Component({
  selector: 'app-navbarcomponent',
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './navbarcomponent.html',
  styleUrl: './navbarcomponent.css',
})
export class Navbarcomponent {
  ngOnInit(): void {
    initFlowbite();
  }
private readonly auth=inject(Auth)
  username = JSON.parse(localStorage.getItem('user') || '{}');
  logout():void{
this.auth.logout()
  }
  



isActive = signal(false);

changecolorfeed(): void {
  this.isActive.update(value => !value);
}

changecolorProfile(): void {
  this.isActive.update(value => !value);
}

changecolorNotification(): void {
  this.isActive.update(value => !value);
}
}


Notification

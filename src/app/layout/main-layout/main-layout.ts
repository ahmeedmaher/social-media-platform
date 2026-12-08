import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbarcomponent } from './navbar/navbarcomponent/navbarcomponent';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet,Navbarcomponent],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css',
})
export class MainLayout {}

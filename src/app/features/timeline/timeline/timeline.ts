import { Component } from '@angular/core';
import { Sideleft } from './components/sideleft/sideleft';
import { SideRight } from './components/side-right/side-right';
import { Posts } from './components/posts/posts';

@Component({
  selector: 'app-timeline',
  imports: [Sideleft,SideRight,Posts],
  templateUrl: './timeline.html',
  styleUrl: './timeline.css',
})
export class Timeline {}

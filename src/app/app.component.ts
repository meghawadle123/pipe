import { Component } from '@angular/core';
import { players } from './shared/consts/player';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
selectedValue!:string;
  title: string = `Lorem ipsum dolor sit amet, consectetur adipiscing elit
Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua
Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
Nisi ut aliquip ex ea commodo consequat`;

course={
  title:"Angular Development",
  students:123456789,
  rating:4.667889,
  price:199,
  releaseDate:new Date(2025,1,26)
}

playersArr=players;


SearchValue!:string
}
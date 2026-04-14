import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Hero } from './hero/hero';
import { Header } from './header/header';
import { Detail1 } from './detail1/detail1';
import { Detail2 } from './detail2/detail2';
import { Detail3 } from './detail3/detail3';
import { Detail4 } from './detail4/detail4';
import { Detail5 } from './detail5/detail5';
import { Detail6 } from './detail6/detail6';
import { Footer } from './footer/footer';
import { Anmol } from './anmol/anmol';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Hero,Header,Detail1,Detail2,Detail3,Detail4,Detail5,Detail6,Footer,Anmol],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('unity_site');
}

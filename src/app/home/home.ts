import { Component } from '@angular/core';

import { MenuComponent } from '../menu/menu';
import { BannerComponent } from '../banner/banner';
import { ProdutosComponent } from '../produtos/produtos';
import { FooterComponent } from '../footer/footer';

@Component({
  selector: 'app-home',
  standalone: true,

  imports: [
    MenuComponent,
    BannerComponent,
    ProdutosComponent,
    FooterComponent
  ],

  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {

}

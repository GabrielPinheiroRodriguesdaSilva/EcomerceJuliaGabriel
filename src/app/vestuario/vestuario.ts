import { Component } from '@angular/core';

import { MenuComponent } from '../menu/menu';
import { ProdutosVestuarioComponent } from '../produtos-vestuario/produtos-vestuario';
import { FooterComponent } from '../footer/footer';

@Component({
  selector: 'app-vestuario',
  standalone: true,

  imports: [
    MenuComponent,
    ProdutosVestuarioComponent,
    FooterComponent
  ],

  templateUrl: './vestuario.html',
  styleUrl: './vestuario.css'
})
export class VestuarioComponent {

}

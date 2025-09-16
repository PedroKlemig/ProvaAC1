import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-blog-component',
  imports: [FormsModule],
  templateUrl: './blog-component.html',
  styleUrl: './blog-component.css'
})
export class BlogComponent {

  contador: number = 0;
  incrementar() { this.contador++; }
  nome: string = '';
  lista: string[] = [];
  adicionarItem(event: any) {
  this.lista.push(event.target.value);
  event.target.value = '';
}



  contador2: number = 0;
  incrementar2() { this.contador2++; }
  nome2: string = '';
  lista2: string[] = [];
  adicionarItem2(event: any) {
  this.lista2.push(event.target.value);
  event.target.value = '';
}

  contador3: number = 0;
  incrementar3() { this.contador3++; }
  nome3: string = '';
  lista3: string[] = [];
  adicionarItem3(event: any) {
  this.lista3.push(event.target.value);
  event.target.value = '';
}
}

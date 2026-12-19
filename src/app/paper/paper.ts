import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-paper',
  styleUrl: './paper.css',
  templateUrl: './paper.html',
})
export class Paper {
  @Input() paper:any = {};
}

import { Component } from '@angular/core';
import moment from 'moment';

@Component({
  imports: [],
  selector: 'app-footer',
  styleUrl: './footer.css',
  templateUrl: './footer.html',
})
export class Footer {
  year:number;

  constructor() {
    this.year = moment().year();
  }
  
}

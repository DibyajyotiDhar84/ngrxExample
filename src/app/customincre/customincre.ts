import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { customincrement } from '../Store/CounterActions';
import { Appcounter } from '../Store/AppCounter';
import { getCounter } from '../Store/counterSelector';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-customincre',
  imports: [FormsModule,CommonModule],
  templateUrl: './customincre.html',
  styleUrl: './customincre.css',
})
export class Customincre {
   counter!:Observable<number>;
   val!:number;
   actionType!:string;
  
    store=inject(Store<Appcounter>);

    ngOnInit(){
      this.counter=this.store.select(getCounter);
    }

  valIncrement(){
    this.store.dispatch(customincrement({val:this.val,actiontype:this.actionType}))

  }

}

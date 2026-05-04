import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import { Appcounter } from './Store/AppCounter';
import { getCounter } from './Store/counterSelector';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { decrement, increment, reset } from './Store/CounterActions';
import { Customincre } from './customincre/customincre';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CommonModule,Customincre],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ngrxClassApp');
  counter!:Observable<number>;

  store=inject(Store<Appcounter>);

  ngOnInit(){
   this.counter= this.store.select(getCounter)
  }

  increment(){
    this.store.dispatch(increment());

  }
  decrement(){
    this.store.dispatch(decrement());
  }
  reset(){
    this.store.dispatch(reset());
  }
}

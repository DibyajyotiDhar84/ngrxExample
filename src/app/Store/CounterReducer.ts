import { createReducer, on, State } from "@ngrx/store";
import { customincrement, decrement, increment, reset } from "./CounterActions";

export const initialVal=0;
export const counterReducer= createReducer(
    initialVal,
    on(increment,state=>state+1),
    on(decrement,state=>state-1),
    on(reset,state=>0),
    on(customincrement,(state,action)=>action.actiontype=='ADD'?state+action.val:state-action.val)
);
////reducer are immutable , gives new value everytime
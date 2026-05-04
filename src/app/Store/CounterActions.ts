import { createAction, props } from "@ngrx/store";

export const increment = createAction('[Conter] increment');
export const decrement = createAction('[Conter] decrement');
export const reset = createAction('[Conter] reset');
export const customincrement= createAction('customIncrement',props<{val:number,actiontype:string}>());

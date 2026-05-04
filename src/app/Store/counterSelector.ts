import { createSelector } from "@ngrx/store";
import { Appcounter } from "./AppCounter"

export const counterFeature =(state:Appcounter)=>state.count;
export const getCounter=createSelector(counterFeature,state=>state);
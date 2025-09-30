import { CanDeactivateFn } from '@angular/router';

export const canExitGuard: CanDeactivateFn<IDeactivate> = (component, currentRoute, currentState, nextState) => {
  return component.canExit();
};


export interface IDeactivate {
  
   canExit():boolean;
}
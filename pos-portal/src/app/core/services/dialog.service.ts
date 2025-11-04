import { Injectable, ApplicationRef, ComponentRef, createComponent, EnvironmentInjector, Type } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DialogService {
  constructor(
    private appRef: ApplicationRef,
    private injector: EnvironmentInjector
  ) {}

  open<T>(component: Type<T>, data: any): { close: (result?: any) => void } {
    // Create the component
    const componentRef: ComponentRef<T> = createComponent(component, {
      environmentInjector: this.injector,
      elementInjector: this.injector
    });

    // Provide data and dialogRef to the component
    const dialogRef = {
      close: (result?: any) => {
        this.appRef.detachView(componentRef.hostView);
        componentRef.destroy();
        if (result && result.callback) {
          result.callback(result.data);
        }
      }
    };

    // Set the data and dialogRef on the component instance
    (componentRef.instance as any).data = data;
    (componentRef.instance as any).dialogRef = dialogRef;

    // Attach to the application
    this.appRef.attachView(componentRef.hostView);
    const domElem = (componentRef.hostView as any).rootNodes[0] as HTMLElement;
    document.body.appendChild(domElem);

    return dialogRef;
  }
}


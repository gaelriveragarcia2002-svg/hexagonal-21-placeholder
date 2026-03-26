import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StepperComponent } from '@shared/components/stepper/stepper.component';
import { StepComponent } from '@shared/components/stepper/step.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, StepperComponent, StepComponent],
  template: `
    <img src="assets/favicon.ico" alt="" />
    <h1>{{ title() }}</h1>

    <app-stepper
      (onComplete)="handleOnComplete($event)"
      [(currentStep)]="$currentStep"
      displayMode="preview-all"
    >
      <app-step>
        <ng-template #header>
          <div class="flex gap-2">
            <h2 class="font-bold">Header del paso 1</h2>
            @if ($currentStep() === 0) {
              <span>+</span>
            } @else {
              <span>-</span>
            }
          </div>
        </ng-template>
        <p>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Commodi velit inventore esse
          totam vel qui mollitia tempora. Corrupti pariatur modi excepturi ducimus? Iusto
          blanditiis, quod praesentium reprehenderit voluptatum culpa incidunt.
        </p>
      </app-step>
      <app-step>
        <ng-template #header>
          <h2 class="font-bold">Header del paso 2</h2>
        </ng-template>
        Soy el paso 2
      </app-step>
      <ng-template #buttons let-stepper>
        <div class="flex justify-between w-full p-4 bg-slate-100 rounded-b-lg border-t">
          <button
            class="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
            (click)="stepper.previousStep()"
            [disabled]="stepper.$currentStep() === 0"
          >
            ⬅️ Volver
          </button>

          <span class="font-semibold text-gray-600 self-center">
            Paso {{ stepper.$currentStep() + 1 }} de {{ stepper.$totalSteps() }}
          </span>

          <button
            class="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
            (click)="stepper.nextStep()"
            [disabled]="stepper.$isNextDisabled()"
          >
            @if (stepper.$currentStep() === stepper.$totalSteps() - 1) {
              <button (click)="stepper.submit()">Finalizar Compra 🚀</button>
            } @else {
              <button (click)="stepper.nextStep()">Siguiente</button>
            }
          </button>
        </div>
      </ng-template>
    </app-stepper>
    <router-outlet />
  `,
})
export class App {
  protected readonly title = signal('hexagonal-21-placeholder');

  public $currentStep = signal(0);

  public handleOnComplete($event: any[]): void {
    console.log('¡Proceso completado!', $event);
  }
}

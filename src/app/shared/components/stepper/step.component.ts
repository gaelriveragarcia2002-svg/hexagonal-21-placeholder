import { CommonModule } from '@angular/common';
import { Component, computed, contentChild, inject, input, TemplateRef } from '@angular/core';
import { StepperComponent } from './stepper.component';
@Component({
  selector: 'app-step',
  standalone: true,
  imports: [CommonModule],
  template: `
    @let view = $viewState();
    @let header = $header();

    @if (view !== 'hidden') {
      @if (header) {
        <div id="step-header" (click)="setActive()" class="cursor-pointer">
          <ng-container *ngTemplateOutlet="header"></ng-container>
        </div>
      }

      <div class="expand-container" [class.is-open]="view === 'full'">
        <div class="expand-inner">
          <div class="bg-slate-300 p-4 duration-500 fade-in slide-in-from-top-2">
            <ng-content></ng-content>
          </div>
        </div>
      </div>
    }
  `,
  styles: [
    `
      /* Solo necesitamos este poquito de CSS para el truco de la altura */
      .expand-container {
        display: grid;
        grid-template-rows: 0fr;
        transition: grid-template-rows 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        overflow: hidden;
      }

      .expand-container.is-open {
        grid-template-rows: 1fr;
      }

      .expand-inner {
        min-height: 0;
      }
    `,
  ],
})
export class StepComponent {
  // * Inyeccion de dependencias.
  private readonly _stepperComponent = inject(StepperComponent);

  // * Binding del componente.
  public $isValid = input(true, { alias: 'isValid' });

  // * Obtenemos el displayMode directamente del padre
  public $displayMode = computed(() => this._stepperComponent.$displayMode());

  // * Calculamos nuestro propio índice buscando en la lista del padre
  private $index = computed(() => this._stepperComponent.$steps().indexOf(this));

  // * Adiós effect(): Ahora el estado activo se deriva matemáticamente
  public $isActive = computed(() => this._stepperComponent.$currentStep() === this.$index());
  public $viewState = computed(() => {
    const isActive = this.$isActive();
    const mode = this.$displayMode();

    if (mode === 'single') {
      return isActive ? 'full' : 'hidden';
    }
    return isActive ? 'full' : 'preview';
  });

  // * Atributos de referencia.
  public $header = contentChild<TemplateRef<any>>('header');

  // * Metodos del componente.
  public setActive(): void {
    // Le delegamos la acción al padre en lugar de mutarlo a la fuerza
    this._stepperComponent.setActiveStep(this);
  }
}

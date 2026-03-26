import {
  Component,
  computed,
  contentChild,
  contentChildren,
  effect,
  input,
  model,
  output,
  signal,
  TemplateRef,
} from '@angular/core';
import { StepComponent } from './step.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stepper',
  imports: [CommonModule],
  template: `
    <div class="stepper">
      <div id="stepper-content">
        <ng-content></ng-content>
      </div>
      <div id="stepper-buttons" class="mt-4">
        @if ($buttonsTemplate()) {
          <ng-container
            *ngTemplateOutlet="$buttonsTemplate()!; context: { $implicit: this }"
          ></ng-container>
        }
      </div>
    </div>
  `,
})
export class StepperComponent {
  // * Content del componente.
  public $steps = contentChildren(StepComponent);
  public $buttonsTemplate = contentChild<TemplateRef<any>>('buttons');

  // * Binding del componente.
  public $displayMode = input<'single' | 'preview-all'>('single', { alias: 'displayMode' });
  public $onComplete = output<any[]>({ alias: 'onComplete' });

  // * Atributos del componente.
  public $currentStepObject = computed(() => this.$steps()[this.$currentStep()]);
  public $currentStep = model(0, { alias: 'currentStep' });
  public $totalSteps = computed(() => this.$steps().length);
  public $isNextDisabled = computed(() => {
    const current = this.$currentStepObject();
    // Se deshabilita si es el último paso O si el componente actual reporta que es inválido
    return current && !current.$isValid();
  });

  // * Metodos del componente.
  public nextStep(): void {
    if (this.$currentStep() < this.$totalSteps() - 1) {
      this.$currentStep.set(this.$currentStep() + 1);
    }
  }
  public previousStep(): void {
    if (this.$currentStep() > 0) {
      this.$currentStep.set(this.$currentStep() - 1);
    }
  }

  public submit(): void {
    const results = this.$steps().map((step) => ({
      index: this.$steps().indexOf(step),
      data: step, // O extraer datos específicos de cada paso
    }));
    this.$onComplete.emit(results);
  }

  // * Metodos auxiliares.
  public setActiveStep(step: StepComponent): void {
    const index = this.$steps().indexOf(step);
    this.$currentStep.set(index);
  }

  static ngTemplateContextGuard(
    component: StepperComponent,
    context: any,
  ): context is { $implicit: StepperComponent } {
    return true;
  }
}

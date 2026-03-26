import { inject, Injectable, signal } from "@angular/core";
import { AuthUser } from "../domain/models/auth.model";
import { AuthRepository } from "../domain/ports/auth.repository";

@Injectable({
    providedIn: 'root'
})
export class AuthStore {

    // * Inyeccion de dependencias.
    private readonly _authRepository = inject(AuthRepository);

    // * Atributos del servicio.
    private _currentUser = signal<AuthUser | null>(null);

    // * Atributos publicos del servicio.
    public readonly $currentUser = this._currentUser.asReadonly();

    // * Metodos del servicio.
}
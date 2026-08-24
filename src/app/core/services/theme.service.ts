import { Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectPrimaryColour } from '../../store/tenant/tenant.store';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  constructor(private store: Store) {
    this.store.select(selectPrimaryColour).subscribe(colour => {
      document.documentElement.style.setProperty('--primary-colour', colour);
    });
  }
}

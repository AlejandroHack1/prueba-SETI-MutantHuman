import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-mutant',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './mutant.html'
})
export class MutantComponent {

  dnaInput: string = '';
  result: boolean | null = null;

  isMutant(dna: string[]): boolean {
    const n = dna.length;
    let count = 0;

    const get = (i: number, j: number) =>
      i >= 0 && i < n && j >= 0 && j < n ? dna[i][j] : null;

    const check = (i: number, j: number, di: number, dj: number) => {
      const char = get(i, j);
      if (!char) return false;

      for (let k = 1; k < 4; k++) {
        if (get(i + di * k, j + dj * k) !== char) return false;
      }
      return true;
    };

    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {

        if (check(i, j, 0, 1)) count++;
        if (check(i, j, 1, 0)) count++;
        if (check(i, j, 1, 1)) count++;
        if (check(i, j, 1, -1)) count++;

        if (count > 1) return true;
      }
    }

    return false;
  }

  validate() {
    const dnaArray = this.dnaInput.split('\n').map(x => x.trim().toUpperCase());
    this.result = this.isMutant(dnaArray);
  }
}
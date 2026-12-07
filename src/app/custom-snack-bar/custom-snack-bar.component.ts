import {Component, inject} from '@angular/core';
import {MatButton} from '@angular/material/button';
import {MAT_SNACK_BAR_DATA} from '@angular/material/snack-bar';

@Component({
  selector: 'app-custom-snack-bar',
  imports: [
    MatButton
  ],
  templateUrl: './custom-snack-bar.component.html',
  styleUrl: './custom-snack-bar.component.less'
})
export class CustomSnackBarComponent {

  data = inject<{
    message: string,
    primaryText: string,
    secondaryText: string,
    onPrimary: () => {}
    onSecondary: () => {}
  }>(MAT_SNACK_BAR_DATA);

  constructor() {
  }

  primary() {
    this.data.onPrimary();
  }

  secondary() {
    this.data.onSecondary();
  }
}

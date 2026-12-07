import {AfterViewInit, Component} from '@angular/core';
import {Router, RouterLink, RouterLinkActive, RouterOutlet} from '@angular/router';
import {KontaktComponent} from "./kontakt/kontakt.component";
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatIconModule} from '@angular/material/icon';
import {MatSidenavModule} from '@angular/material/sidenav';
import {MatButtonModule} from '@angular/material/button';
import {MatListModule} from '@angular/material/list';
import {environment} from '../environments/environment';
import {NgIf} from '@angular/common';
import {MatSnackBar} from '@angular/material/snack-bar';
import {CustomSnackBarComponent} from './custom-snack-bar/custom-snack-bar.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink,
    KontaktComponent, MatToolbarModule,
    MatIconModule, MatSidenavModule,
    MatButtonModule, MatSidenavModule,
    MatListModule, RouterLinkActive, NgIf],
  templateUrl: './app.component.html',
  styleUrl: './app.component.less'
})
export class AppComponent implements AfterViewInit {
  title = 'palac-przelazy';
  batch = environment.batch;
  address = environment.address;

  constructor(public router: Router, public snackBar: MatSnackBar) {
  }

  ngAfterViewInit(): void {
    if (localStorage.getItem('consent')) return;

    let ref = this.snackBar.openFromComponent(CustomSnackBarComponent,
      {
        data: {
          message: 'Używamy plików cookie, aby analizować ruch na stronie i ulepszać jej działanie za pomocą Google Analytics',
          primaryText: 'Zgadzam się',
          secondaryText: 'Nie zgadzam się',
          onPrimary: () => {
            localStorage.setItem('consent', "1");
            ref.dismiss();
          },
          onSecondary: () => {
            localStorage.setItem('consent', "0");
            ref.dismiss();
          }
        }
      }
    );
  }
}

import { Component, inject } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs';
import { IonApp, IonRouterOutlet } from '@ionic/angular';
import { NavbarComponent } from './components/navbar/navbar.component';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
    styleUrls: ['./app.component.scss'],
  imports: [IonApp, IonRouterOutlet, NavbarComponent],
})
export class AppComponent {

  private router = inject(Router);

  showNavBar = toSignal(
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      map(event =>
        !event.urlAfterRedirects.startsWith(
          '/case-processing'
        )
      )
    ),
    {
      initialValue: !this.router.url.startsWith(
        '/case-processing'
      )
    }

  )
  constructor() {}
}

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
  private hiddenNavbarRoutes = [
    '/case-processing',
    '/case-details'
  ];

  showNavbar = toSignal(
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      map(event =>
        !this.hiddenNavbarRoutes.some(route =>
          event.urlAfterRedirects.startsWith(route)
        )
      )
    ),
    {
      initialValue: !this.hiddenNavbarRoutes.some(
        route => this.router.url.startsWith(route)
      )
    }

  )
  constructor() {}
}

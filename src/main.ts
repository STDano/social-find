import { enableProdMode } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import {
  RouteReuseStrategy,
  provideRouter,
  withComponentInputBinding,
  withPreloading,
  PreloadAllModules
} from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular';

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';
import { environment } from './environments/environment';

import { initializeApp } from 'firebase/app';
import { 
  getAuth,
  signInAnonymously,
} from 'firebase/auth';

if (environment.production) {
  enableProdMode();
}

async function bootstrap() {
  const app = initializeApp(environment.firebaseConfig);

  const auth = getAuth(app);
  try {
    const userCredential = await signInAnonymously(auth);

    console.log('Signed in anonymously with UID:', userCredential.user.uid);

    await bootstrapApplication(AppComponent, {
      providers: [
        { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
        provideIonicAngular({}),
        provideRouter(
          routes,
          withPreloading(PreloadAllModules),
          withComponentInputBinding()
        ),
      ],
    });
  } catch (error) {
    console.error('Error signing in anonymously:', error);
  }
}

bootstrap();

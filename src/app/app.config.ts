import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { provideAuth, getAuth } from '@angular/fire/auth';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes), provideClientHydration(withEventReplay()), provideFirebaseApp(() => initializeApp({ projectId: "csci313-assignment5-aa856", appId: "1:835273975909:web:ed0622177f549b2fab3e8c", storageBucket: "csci313-assignment5-aa856.firebasestorage.app", apiKey: "AIzaSyDX-2lnZnbh9P1tybDYUKl3miyfXQojw6I", authDomain: "csci313-assignment5-aa856.firebaseapp.com", messagingSenderId: "835273975909", measurementId: "G-CDPW704LLL" })), provideAuth(() => getAuth()), provideFirestore(() => getFirestore()),
    provideAuth(() => getAuth()),
  ]
};

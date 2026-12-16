import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';
import { provideAuth, getAuth } from '@angular/fire/auth';

import { routes } from './app.routes';

const firebaseConfig = {
  apiKey: 'AIzaSyDhWaz1LvKJV7haArvlmGZwHmeF_PTH9Cw',
  authDomain: 'mi-alacena-132ab.firebaseapp.com',
  projectId: 'mi-alacena-132ab',
  storageBucket: 'mi-alacena-132ab.firebasestorage.app',
  messagingSenderId: '1050425905987',
  appId: '1:1050425905987:web:e6c2628406b8fbae21d5f6',
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideFirebaseApp(() => initializeApp(firebaseConfig)),
    provideFirestore(() => getFirestore()),
    provideAuth(() => getAuth()),
  ],
};

import { Injectable } from '@angular/core';
import { GoogleSignIn, SignInResult } from '@capawesome/capacitor-google-sign-in';
import { Capacitor } from '@capacitor/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  public currentUser: SignInResult | null = null;

  constructor() {
    this.initializeGoogleAuth();
  }

  private getPlatform(): string {
    return Capacitor.getPlatform();
  }

  private async initializeGoogleAuth() {
    // The Web Client ID is strictly required across ALL platforms (Android, iOS, Web)
    // to act as the server audience for token exchange.
    await GoogleSignIn.initialize({
      clientId: environment.google.webClientId,
      redirectUrl: environment.google.redirectUrl,
      scopes: environment.google.scopes
    });

    if (this.getPlatform() === 'web') {
      this.handleWebRedirect();
    }
  }

  private async handleWebRedirect() {
    try {
      const result = await GoogleSignIn.handleRedirectCallback();
      if (result) {
        this.currentUser = result;
        console.log('Web Redirect Auth Payload:', this.currentUser);
      }
    } catch (error: any) {
      // Silently discard the expected "No ID token" error on standard page loads.
      // This ensures a pristine developer console during your demonstration.
      console.log(error);
      if (error?.message && !error.message.includes('No ID token found in the URL')) {
        console.error('Google Web Auth Redirect Error:', error);
      }
    }
  }

  public async signIn() {
    try {
      // Injecting a nonce is a non-negotiable security measure to prevent replay attacks.
      const nonce = Math.random().toString(36).substring(2, 15);
      this.currentUser = await GoogleSignIn.signIn({ nonce });

      console.log('Native Auth Payload:', this.currentUser);
      return this.currentUser;
    } catch (error) {
      console.error('Sign In Failed:', error);
      throw error;
    }
  }

  public async signOut() {
    await GoogleSignIn.signOut();
    this.currentUser = null;
  }
}

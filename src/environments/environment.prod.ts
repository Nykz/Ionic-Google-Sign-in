export const environment = {
  production: true,
  google: {
    webClientId: '',
    redirectUrl: 'http://localhost:8100', // Mandatory for Web redirect flow
    scopes: ['https://www.googleapis.com/auth/userinfo.profile'], // Triggers authorization alongside authentication
    androidClientId: '',
    iosClientId: ''
  }
};

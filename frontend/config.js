// This will be filled after you create Azure AD B2C app
const msalConfig = {
  auth: {
    clientId: "YOUR_AZURE_AD_B2C_CLIENT_ID",        // from Azure AD B2C app
    authority: "https://YOUR_TENANT.b2clogin.com/YOUR_TENANT.onmicrosoft.com/B2C_1_SignInSignUp",
    knownAuthorities: ["YOUR_TENANT.b2clogin.com"],
    redirectUri: "http://localhost:8080",           // local dev URL
  },
  cache: {
    cacheLocation: "sessionStorage",
    storeAuthStateInCookie: false,
  },
};

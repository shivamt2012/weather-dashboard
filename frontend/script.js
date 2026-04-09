let msalInstance = null;
let isAuthenticated = false;

async function initMsal() {
  msalInstance = new msal.PublicClientApplication(msalConfig);
  const accounts = msalInstance.getAllAccounts();
  isAuthenticated = accounts.length > 0;

  if (isAuthenticated) {
    showApp();
  } else {
    showSignIn();
  }
}

function showSignIn() {
  document.getElementById("auth-container").style.display = "block";
  document.getElementById("app").style.display = "none";
}

function showApp() {
  document.getElementById("auth-container").style.display = "none";
  document.getElementById("app").style.display = "block";
}

document.getElementById("signin").addEventListener("click", async () => {
  try {
    await msalInstance.loginPopup({
      scopes: ["openid"],
    });
    isAuthenticated = true;
    showApp();
  } catch (error) {
    console.error("Login failed", error);
  }
});

document.getElementById("signout").addEventListener("click", async () => {
  try {
    await msalInstance.logoutPopup();
    isAuthenticated = false;
    showSignIn();
  } catch (error) {
    console.error("Logout failed", error);
  }
});

// Placeholder: call your Azure Function API later
document.getElementById("get-weather").addEventListener("click", async () => {
  const city = document.getElementById("city").value;
  const response = await fetch(`/api/weather?location=${city}`);
  const data = await response.json();
  document.getElementById("output").innerText = JSON.stringify(data, null, 2);
});

initMsal();

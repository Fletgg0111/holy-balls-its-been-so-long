function openModal() {
  document.getElementById("signupModal").style.display = "block";
}
function closeModal() {
  document.getElementById("signupModal").style.display = "none";
}

function openContact() {
  document.getElementById("contactModal").style.display = "block";
  document.getElementById("mobileMenu").classList.remove("show");
}
function closeContact() {
  document.getElementById("contactModal").style.display = "none";
}

function openDevelopers() {
  document.getElementById("developersModal").style.display = "block";
}
function closeDevelopers() {
  document.getElementById("developersModal").style.display = "none";
}

function openProducts() {
  document.getElementById("productsModal").style.display = "block";
}
function closeProducts() {
  document.getElementById("productsModal").style.display = "none";
}

function openCompany() {
  document.getElementById("companyModal").style.display = "block";
}
function closeCompany() {
  document.getElementById("companyModal").style.display = "none";
}

function openPricing() {
  document.getElementById("pricingModal").style.display = "block";
}
function closePricing() {
  document.getElementById("pricingModal").style.display = "none";
}

function openSupport() {
  document.getElementById("supportModal").style.display = "block";
}
function closeSupport() {
  document.getElementById("supportModal").style.display = "none";
}

window.onclick = function (event) {
  let signupModal = document.getElementById("signupModal");
  let contactModal = document.getElementById("contactModal");
  let developersModal = document.getElementById("developersModal");
  let productsModal = document.getElementById("productsModal");
  let companyModal = document.getElementById("companyModal");
  let pricingModal = document.getElementById("pricingModal");
  let supportModal = document.getElementById("supportModal");

  if (event.target == signupModal) {
    signupModal.style.display = "none";
  }
  if (event.target == contactModal) {
    contactModal.style.display = "none";
  }
  if (event.target == developersModal) {
    developersModal.style.display = "none";
  }
  if (event.target == productsModal) {
    productsModal.style.display = "none";
  }
  if (event.target == companyModal) {
    companyModal.style.display = "none";
  }
  if (event.target == pricingModal) {
    pricingModal.style.display = "none";
  }
  if (event.target == supportModal) {
    supportModal.style.display = "none";
  }
};
 //67 Zahar
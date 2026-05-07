

function openModal(id) {
  document.getElementById(id).style.display = "flex";
}

function closeModal(id) {
  document.getElementById(id).style.display = "none";
}


function closeContactModal() {
  closeModal("contactModal");
}

window.onclick = function (e) {
  document.querySelectorAll(".modal").forEach((modal) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });
};
 //Захар всьоооооооооооооооооооооо я всьо зробиввв урааа 
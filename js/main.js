
let contacts = [];
let savedContacts = localStorage.getItem("contacts");

if (savedContacts) {
    contacts = JSON.parse(savedContacts);
}

let rowData = document.getElementById("rowData");
let searchInput = document.getElementById("searchInput");

let favoritesCount = document.getElementById("favoritesCount");
let emergencyCount = document.getElementById("emergencyCount");
let totalContacts = document.getElementById("totalContacts");

let favoritesList = document.getElementById("favoritesList");
let emergencyList = document.getElementById("emergencyList");
let updateContactBtn = document.getElementById("updateContactBtn");
let contactModal = document.getElementById("addContactModal");
let modalTitle = document.getElementById("addContactModalLabel");

let editingContactId = null;

function displayContacts(contactsToDisplay = contacts) {
    let cartona = "";

    contactsToDisplay.forEach(function(contact) {

        cartona += `
            <div class="col-md-6">
                <div class="contact-card" data-id="${contact.id}">

                    <div class="contact-header">
                        <div class="contact-avatar bg-danger">
                            ${contact.name.split(" ").map(word => word[0]).join("").slice(0, 2).toUpperCase()}
                        </div>

                        <div class="contact-info">
                            <h4>${contact.name}</h4>
                        </div>
                    </div>

                    <div class="contact-details">

                        <div class="contact-detail phone">
                            <i class="fas fa-phone"></i>
                            <span>${contact.phone}</span>
                        </div>

                        <div class="contact-detail email">
                            <i class="fas fa-envelope"></i>
                            <span>${contact.email}</span>
                        </div>

                        <div class="contact-detail address">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>${contact.address}</span>
                        </div>

                    </div>

                    <div class="contact-tags">
                        <span class="tag other">${contact.group}</span>
                    </div>

                    <div class="contact-actions">

                        <button class="contact-action call" title="Call">
                            <i class="fas fa-phone"></i>
                        </button>

                        <button class="contact-action email" title="Email">
                            <i class="fas fa-envelope"></i>
                        </button>

                        <button class="contact-action favorite" title="Favorite">
                            <i class="${contact.isFavorite ? 'fas' : 'far'} fa-star"></i>
                        </button>

                        <button class="contact-action emergency" title="Emergency">
                            <i class="${contact.isEmergency ? 'fas' : 'far'} fa-heart"></i>
                        </button>

                        <button class="contact-action edit" title="Edit">
                            <i class="fas fa-edit"></i>
                        </button>

                        <button class="contact-action delete" title="Delete">
                            <i class="fas fa-trash"></i>
                        </button>

                    </div>

                </div>
            </div>
        `;
    });

    if (contactsToDisplay.length === 0) {
    cartona = `
        <div class="col-12 text-center py-5">
            <h4>No Contacts Found</h4>
            <p class="text-muted">Try searching with another name or number.</p>
        </div>
    `;
    }

    rowData.innerHTML = cartona;
    totalContacts.innerHTML = contacts.length;
    updateSidebar();
}
// =====================================sidebar
function updateSidebar() {

    let favoriteContacts = contacts.filter(function(contact) {
        return contact.isFavorite === true;
    });

    let emergencyContacts = contacts.filter(function(contact) {
        return contact.isEmergency === true;
    });
// ======================fav icon
    favoritesCount.innerHTML = favoriteContacts.length;
    emergencyCount.innerHTML = emergencyContacts.length;
    favoritesList.innerHTML = "";

favoriteContacts.forEach(function(contact) {
    favoritesList.innerHTML += `
        <div class="sidebar-contact-card">
            <div class="sidebar-contact-avatar">
                ${contact.name.charAt(0).toUpperCase()}
            </div>

            <div class="sidebar-contact-info">
                <h5>${contact.name}</h5>
                <p>${contact.phone}</p>
            </div>
        </div>
    `;
});
// ===================================delete icon
emergencyList.innerHTML = "";

emergencyContacts.forEach(function(contact) {
    emergencyList.innerHTML += `
        <div class="sidebar-contact-card">
            <div class="sidebar-contact-avatar">
                ${contact.name.charAt(0).toUpperCase()}
            </div>

            <div class="sidebar-contact-info">
                <h5>${contact.name}</h5>
                <p>${contact.phone}</p>
            </div>
        </div>
    `;
});
}
// ============================================delete btn
function deleteContact(id) {
contacts = contacts.filter(function(contact) {
        return contact.id !== id;
  });
  localStorage.setItem("contacts", JSON.stringify(contacts));
    displayContacts();
}
displayContacts();

let fullNameInput = document.getElementById("fullName");
let phoneInput = document.getElementById("phoneNumber");
let emailInput = document.getElementById("emailAddress");
let addressInput = document.getElementById("address");
let groupInput = document.getElementById("group");
let notesInput = document.getElementById("notes");
let favoriteInput = document.getElementById("isFavorite");
let emergencyInput = document.getElementById("isEmergency");
let photoInput = document.getElementById("photoInput");

let saveContactBtn = document.getElementById("saveContactBtn");
// ==================================> event
saveContactBtn.addEventListener("click", function() {
    let contactName = fullNameInput.value;
    let contactPhone = phoneInput.value;
    let contactEmail = emailInput.value;
    let contactAddress = addressInput.value;
    let contactGroup = groupInput.value;
    let contactNotes = notesInput.value;
    let contactFavorite = favoriteInput.checked;
    let contactEmergency = emergencyInput.checked;
    let contactPhoto = photoInput.files[0];
    let reader = new FileReader();

    if (contactName.trim() === "") {
        return;
    }

    let newContact = {
        id: Date.now(),
        name: contactName,
        phone: contactPhone,
        email: contactEmail,
        address: contactAddress,
        group: contactGroup,
        notes: contactNotes,
        isFavorite: contactFavorite,
        isEmergency: contactEmergency,
        photo: ""
    };
    if (contactPhoto) {

      reader.onload = function() {
      newContact.photo = reader.result;
      contacts.push(newContact);
      localStorage.setItem("contacts", JSON.stringify(contacts));
      displayContacts();
      };
      reader.readAsDataURL(contactPhoto);
    } else {
      contacts.push(newContact);
      localStorage.setItem("contacts", JSON.stringify(contacts));
      displayContacts();
    }

    fullNameInput.value = "";
    phoneInput.value = "";
    emailInput.value = "";
    addressInput.value = "";
    groupInput.value = "";
    notesInput.value = "";
    favoriteInput.checked = false;
    emergencyInput.checked = false;

    console.log(contacts);
    console.log(contactAddress);
});
// =================btns
rowData.addEventListener("click", function(e) {

    let favoriteBtn = e.target.closest(".favorite");
    let emergencyBtn = e.target.closest(".emergency");

    let clickedBtn = favoriteBtn || emergencyBtn;

    if (clickedBtn) {

        let contactCard = clickedBtn.closest(".contact-card");
        let contactId = contactCard.getAttribute("data-id");

        let selectedContact = contacts.find(function(contact) {
            return String(contact.id) === contactId;
        });

        if (favoriteBtn) {
            selectedContact.isFavorite = !selectedContact.isFavorite;
        }

        if (emergencyBtn) {
            selectedContact.isEmergency = !selectedContact.isEmergency;
        }

        localStorage.setItem("contacts", JSON.stringify(contacts));

        displayContacts();
    }
    let deleteBtn = e.target.closest(".delete");
// delete btn
if (deleteBtn) {

    let contactCard = deleteBtn.closest(".contact-card");
    let contactId = contactCard.getAttribute("data-id");

    let selectedContact = contacts.find(function(contact) {
        return String(contact.id) === contactId;
    });

    Swal.fire({
        title: "Delete Contact?",
        text: `Are you sure you want to delete ${selectedContact.name}? This action cannot be undone.`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#6c757d",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "Cancel"
    }).then(function(result) {

        if (result.isConfirmed) {
            deleteContact(Number(contactId));
        }

    });
}
// edit btn
let editBtn = e.target.closest(".edit");

if (editBtn) {

    let contactCard = editBtn.closest(".contact-card");
    let contactId = contactCard.getAttribute("data-id");

    let selectedContact = contacts.find(function(contact) {
        return String(contact.id) === contactId;
    });
    if (!selectedContact) return;

    editingContactId = selectedContact.id;

    fullNameInput.value = selectedContact.name;
    phoneInput.value = selectedContact.phone;
    emailInput.value = selectedContact.email;
    addressInput.value = selectedContact.address;
    groupInput.value = selectedContact.group;
    notesInput.value = selectedContact.notes;

    favoriteInput.checked = selectedContact.isFavorite;
    emergencyInput.checked = selectedContact.isEmergency;

    saveContactBtn.classList.add("d-none");
    updateContactBtn.classList.remove("d-none");

    modalTitle.innerHTML = "Edit Contact";

    let modal = bootstrap.Modal.getOrCreateInstance(contactModal);
    modal.show();
}

});
// =======================update Contact Btn
updateContactBtn.addEventListener("click", function() {

    let selectedContact = contacts.find(function(contact) {
        return contact.id === editingContactId;
    });

    if (!selectedContact) return;
    selectedContact.name = fullNameInput.value;
    selectedContact.phone = phoneInput.value;
    selectedContact.email = emailInput.value;
    selectedContact.address = addressInput.value;
    selectedContact.group = groupInput.value;
    selectedContact.notes = notesInput.value;

    selectedContact.isFavorite = favoriteInput.checked;
    selectedContact.isEmergency = emergencyInput.checked;

    localStorage.setItem("contacts", JSON.stringify(contacts));

    displayContacts();
    bootstrap.Modal.getOrCreateInstance(contactModal).hide();

    saveContactBtn.classList.remove("d-none");
    updateContactBtn.classList.add("d-none");

    modalTitle.innerHTML = "Add New Contact";

    editingContactId = null;
});
// ======================================search Input
searchInput.addEventListener("input", function() {

    let searchValue = searchInput.value.toLowerCase();
    let filteredContacts = contacts.filter(function(contact) {

        return contact.name.toLowerCase().includes(searchValue) ||
               contact.phone.includes(searchValue) ||
               contact.email.toLowerCase().includes(searchValue);

    });

    displayContacts(filteredContacts);

});
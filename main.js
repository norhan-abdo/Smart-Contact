
var fullNameInput = document.getElementById('fullName')
var phoneNumberInput = document.getElementById('phoneNumber')
var emailInput = document.getElementById('emailAddress')
var addressInput = document.getElementById('address')
var groupInput = document.getElementById('group')
var notesInput = document.getElementById('notes')
var isFavInput = document.getElementById('favorite')
var isEmergeInput = document.getElementById('emergency')
var totalContacts = document.getElementById('totalContacts')
var contactArr;
var addBtn = document.getElementById('addBtn')
var updateBtn = document.getElementById('updateBtn')
var searchInput = document.getElementById('searchInput')
var updatedIndex;

var nameError = document.getElementById("nameError");
var emailError = document.getElementById("emailError");
var phoneError = document.getElementById("phoneError");

/********* check if there contact or contacts is empty ********/
var localStorageData = JSON.parse(localStorage.getItem("contacts"))
if (localStorageData != null) {
    contactArr = localStorageData;
    displayContact(contactArr);
    getNumberOfTotalContacts()
}
else {

    contactArr = [];
}
function getNumberOfTotalContacts() {

    totalContacts.innerHTML = contactArr.length
}

function addContact() {

    var fullNameValue = fullNameInput.value
    var phoneNumberValue = phoneNumberInput.value
    var emailValue = emailInput.value
    var addressValue = addressInput.value
    var groupValue = groupInput.value
    var notesValue = notesInput.value
    var isFavValue = isFavInput.checked
    var isEmergeValue = isEmergeInput.checked

    var contact = {

        fullName: fullNameValue,
        phoneNumber: phoneNumberValue,
        email: emailValue,
        address: addressValue,
        group: groupValue,
        notes: notesValue,
        isFav: isFavValue,
        isEmerge: isEmergeValue

    };
    //  name validation &  required
    if (fullNameInput.value.trim() === "") {
        showSwal("Missing Name", "Please enter your name. This field is required.");
        return;
    }
    if (fullNameInput.value.length < 2) {
        showSwal("Invalid Name", "Name must be at least 2 letters.");
        return;
    }

    //  mobile validation &  required
    if (phoneNumberInput.value.trim() === "") {
        showSwal("Missing Phone", "Please enter your phone number. This field is required.");
        return;
    }
    var egyptPhoneRegex = /^01[0125][0-9]{8}$/;
    if (!egyptPhoneRegex.test(phoneNumberInput.value)) {
        showSwal("Invalid Phone", "Please enter a valid Egyptian phone number.");
        return;
    }

    //  email validation & not required
    if (emailInput.value.trim() !== "") {
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value)) {
            showSwal("Invalid Email", "Please enter a valid email address.");
            return;
        }
    }

    if (duplicatePhoneNumber(phoneNumberInput.value) != -1) {

        Swal.fire({
            icon: "error",
            title: "Duplicate Phone Number",
            text: `A contact with this phone number already exists: ` + duplicatePhoneNumber(phoneNumberInput.value)
        });

        return;
    }

    // if all inputs is valid
    contactArr.push(contact)
    localStorage.setItem("contacts", JSON.stringify(contactArr))
    displayContact(contactArr);
    getNumberOfTotalContacts()
    hideModalForm();
    addedSccessfullyAlert();
    resetForm();


}

function resetForm() {

    fullNameInput.value = null;
    phoneNumberInput.value = null;
    emailInput.value = null;
    addressInput.value = null;
    groupInput.value = null;
    notesInput.value = null;
    isFavInput.checked = false;
    isEmergeInput.checked = false;
}



function displayContact(contacts) {
    var contactBoxes = "";
    for (i = 0; i < contacts.length; i++) {

        contactBoxes += `<div class="col-sm-12 col-md-6">
                            <div class=" contact-item">
                                <div class="contact-item-top">
                                    <div class="d-flex gap-2">
                                        <div class="contact-img position-relative">
                                            <img src="images/imgi_1_avatar-4.jpg" alt="" class="w-100">
                                            ${contacts[i].isFav ? `<span id="favIcon"
                                                class="position-absolute rounded-circle border border-light border-2 ">
                                                <i class="fa-solid fa-star"></i> </span>` : ""}
                                            ${contacts[i].isEmerge ? `<span id="emergeIcon"
                                                class="position-absolute rounded-circle border border-light border-2 ">
                                                <i class="fa-solid fa-heart-pulse"></i></span>` : ""}
                                        </div>
                                        <div>
                                            <h3>${contacts[i].fullName}</h3>
                                            <div class="d-flex gap-2">
                                                <span
                                                    class="contact-icon1 d-flex justify-content-center align-items-center"><i
                                                        class="fa-solid fa-phone"></i></span>
                                                <p class="contact-number">${contacts[i].phoneNumber}</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="d-flex gap-2 mt-1">
                                        <span class="contact-icon2 d-flex justify-content-center align-items-center"
                                            style="color: #7f22fe; background-color: #ede9fe;">
                                            <i class="fa-solid fa-envelope"></i></span>
                                        <p class="contact-number">${contacts[i].email}</p>
                                    </div>
                                    <div class="d-flex gap-2">
                                        <span class="contact-icon2 d-flex justify-content-center align-items-center"
                                            style="background-color: #d0fae5;color: #009966;">
                                            <i class="fa-solid fa-location-dot"></i>
                                        </span>
                                        <p class="contact-number">${contacts[i].address}</p>
                                    </div>
                                    <div>
                                        <span class="badge text-11"
                                            style="background-color: #f3e8ff; color: #8200db;">${contacts[i].group}</span>
                                     ${contacts[i].isEmerge ? `   <span class="badge text-11 " id="emerge" style="background-color: #FFF1F2; color: #eb0040;">
                                            <i class="fa-solid fa-heart-pulse"></i>
                                            Emergency</span>` : ''}

                                    </div>
                                </div>

                                <div class="contact-item-footer d-flex justify-content-between">

                                    <div class="d-flex">
                                        <a title="Call" href="tel:${contacts[i].phoneNumber}"
                                            class="btn me-1 btn-footer-icon d-flex justify-content-center align-items-center btn-call-hover"
                                            style="color: #009966; background-color: #ecfdf5; transition: 0.3s;"><i
                                                class="fa-solid fa-phone"></i></a>
                                        <a title="Email" 
                                            class="btn btn-footer-icon d-flex justify-content-center align-items-center btn-mail-hover"
                                            style="color: #7f22fe; background-color: #fffbeb; transition: 0.3s;">
                                            <i class="fa-solid fa-envelope"></i></a>
                                    </div>
                                    <div class="icons-footer-right">

                                        ${contacts[i].isFav ? `<button title="Favorite" class="btn fav-btn-true"><i class="fa-solid fa-star" onclick="favoriteToggle(${i})"></i></button>` : `<button title="Favorite"  class="btn fav-btn-false"><i class="fa-regular fa-star" onclick="favoriteToggle(${i})"></i></button>`}
                                        ${contacts[i].isEmerge ? `<button title="Emergency" class="btn emerge-btn-true"> <i class="fa-solid fa-heart-pulse" onclick="emergeToggle(${i})"></i>
                                        </button>` : `<button title="Emergency" class="btn emerge-btn-false"> <i class="fa-regular fa-heart" onclick="emergeToggle(${i})"></i>
                                        </button>`}

                                        <button title="Edit" class="btn edit-btn"><i class="fa-solid fa-pen" onclick="setFormForUpdate(${i})"></i></button>
                                        <button title="Delete" class="btn delete-btn"><i class="fa-solid fa-trash" onclick="deletConfirmationAlert(${i})"></i></button>
                                    </div>
                                </div>
                            </div>
                        </div>`

    }


    document.getElementById('contactsRow').innerHTML = contactBoxes;
    getNumberOfFavorieContacts();
    getNumberOfEmergeContacts();
}


function deleteContact(contactIndex) {

    contactArr.splice(contactIndex, 1);
    displayContact(contactArr);
    getNumberOfTotalContacts()
    localStorage.setItem("contacts", JSON.stringify(contactArr))
}

/************* Alert When contact Added sccessfully **************/

function addedSccessfullyAlert() {

    Swal.fire({
        title: "Added!",
        text: "Contact has been added sccessfully!",
        icon: "success"
    });
}
/************* hide Modal Form after Added contact  **************/

function hideModalForm() {

    var modal = document.getElementById("exampleModal");
    var modalInstance = bootstrap.Modal.getInstance(modal);
    modalInstance.hide();
}
/************* show Modal Form after click on update button  **************/

function showModalForm() {

    var modal = document.getElementById("exampleModal");
    var modalInstance = new bootstrap.Modal(modal);
    modalInstance.show();
}

/************* Alert When delete contact & confirm delet ****************/

function deletConfirmationAlert(contactIndex) {

    Swal.fire({
        title: "Delete Contact?",
        text: "Are you sure you want to delete " + contactArr[contactIndex].fullName + "? This action cannot be undone.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#C62222",
        cancelButtonColor: "#949597",
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {
        if (result.isConfirmed) {

            deleteContact(contactIndex)

            Swal.fire({
                title: "Deleted!",
                text: "Your contact has been deleted scessfully.",
                icon: "success"
            });
        }
    });
}

/************* set form for update function ****************/
function setFormForUpdate(contactIndex) {
    updatedIndex = contactIndex;
    showModalForm();
    addBtn.classList.add('d-none')
    updateBtn.classList.remove('d-none')
    fullNameInput.value = contactArr[contactIndex].fullName;
    phoneNumberInput.value = contactArr[contactIndex].phoneNumber;
    emailInput.value = contactArr[contactIndex].email;
    addressInput.value = contactArr[contactIndex].address;
    groupInput.value = contactArr[contactIndex].group;
    notesInput.value = contactArr[contactIndex].notes;
    isFavInput.checked = contactArr[contactIndex].isFav;
    isEmergeInput.checked = contactArr[contactIndex].isEmerge;

}
/************* Alert When contact updated sccessfully **************/

function updateSccessfullyAlert() {

    Swal.fire({
        title: "Updated!",
        text: "Contact has been updated sccessfully!",
        icon: "success"
    });
}

function updateContact() {

    contactArr[updatedIndex].fullName = fullNameInput.value
    contactArr[updatedIndex].phoneNumber = phoneNumberInput.value
    contactArr[updatedIndex].email = emailInput.value
    contactArr[updatedIndex].address = addressInput.value
    contactArr[updatedIndex].group = groupInput.value
    contactArr[updatedIndex].notes = notesInput.value
    contactArr[updatedIndex].isFav = isFavInput.checked
    contactArr[updatedIndex].isEmerge = isEmergeInput.checked


    //  name validation &  required
    if (fullNameInput.value.trim() === "") {
        showSwal("Missing Name", "Please enter your name. This field is required.");
        return;
    }
    if (fullNameInput.value.length < 2) {
        showSwal("Invalid Name", "Name must be at least 2 letters.");
        return;
    }

    //  mobile validation &  required
    if (phoneNumberInput.value.trim() === "") {
        showSwal("Missing Phone", "Please enter your phone number. This field is required.");
        return;
    }
    var egyptPhoneRegex = /^01[0125][0-9]{8}$/;
    if (!egyptPhoneRegex.test(phoneNumberInput.value)) {
        showSwal("Invalid Phone", "Please enter a valid Egyptian phone number.");
        return;
    }

    //  email validation & not required
    if (emailInput.value.trim() !== "") {
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value)) {
            showSwal("Invalid Email", "Please enter a valid email address.");
            return;
        }
    }

    if (duplicatePhoneNumber(phoneNumberInput.value) != -1) {

        Swal.fire({
            icon: "error",
            title: "Duplicate Phone Number",
            text: `A contact with this phone number already exists: ` + duplicatePhoneNumber(phoneNumberInput.value)
        });

        return;
    }

    // if all inputs is valid

    localStorage.setItem("contacts", JSON.stringify(contactArr));
    displayContact(contactArr);
    resetForm();
    hideModalForm();
    updateSccessfullyAlert()
}


/************* Emergency toggle function  ****************/

function emergeToggle(contactIndex) {

    contactArr[contactIndex].isEmerge = !contactArr[contactIndex].isEmerge;
    displayContact(contactArr)
    getNumberOfFavorieContacts()
    getNumberOfEmergeContacts()
    localStorage.setItem("contacts", JSON.stringify(contactArr))

}
/************* Favorite toggle function  ****************/

function favoriteToggle(contactIndex) {

    contactArr[contactIndex].isFav = !contactArr[contactIndex].isFav;
    displayContact(contactArr)
    getNumberOfFavorieContacts()
    localStorage.setItem("contacts", JSON.stringify(contactArr))
}

function getNumberOfFavorieContacts() {
    var favArr = [];
    for (var i = 0; i < contactArr.length; i++) {

        if (contactArr[i].isFav == true) {
            favArr.push(contactArr[i])
        }
    }

    for (var x = 0; x < favArr.length; x++) {


    }
    document.getElementById('favNum').innerHTML = favArr.length

    displayFavContacts(favArr)
}
function getNumberOfEmergeContacts() {
    var emergeArr = [];
    for (var i = 0; i < contactArr.length; i++) {

        if (contactArr[i].isEmerge == true) {
            emergeArr.push(contactArr[i])
        }
    }
    document.getElementById('emergeNum').innerHTML = emergeArr.length
    displayEmergeContacts(emergeArr)
}

function displayFavContacts(favArr) {

    var favElements = "";
    for (var x = 0; x < favArr.length; x++) {
        favElements += `

             <div class="item fav-item  d-flex   align-items-center  justify-content-between w-100 mb-2">
                                    <div class="d-flex align-items-center justify-content-center gap-2">
                                        <div class="icon overflow-hidden rounded-3">
                                            <img src="images/imgi_1_avatar-4.jpg" alt="" class="w-100 ">
                                        </div>
                                        <div>
                                            <h4 class="mb-0">${favArr[x].fullName}</h4>
                                            <p class="m-0">${favArr[x].phoneNumber}</p>
                                        </div>
                                    </div>
                                    <div>
                                        <span
                                            class="contact-icon1 d-flex justify-content-center align-items-center fav-item-icon"><i
                                                class="fa-solid fa-phone"></i></span>
                                    </div>
            </div>
`
    }
    document.getElementById('favContainer').innerHTML = favElements;


}
function displayEmergeContacts(emergeArr) {

    var emergeElements = "";
    for (var x = 0; x < emergeArr.length; x++) {
        emergeElements += `
  <div
                                    class="item emerge-item   d-flex   align-items-center  justify-content-between w-100 mb-2">
                                    <div class="d-flex align-items-center justify-content-center gap-2">
                                        <div class="icon overflow-hidden rounded-3">
                                            <img src="images/imgi_1_avatar-4.jpg" alt="" class="w-100 ">
                                        </div>
                                        <div>
                                            <h4 class="mb-0">${emergeArr[x].fullName}</h4>
                                            <p class="m-0">${emergeArr[x].phoneNumber}</p>
                                        </div>
                                    </div>
                                    <div>
                                        <span
                                            class="contact-icon1 d-flex justify-content-center align-items-center emerge-item-icon"><i
                                                class="fa-solid fa-phone"></i></span>
                                    </div>
                                </div>

`
    }
    document.getElementById('emergeContainer').innerHTML = emergeElements;
}


searchInput.oninput = function () {

    var filteredContacts = contactArr.filter(function (contact) {

        return contact.fullName.includes(searchInput.value) || contact.phoneNumber.includes(searchInput.value) || contact.email.includes(searchInput.value)
    })

    displayContact(filteredContacts)
}



var nameError = document.getElementById("nameError");
var phoneError = document.getElementById("phoneError");
var emailError = document.getElementById("emailError");

function showError(element, message) {
    element.innerHTML = message;
    element.style.color = 'red';
}
function clearError(element) {
    element.innerHTML = '';
}

function showSwal(title, text) {
    Swal.fire({
        title: title,
        html: text,
        icon: 'error',
        iconHtml: '×',
        iconColor: 'red',
        confirmButtonText: 'OK',
        customClass: {
            icon: 'swal-icon'
        }
    });
}

// ********** Validation *************

fullNameInput.addEventListener("input", function () {
    if (fullNameInput.value.trim() === "") {
        showError(nameError, "Name is required");
    } else if (fullNameInput.value.length < 2) {
        showError(nameError, "Name must be at least 2 letters");
    } else {
        clearError(nameError);
    }
});

phoneNumberInput.addEventListener("input", function () {
    var egyptPhoneRegex = /^01[0125][0-9]{8}$/;
    if (phoneNumberInput.value.trim() === "") {
        showError(phoneError, "Phone is required");
    } else if (!egyptPhoneRegex.test(phoneNumberInput.value)) {
        showError(phoneError, "Invalid Egyptian phone number");
    } else {
        clearError(phoneError);
    }
});

emailInput.addEventListener("input", function () {
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailInput.value.trim() !== "" && !emailRegex.test(emailInput.value)) {
        showError(emailError, "Please enter a valid email address");
    } else {
        clearError(emailError);
    }
});

// method to check mob is duplicated or not

function duplicatePhoneNumber(phoneValue) {


    for (var i = 0; i < contactArr.length; i++) {

        if (contactArr[i].phoneNumber === phoneValue) {
            return contactArr[i].fullName;
        }
    }

    return -1;

}

function sayHi() {

    console.log("hi")
}
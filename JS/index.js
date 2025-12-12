var contactForm = document.getElementById("contactForm");
var nav = document.getElementById("nav");
var home = document.getElementById("home");
var contactImageInput = document.getElementById("contactImage");
var FullNameInput = document.getElementById("FullName");
var phoneNumberInput = document.getElementById("phoneNumber");
var emailInput = document.getElementById("email");
var addressInput = document.getElementById("address");
var groupInput = document.getElementById("group");
var notesInput = document.getElementById("notes");
var favoriteInput = document.getElementById("favorite");
var emergencyInput = document.getElementById("emergency");
var searchInput = document.getElementById("searchInput");

var allContactList = [];
var favoriteContactList = [];
var emergencyContactList = [];

if (localStorage.getItem("allContactList")) {
  allContactList = JSON.parse(localStorage.getItem("allContactList"));
  displayAllContacts();
}

if (localStorage.getItem("favoriteContactList")) {
  favoriteContactList = JSON.parse(localStorage.getItem("favoriteContactList"));
  displayFavoriteContacts();
}

if (localStorage.getItem("emergencyContactList")) {
  emergencyContactList = JSON.parse(
    localStorage.getItem("emergencyContactList")
  );
  displayEmergencyContacts();
}

var CurrentIndex = 0;

function addContact() {
  if (
    validateFullName() &&
    validatePhoneNumber() &&
    validateEmail() &&
    validateAddress() &&
    validateNotes()
  ) {
    var contact = {
      contactImage: contactImageInput.value,
      fullName: FullNameInput.value,
      phoneNubmer: phoneNumberInput.value,
      email: emailInput.value,
      address: addressInput.value,
      group: groupInput.value,
      notes: notesInput.value
		};

    allContactList.push(contact);
    localStorage.setItem("allContactList", JSON.stringify(allContactList));
    updateContactCount();
    clearContactForm();
    closeContactForm();
    displayAllContacts();
  }
}

var favIndex = 0;

function addToFavorites(index) {
  favoriteContactList.push(allContactList[index]);
  favIndex = index - favoriteContactList.length - 1;
  localStorage.setItem(
    "favoriteContactList",
    JSON.stringify(favoriteContactList)
  );
  document.getElementById(`addToFavoriteBtn${index}`).classList.add("d-none");
  document.getElementById(`removeFromFavoritesBtn${index}`).classList.remove("d-none");
  displayFavoriteContacts();
  updateContactCount();
}

function removeFromFavorites(index) {
  favoriteContactList.splice(favIndex, 1);
  localStorage.setItem(
    "favoriteContactList",
    JSON.stringify(favoriteContactList)
  );
  document
    .getElementById(`removeFromFavoritesBtn${index}`)
    .classList.add("d-none");
  document
    .getElementById(`addToFavoriteBtn${index}`)
    .classList.remove("d-none");
  displayFavoriteContacts();
  updateContactCount();
}

var emerIndex = 0;

function addToEmergency(index) {
  emergencyContactList.push(allContactList[index]);
  emerIndex = index - emergencyContactList.length - 1;
  localStorage.setItem(
    "emergencyContactList",
    JSON.stringify(emergencyContactList)
  );
  displayEmergencyContacts();
  updateContactCount();
  document.getElementById(`addToEmergencyBtn${index}`).classList.add("d-none");
  document
    .getElementById(`removeFromEmergencyBtn${index}`)
    .classList.remove("d-none");
  document.getElementById(`emergencyBadge${index}`).classList.remove("d-none");
}

function removeFromEmergency(index) {
  emergencyContactList.splice(emerIndex, 1);
  localStorage.setItem(
    "emergencyContactList",
    JSON.stringify(emergencyContactList)
  );
  displayEmergencyContacts();
  updateContactCount();
  document
    .getElementById(`addToEmergencyBtn${index}`)
    .classList.remove("d-none");
  document
    .getElementById(`removeFromEmergencyBtn${index}`)
    .classList.add("d-none");
  document.getElementById(`emergencyBadge${index}`).classList.add("d-none");
}

function displayAllContacts() {
  var noContactFoundMsg = `<div class="d-flex align-items-center flex-column p-5">
		<div class="xxl-square-rounded d-flex justify-content-center align-items-center bg-gray-20 mb-1">
			<i class="fa-solid fa-contact-book text-gray fa-2xl"></i>
		</div>
		<p class="mb-1 fw-medium">No contacts found</p>
		<p class="mb-0 fs-sm text-gray fw-medium">Click "Add Contact" to get started</p>
	</div>`;

  if (allContactList.length === 0) {
    document.getElementById("contactsContainer").innerHTML = noContactFoundMsg;
  } else {
    var term = searchInput.value;
    var allcontacts = ``;

    for (var i = 0; i < allContactList.length; i++) {
      if (
        allContactList[i].fullName.toLowerCase().includes(term.toLowerCase()) ||
        allContactList[i].email.toLowerCase().includes(term.toLowerCase()) ||
        allContactList[i].phoneNubmer.includes(term)
      ) {
        allcontacts += `
				<div class="col-md-6">
					<div class="bg-white rounded-4 pt-3 box-shadow-gray overflow-hidden">
						<div class="d-flex align-items-center mb-3 px-3">
							<div class="xl-square rounded-3 bg-violet text-white fw-semibold fs-5 d-flex justify-content-center align-items-center
							me-3">
								${allContactList[i].fullName[0]}
							</div>
							<div>
								<h4 class="fs-6 mb-1 fw-semibold">${allContactList[i].fullName}</h4>
								<div class="d-flex align-items-center">
									<div
										class="xxs-square-rounded rounded-2 bg-blue-10 text-blue d-flex justify-content-center align-items-center me-2">
										<i class="fa-phone fa-solid fs-xs"></i>
									</div>
									<p class="text-gray fs-sm mb-0">${allContactList[i].phoneNubmer}</p>
								</div>
							</div>
						</div>
						<ul class="px-3">
							<li class="d-flex align-items-center mb-2">
								<div
									class="xxs-square-rounded rounded-2 bg-violet-10 text-violet d-flex justify-content-center align-items-center me-2">
									<i class="fa-solid fa-envelope fs-xs"></i>
								</div>
								<div class="text-gray fs-sm">${allContactList[i].email}</div>
							</li>
							<li class="d-flex align-items-center">
								<div
									class="xxs-square-rounded rounded-2 bg-green-10 text-green d-flex justify-content-center align-items-center me-2">
									<i class="fa-solid fa-location-dot fs-xs"></i>
								</div>
								<div class="text-gray fs-sm">${allContactList[i].address}</div>
							</li>
						</ul>
						<div class="px-3">
							<span class="fs-xs bg-yellow-10 text-brown px-2 py-1 rounded-2 me-1">${allContactList[i].group}</span>
							<span id="emergencyBadge${i}" class="fs-xs bg-red-10 text-red px-2 py-1 rounded-2 d-none">
								<i class="fa-heartbeat fa-solid fa-sm"></i>
								Emergency
							</span>
						</div>
						<div class="bg-gray border-top mt-3 p-3 d-flex justify-content-between align-items-center">
							<div class="d-flex align-items-center">
								<a href="tel:${allContactList[i].phoneNubmer}"
									class="sm-square-rounded rounded-2 bg-green-10 text-green d-flex justify-content-center align-items-center me-2">
									<i class="fa-phone fa-solid fa-sm"></i>
								</a>
								<a href="mailto:${allContactList[i].email}"
									class="sm-square-rounded rounded-2 bg-violet-10 text-violet d-flex justify-content-center align-items-center">
									<i class="fa-solid fa-envelope fs-xs"></i>
								</a>
							</div>
							<ul class="d-flex align-items-center m-0">
								<li>
									<button id="addToFavoriteBtn${i}" onclick="addToFavorites(${i})" class="btn border-0">
										<i class="fa-regular fa-star text-gray fa-sm"></i>
									</button>
									<button id="removeFromFavoritesBtn${i}" onclick="removeFromFavorites(${i})" class="btn border-0 d-none">
										<i class="fa-solid fa-star text-warning fa-sm"></i>
									</button>
								</li>
								<li>
									<button id="addToEmergencyBtn${i}" onclick="addToEmergency(${i})" class="btn border-0">
										<i class="fa-regular fa-heart text-gray fa-sm"></i>
									</button>
									<button id="removeFromEmergencyBtn${i}" onclick="removeFromEmergency(${i})" class="btn border-0 d-none">
										<i class="fa-solid fa-heartbeat text-danger fa-sm"></i>
									</button>
								</li>
								<li>
									<button onclick="editContact(${i})" class="btn">
										<i class="fa-solid fa-pencil text-gray fa-sm"></i>
									</button>
								</li>
								<li>
									<button onclick="deleteContact(${i})" class="btn border-0">
										<i class="fa-solid fa-trash text-gray fa-sm"></i>
									</button>
								</li>
							</ul>
						</div>
					</div>
				</div>`;
      } else {
        allcontacts = noContactFoundMsg;
      }
    }

    document.getElementById("contactsContainer").innerHTML = allcontacts;
  }
}

function displayFavoriteContacts() {
  if (favoriteContactList.length === 0) {
    document.getElementById(
      "favoritesContainer"
    ).innerHTML = `<div class="text-gray text-center fs-sm py-3">No favorites yet</div>`;
  } else {
    var favoriteContacts = ``;
    for (var i = 0; i < favoriteContactList.length; i++) {
      favoriteContacts += `
		<li class="bg-gray p-3 mb-3 rounded-3 d-flex justify-content-between align-items-center">
			<div class="d-flex align-items-center">
				<div
					class="md-square fs-sm fw-semibold rounded-3 bg-violet text-white d-flex justify-content-center align-items-center me-3">
					${favoriteContactList[i].fullName[0]}
				</div>
				<div>
					<h4 class="fs-6 mb-0">${favoriteContactList[i].fullName}</h4>
					<p class="text-gray fs-xs fw-medium mb-0">${favoriteContactList[i].phoneNubmer}</p>
				</div>
			</div>
			<a href="tel:${favoriteContactList[i].phoneNubmer}"
				class="xs-square-rounded rounded-2 bg-green-10 text-green d-flex justify-content-center align-items-center">
				<i class="fa-phone fa-solid fa-sm"></i>
			</a>
		</li>
		`;
    }

    document.getElementById("favoritesContainer").innerHTML = favoriteContacts;
  }
}

function displayEmergencyContacts() {
  if (emergencyContactList.length === 0) {
    document.getElementById(
      "emergencyContainer"
    ).innerHTML = `<div class="text-gray text-center fs-sm py-3">No emergency contacts</div>`;
  } else {
    var emergencyContacts = ``;
    for (var i = 0; i < emergencyContactList.length; i++) {
      emergencyContacts += `
		<li class="bg-gray p-3 mb-3 rounded-3 d-flex justify-content-between align-items-center">
			<div class="d-flex align-items-center">
				<div
					class="md-square fs-sm fw-semibold rounded-3 bg-violet text-white d-flex justify-content-center align-items-center me-3">
					${emergencyContactList[i].fullName[0]}
				</div>
				<div>
					<h4 class="fs-6 mb-0">${emergencyContactList[i].fullName}</h4>
					<p class="text-gray fs-xs fw-medium mb-0">${emergencyContactList[i].phoneNubmer}</p>
				</div>
			</div>
			<a href="tel:${emergencyContactList[i].phoneNubmer}"
				class="xs-square-rounded rounded-2 bg-red-10 text-red d-flex justify-content-center align-items-center">
				<i class="fa-phone fa-solid fa-sm"></i>
			</a>
		</li>
		`;
    }

    document.getElementById("emergencyContainer").innerHTML = emergencyContacts;
  }
}

function displayContacts() {
  displayAllContacts();
  displayFavoriteContacts();
  displayEmergencyContacts();
}

function openContactForm() {
  contactForm.classList.remove("d-none");
  nav.classList.add("filter-blur-5");
  home.classList.add("filter-blur-5");
}

function closeContactForm() {
  contactForm.classList.add("d-none");
  document.getElementById("saveContactBtn").classList.remove("d-none");
  document.getElementById("updateContactBtn").classList.add("d-none");
  nav.classList.remove("filter-blur-5");
  home.classList.remove("filter-blur-5");
  clearContactForm();
  resetContactForm();
}

function resetContactForm() {
  FullNameInput.classList.remove("is-valid");
  phoneNumberInput.classList.remove("is-valid");
  emailInput.classList.remove("is-valid");
  addressInput.classList.remove("is-valid");
  notesInput.classList.remove("is-valid");
  FullNameInput.classList.remove("is-invalid");
  phoneNumberInput.classList.remove("is-invalid");
  emailInput.classList.remove("is-invalid");
  addressInput.classList.remove("is-invalid");
  notesInput.classList.remove("is-invalid");
  document.getElementById("fullNameMsg").classList.add("d-none");
  document.getElementById("phoneNumberMsg").classList.add("d-none");
  document.getElementById("emailMsg").classList.add("d-none");
  document.getElementById("addressMsg").classList.add("d-none");
  document.getElementById("notesMsg").classList.add("d-none");
}

function clearContactForm() {
  contactImageInput.value = null;
  FullNameInput.value = null;
  phoneNumberInput.value = null;
  emailInput.value = null;
  addressInput.value = null;
  groupInput.value = null;
  notesInput.value = null;
  favoriteInput.value = null;
  emergencyInput.value = null;
}

function updateContactCount() {
  document.getElementById("totalContactCount").innerHTML =
    allContactList.length;
  document.getElementById("contactCount").innerHTML = allContactList.length;
  document.getElementById("favoriteContactCount").innerHTML =
    favoriteContactList.length;
  document.getElementById("emergencyContactCount").innerHTML =
    emergencyContactList.length;
}

function deleteContact(index) {
  allContactList.splice(index, 1);
  localStorage.setItem("allContactList", JSON.stringify(allContactList));
  removeFromFavorites(index);
  removeFromEmergency(index);
  displayContacts();
  updateContactCount();
}

function editContact(index) {
  openContactForm();

  CurrentIndex = index;

  document.getElementById("saveContactBtn").classList.add("d-none");
  document.getElementById("updateContactBtn").classList.remove("d-none");

  FullNameInput.value = allContactList[index].fullName;
  phoneNumberInput.value = allContactList[index].phoneNubmer;
  emailInput.value = allContactList[index].email;
  addressInput.value = allContactList[index].address;
  groupInput.value = allContactList[index].group;
  notesInput.value = allContactList[index].notes;
  favoriteInput.value = allContactList[index].favorite;
  emergencyInput.value = allContactList[index].emergency;
}

function updateContact() {
  if (
    validateFullName() &&
    validatePhoneNumber() &&
    validateEmail() &&
    validateAddress() &&
    validateNotes()
  ) {
    var contact = {
      contactImage: contactImageInput.value,
      fullName: FullNameInput.value,
      phoneNubmer: phoneNumberInput.value,
      email: emailInput.value,
      address: addressInput.value,
      group: groupInput.value,
      notes: notesInput.value,
      favorite: favoriteInput.value,
      emergency: emergencyInput.value,
    };

    allContactList.splice(CurrentIndex, 1, contact);
    localStorage.setItem("allContactList", JSON.stringify(allContactList));
    favoriteContactList.splice(CurrentIndex, 1, contact);
    emergencyContactList.splice(CurrentIndex, 1, contact);
    updateContactCount();
    clearContactForm();
    closeContactForm();
    displayContacts();
  }
}

function validateFullName() {
  var nameRegex = /^[a-zA-Z\s-']+$/;
  var text = FullNameInput.value;

  if (nameRegex.test(text)) {
    FullNameInput.classList.add("is-valid");
    FullNameInput.classList.remove("is-invalid");
    document.getElementById("fullNameMsg").classList.add("d-none");
    return true;
  } else {
    FullNameInput.classList.remove("is-valid");
    FullNameInput.classList.add("is-invalid");
    document.getElementById("fullNameMsg").classList.remove("d-none");
    return false;
  }
}

function validatePhoneNumber() {
  var phoneNumberRegex = /^01([0-2]|5)\d{8}$/;
  var number = phoneNumberInput.value;

  if (phoneNumberRegex.test(number)) {
    phoneNumberInput.classList.add("is-valid");
    phoneNumberInput.classList.remove("is-invalid");
    document.getElementById("phoneNumberMsg").classList.add("d-none");
    return true;
  } else {
    phoneNumberInput.classList.remove("is-valid");
    phoneNumberInput.classList.add("is-invalid");
    document.getElementById("phoneNumberMsg").classList.remove("d-none");
    return false;
  }
}

function validateEmail() {
  var emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  var email = emailInput.value;

  if (emailRegex.test(email)) {
    emailInput.classList.add("is-valid");
    emailInput.classList.remove("is-invalid");
    document.getElementById("emailMsg").classList.add("d-none");
    return true;
  } else {
    emailInput.classList.remove("is-valid");
    emailInput.classList.add("is-invalid");
    document.getElementById("emailMsg").classList.remove("d-none");
    return false;
  }
}

function validateAddress() {
  var addressRegex = /^[a-zA-Z0-9\s.,'#-]+$/;
  var address = addressInput.value;

  if (addressRegex.test(address)) {
    addressInput.classList.add("is-valid");
    addressInput.classList.remove("is-invalid");
    document.getElementById("addressMsg").classList.add("d-none");
    return true;
  } else {
    addressInput.classList.remove("is-valid");
    addressInput.classList.add("is-invalid");
    document.getElementById("addressMsg").classList.remove("d-none");
    return false;
  }
}

function validateNotes() {
  var notesRegex = /^(.|\s)*[a-zA-Z]+(.|\s)*$/;
  var notes = addressInput.value;

  if (notesRegex.test(notes)) {
    notesInput.classList.add("is-valid");
    notesInput.classList.remove("is-invalid");
    document.getElementById("notesMsg").classList.add("d-none");
    return true;
  } else {
    notesInput.classList.remove("is-valid");
    notesInput.classList.add("is-invalid");
    document.getElementById("notesMsg").classList.remove("d-none");
    return false;
  }
}

updateContactCount();
displayContacts();

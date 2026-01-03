// ===================== Elements =====================
var siteNameInput = document.getElementById("siteName");
var siteUrlInput = document.getElementById("siteUrl");
var tableContentInput = document.getElementById("tableContent");

// ===================== Data =====================
var bookmarkList = JSON.parse(localStorage.getItem("bookmarkList")) || [];

// ===================== Regex =====================
var urlregex =
  /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()!@:%_\+.~#?&\/\/=]*)$/;

// first render
renderBookmarks();

// ===================== Functions =====================

// Add Bookmark
function addBookmark() {
  var name = siteNameInput.value.trim();
  var url = siteUrlInput.value.trim();

  // auto add https if missing
  if (url && !/^https?:\/\//i.test(url)) {
    url = "https://" + url;
  }

  // validation
  if (!name || !urlregex.test(url)) {
    Swal.fire({
      icon: "error",
      title: "Invalid input",
      text: "Please enter a valid name and URL.",
    });
    return;
  }

  // prevent duplicates by URL
  var isExist = bookmarkList.some(function (b) {
    return b.url.toLowerCase() === url.toLowerCase();
  });

  if (isExist) {
    Swal.fire({
      icon: "info",
      title: "Already added",
      text: "This website is already in your bookmarks.",
    });
    return;
  }

  // add
  var bookmark = { name: name, url: url };
  bookmarkList.push(bookmark);
  localStorage.setItem("bookmarkList", JSON.stringify(bookmarkList));

  // render + reset
  renderBookmarks();
  clearForm();

  Swal.fire({
    position: "top-end",
    icon: "success",
    title: "Your website has been saved",
    showConfirmButton: false,
    timer: 1500,
  });
}

// Render All Bookmarks
function renderBookmarks() {
  if (bookmarkList.length === 0) {
    tableContentInput.innerHTML = `
      <tr>
        <td colspan="4" class="py-3 text-muted">
          No bookmarks yet. Add your first one 👆
        </td>
      </tr>
    `;
    return;
  }

  var cartona = "";

  for (var i = 0; i < bookmarkList.length; i++) {
    cartona += `
      <tr>
        <td>${i + 1}</td>
        <td>${bookmarkList[i].name}</td>
        <td>
          <button type="button" class="visit-btn btn btn-success px-4" onclick="visitSite(${i})">
            Visit
          </button>
          <img src="./imgs/icon-visitpng.png" class="visit-icon" alt="">
        </td>
        <td>
          <button type="button" class="delete-btn btn btn-danger" onclick="confirmDelete(${i})">
            Delete
          </button>
          <img src="./imgs/delete-icon.png" class="delete-icon" alt="">
        </td>
      </tr>
    `;
  }

  tableContentInput.innerHTML = cartona;
}

// Visit Site
function visitSite(index) {
  var url = bookmarkList[index].url;
  window.open(url, "_blank");
}

// Confirm Delete (SweetAlert)
function confirmDelete(index) {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then(function (result) {
    if (result.isConfirmed) {
      deleteBookmark(index);
      Swal.fire("Deleted!", "Your bookmark has been deleted.", "success");
    }
  });
}

// Delete Bookmark
function deleteBookmark(index) {
  bookmarkList.splice(index, 1);
  localStorage.setItem("bookmarkList", JSON.stringify(bookmarkList));
  renderBookmarks();
}

// Clear Form
function clearForm() {
  siteNameInput.value = "";
  siteUrlInput.value = "";

  // hide error message if exists (your <p class="error"> is right after input)
  siteUrlInput.nextElementSibling.classList.add("invisible");
}

// Live URL Validation (oninput="validateUrl()")
function validateUrl() {
  var url = siteUrlInput.value.trim();

  // allow empty
  if (!url) {
    siteUrlInput.nextElementSibling.classList.add("invisible");
    return;
  }

  // auto preview validation with https
  if (!/^https?:\/\//i.test(url)) {
    url = "https://" + url;
  }

  if (urlregex.test(url)) {
    siteUrlInput.nextElementSibling.classList.add("invisible");
  } else {
    siteUrlInput.nextElementSibling.classList.remove("invisible");
  }
}

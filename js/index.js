// ^<<<<<<<<< HTML Elements >>>>>>>>>>

var siteNameInput = document.getElementById("siteName");
var siteUrlInput = document.getElementById("siteUrl");
var tableContentInput = document.getElementById("tableContent");
var tdIndex = document.getElementById("td");
var button = document.getElementById("visitBtn");
// console.log(button);
// console.log(siteNameInput);
// console.log(siteUrlInput);

// *******************************************************************************************************************************************************

// ^<<<<<<<<<<<< App Variables >>>>>>>>>

// Load bookList from localStorage on page load method(1)
if (localStorage.getItem("bookmarkList") !== null) {
  var bookmarkList = JSON.parse(localStorage.getItem("bookmarkList"));
} else {
  var bookmarkList = [];
}
// call displaybookmark(i) for each existing product so they are rendered on the page.
for (var i = 0; i <= bookmarkList.length - 1; i++) {
  displayBookmark(i);
}

// or // Load bookList from localStorage on page load method(2)
var bookmarkList = JSON.parse(localStorage.getItem("bookmarkList")) || [];

// invoke function displayAllBookmark()
displayAllBoomark();

var tdIndex = bookmarkList.length + 1;

// validation of url
var urlregex =
  /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()!@:%_\+.~#?&\/\/=]*)$/;

// *************************************************************************************************************************************************

// ^<<<<<<<<<<<< Functions >>>>>>>>>

//* FUNCTION (Add Bookmark)
function addBookmark() {
  var bookmark = {
    name: document.getElementById("siteName").value,
    url: siteUrlInput.value,
  };
  //   console.log(bookmark);
  // push bookmark object in bookmarkList array
  bookmarkList.push(bookmark);
  //   storage bookmarks in localstorage as strings (key,value)
  localStorage.setItem("bookmarkList", JSON.stringify(bookmarkList));

  displayBookmark(bookmarkList.length - 1);

  // alert for adding website

  Swal.fire({
    position: "top-end",
    icon: "success",
    title: "Your website has been saved",
    showConfirmButton: false,
    timer: 1500,
  });

  //   invoke function visit
  visitSite(url);
}
//    ****************************************************************

//* Function visit site
function visitSite(index) {
  var url = bookmarkList[index].url;
  window.open(url, "_blank");
}
//    ****************************************************************

//^ FUNCTION (Display Bookmark site)
function displayBookmark(index) {
  var bookmarkMarkup = ` 
         <tr>
                                <td>${tdIndex}</td>
                                <td>${bookmarkList[index].name}</td>
                                <td>
                                    <button type="button" class="visit-btn btn btn-success px-4" onclick="visitSite(${index})" >Visit</button>
                                    <img src="./imgs/icon-visitpng.png" class="visit-icon" alt="">
                                </td>
                                <td>
                                    <button type="button" class="delete-btn btn btn-danger" target="blank" onclick="deleteBookmark(${index})">Delete</button>
                                    <img src="./imgs/delete-icon.png" class="delete-icon" alt="">
                                </td>
                            </tr>
    
    `;
  tableContentInput.innerHTML += bookmarkMarkup;
  tdIndex = bookmarkList.length + 1;
}
//   *******************************************************************
//^ FUNCTION (display all Bookmarks)
function displayAllBoomark() {
  // call displayBokmark(i) for each existing bookmark so they are rendered on the page.
  for (var i = 0; i <= bookmarkList.length - 1; i++) {
    displayBookmark(i);
  }
}
//  *********************************************************************

//^ FUNCTION (Delete Bookmark site)
function deleteBookmark(index) {
  bookmarkList.splice(index, 1);
  localStorage.setItem("bookmarkList", JSON.stringify(bookmarkList));
  tableContentInput.innerHTML = "";
  displayAllBoomark();

  // alert for deleting website bookmark
  Swal.fire({
    title: "Are you sure you want delete this website?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire({
        title: "Deleted!",
        text: "Your file has been deleted.",
        icon: "success",
      });
    }
  });
}
//  *********************************************************************

//^Function url Validation
function validateUrl() {
  if (urlregex.test(siteUrlInput.value)) {
    siteUrlInput.nextElementSibling.classList.add("invisible");
  } else {
    siteUrlInput.nextElementSibling.classList.remove("invisible");
  }
}

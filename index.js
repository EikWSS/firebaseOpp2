
// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCwmDlWBdsz95p0ZLtFCWR2s0pJ4tt_ceM",
    authDomain: "fir-opp2.firebaseapp.com",
    databaseURL: "https://fir-opp2-default-rtdb.firebaseio.com",
    projectId: "fir-opp2",
    storageBucket: "fir-opp2.firebasestorage.app",
    messagingSenderId: "627622569135",
    appId: "1:627622569135:web:9691fcb7613d6ab128205a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

import { getDatabase, set, get, update, remove, ref, child }
    from "https://www.gstatic.com/firebasejs/12.4.0/firebase-database.js"


const db = getDatabase();

var enterID = document.querySelector("#enterID");
var enterName = document.querySelector("#enterName");
var enterAge = document.querySelector("#enterAge");
var findID = document.querySelector("#findID");
var findName = document.querySelector("#findName");
var findAge = document.querySelector("#findAge");

var insertBtn = document.querySelector("#insert");
var updateBtn = document.querySelector("#update");
var removeBtn = document.querySelector("#remove");
var findBtn = document.querySelector("#find");

function InsertData() {
    set(ref(db, "people/" + enterID.value), {
        Name: enterName.value,
        ID: enterID.value,
        Age: enterAge.value
    })
        .then(() => {
            alert("Data adden succsessfully!")
        })
        .catch((error) => {
            alert(error)
        })


}

function FindData() {
    const dbref = ref(db);
    
    get(child(dbref, "people/" + findID.value))
      .then((snapshot) => {
        if (snapshot.exists()) {
          findName.innerHTML = "Name: " + snapshot.val().Name;
          findAge.innerHTML = "Age: " + snapshot.val().Age;
        } else {
          alert("No data found");
        }
      })
      .catch((error) => {
        alert(error);
      });
  }
  

function UpdateData() {
    update(ref(db, "people/" + enterID.value), {
        Name: enterName.value,
        Age: enterAge.value
    })
.then(()=>{
    alert("Data Updated!")
})
.catch((error)=> {
    alert(error)
})

}

function RemoveData() {
remove(ref(db, "people/" + enterID.value))
.then(()=> {
    alert("Data removed")
})
.catch((error)=> {
    alert(error)
})
}

insertBtn.addEventListener('click', InsertData);
updateBtn.addEventListener('click', UpdateData);
removeBtn.addEventListener('click', RemoveData);
findBtn.addEventListener('click', FindData);
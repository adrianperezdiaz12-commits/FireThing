// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import {
    getDatabase,
    ref,
    child,
    get,
    push, 
    set,
    onValue,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAKn9yOvY4O8P-u8SqLFatwfruUT_rt1bU",
    authDomain: "humberdemo-4ea55.firebaseapp.com",
    projectId: "humberdemo-4ea55",
    storageBucket: "humberdemo-4ea55.firebasestorage.app",
    messagingSenderId: "991778269985",
    appId: "1:991778269985:web:e6e911071fe71eebda2c60"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const database = getDatabase();

const comments = ref(database, '/comments');

console.log(comments);

onValue(
    comments,
    (snapshot) => {

        const chat = document.getElementById("chat");

        chat.replaceChildren();

        snapshot.forEach(childSnapshot => {

            const childKey = childSnapshot.key;
            const childData = childSnapshot.val();

            console.log(childData.name);

            chat.innerHTML += `<li>
                    ${childData.name} - ${childData.comment}
                </li>`;
            
        });

    }
)

const add = document.getElementById("add");

add.addEventListener("click", function() {

    const name = document.getElementById("name");
    const comment = document.getElementById("comment");

    const newMessage = push(comments);
    
    set(newMessage, {
        name: name.value,
        comment: comment.value,
        date: serverTimestamp()
    })

});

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
  apiKey: "AIzaSyD-UxUPmorR4A2XF9UtkG25hp-4B1oI2o8",
  authDomain: "firething-ef8a4.firebaseapp.com",
  databaseURL: "https://firething-ef8a4-default-rtdb.firebaseio.com",
  projectId: "firething-ef8a4",
  storageBucket: "firething-ef8a4.firebasestorage.app",
  messagingSenderId: "1072446873141",
  appId: "1:1072446873141:web:6b7ab6ed795c6cab649b7c",
  measurementId: "G-V1JS41KHS2"
};

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);

  const database = getDatabase(app);

  const comments = ref(database, '/comments');

  console.log(comments);

  onValue(
    comments,
    (snapshot) => {

        const chat = document.getElementById('chat');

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
);

const add = document.getElementById("add");

add.addEventListener("click", function() {

    const name = document.getElementById("name");
    const comment = document.getElementById("comment");

    const newMessage = push(comments);

    set(newMessage, {
        name: name.value,
        comment: comment.value,
        timestamp: serverTimestamp()
    });


});
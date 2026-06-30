const { initializeApp } = require('firebase/app');
const { getAuth, createUserWithEmailAndPassword } = require('firebase/auth');

const firebaseConfig = {
  apiKey: undefined,
  authDomain: undefined,
  projectId: undefined,
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

createUserWithEmailAndPassword(auth, "test@test.com", "password123")
  .then(() => console.log("Success!"))
  .catch(err => console.error("Error Code:", err.code, "Message:", err.message));

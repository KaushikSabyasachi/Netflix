import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import "firebase/compat/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDBLI_qyjWLRMbdOM8Y-qLNdgMgG5pH2j4",
  authDomain: "netflix-9fa5f.firebaseapp.com",
  projectId: "netflix-9fa5f",
  storageBucket: "netflix-9fa5f.firebasestorage.app",
  messagingSenderId: "1019379932656",
  appId: "1:1019379932656:web:e53bc804d2f8169bb1d135"
};
const firebaseApp = firebase.initializeApp(firebaseConfig);

const auth = firebaseApp.auth();
const db = firebaseApp.firestore();

export { auth };
export default db;
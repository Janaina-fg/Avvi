// src/config/firebaseConfig.js

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCvZiemOATRosZn1dnvgrEMa_q7acJsBhY",
  authDomain: "avvi-5d7ee.firebaseapp.com",
  projectId: "avvi-5d7ee",
  storageBucket: "avvi-5d7ee.firebasestorage.app",
  messagingSenderId: "380540060293",
  appId: "1:380540060293:web:29a281a23794d40adddfec"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { auth };

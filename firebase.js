// ─────────────────────────────────────────────────────────────────────────────
// CONFIGURAÇÃO DO FIREBASE
//
// PASSO A PASSO:
// 1. Acesse https://console.firebase.google.com
// 2. Clique em "Adicionar projeto" → nome: "oftal-pro"
// 3. No painel, clique em "</>" (Web app) → registre o app
// 4. Copie as credenciais e cole aqui abaixo substituindo os valores
// 5. No Firebase Console:
//    - Ative "Authentication" → método "E-mail/senha"
//    - Ative "Firestore Database" → modo produção
// ─────────────────────────────────────────────────────────────────────────────

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey:            "COLE_AQUI_SUA_API_KEY",
  authDomain:        "COLE_AQUI.firebaseapp.com",
  projectId:         "COLE_AQUI_PROJECT_ID",
  storageBucket:     "COLE_AQUI.appspot.com",
  messagingSenderId: "COLE_AQUI",
  appId:             "COLE_AQUI",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db   = getFirestore(app);
export default app;

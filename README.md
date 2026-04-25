# 👁 Oftal.pro
### Gestão de Lentes Intraoculares para o Oftalmologista Autônomo

---

## 🚀 COMO COLOCAR ONLINE — PASSO A PASSO

### PRÉ-REQUISITOS
- Conta Google (gmail)
- Node.js instalado → https://nodejs.org (baixe a versão LTS)

---

### PASSO 1 — Criar o projeto no Firebase

1. Acesse https://console.firebase.google.com
2. Clique em **"Criar um projeto"**
3. Nome do projeto: `oftal-pro`
4. Desative o Google Analytics (opcional) → **Criar projeto**

---

### PASSO 2 — Configurar Authentication

1. No painel do Firebase → clique em **Authentication** (menu esquerdo)
2. Clique em **"Começar"**
3. Clique em **"E-mail/senha"** → ative → **Salvar**

---

### PASSO 3 — Configurar Firestore Database

1. No painel → clique em **Firestore Database**
2. Clique em **"Criar banco de dados"**
3. Escolha **"Iniciar no modo de produção"** → Próximo
4. Escolha a região **"southamerica-east1 (São Paulo)"** → **Ativar**

---

### PASSO 4 — Pegar as credenciais do app

1. No painel → clique na engrenagem ⚙️ → **"Configurações do projeto"**
2. Role para baixo até **"Seus apps"**
3. Clique em **"</>** Web" → registre o app com o nome `oftal-pro`
4. Copie o objeto `firebaseConfig` que aparecer
5. Abra o arquivo `src/firebase.js` e **cole as credenciais** substituindo os valores

Exemplo do que você vai ver:
```js
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "oftal-pro.firebaseapp.com",
  projectId: "oftal-pro",
  storageBucket: "oftal-pro.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
```

---

### PASSO 5 — Ativar o Firebase no app

Abra `src/App.jsx` e mude a linha:
```js
const USE_FIREBASE = false;
```
Para:
```js
const USE_FIREBASE = true;
```

---

### PASSO 6 — Instalar dependências e testar localmente

Abra o terminal na pasta do projeto e rode:

```bash
npm install
npm run dev
```

Acesse http://localhost:5173 — o app deve abrir no browser.

---

### PASSO 7 — Deploy no Firebase Hosting

```bash
# Instalar Firebase CLI (só uma vez)
npm install -g firebase-tools

# Login com sua conta Google
firebase login

# Fazer o build de produção
npm run build

# Subir para o Firebase
firebase deploy
```

Ao final você verá uma URL como:
```
✔ Hosting URL: https://oftal-pro.web.app
```

**É isso — o app está online! 🎉**

---

### PASSO 8 — Domínio personalizado oftal.pro (opcional)

1. No Firebase Console → Hosting → **"Adicionar domínio personalizado"**
2. Digite `oftal.pro`
3. O Firebase vai te dar registros DNS para configurar no seu registrador
4. Após configurar, aguardar até 24h para propagar

---

## 📁 ESTRUTURA DO PROJETO

```
oftal-pro/
├── src/
│   ├── App.jsx          ← Aplicação principal
│   ├── firebase.js      ← Configuração Firebase (preencha as credenciais)
│   └── main.jsx         ← Entry point React
├── public/
│   └── favicon.svg      ← Ícone do app
├── index.html
├── package.json
├── vite.config.js
├── firebase.json        ← Config do hosting
├── firestore.rules      ← Regras de segurança do banco
└── .firebaserc          ← ID do projeto Firebase
```

---

## 🔐 ESTRUTURA DOS DADOS NO FIRESTORE

```
/accounts/{accountId}/
  ├── profile            ← dados do médico
  ├── members/
  │   ├── {doctorUid}    ← role: "doctor"
  │   └── {attendantUid} ← role: "attendant"
  ├── patients/          ← coleção de pacientes
  ├── lenses             ← catálogo de lentes
  └── suppliers          ← fornecedores
```

---

## 💰 CUSTOS FIREBASE (Plano Spark — Gratuito)

| Recurso        | Limite gratuito       | Para o Oftal.pro       |
|----------------|-----------------------|------------------------|
| Firestore reads | 50.000/dia           | Suficiente             |
| Firestore writes| 20.000/dia           | Suficiente             |
| Hosting         | 10 GB/mês            | Suficiente             |
| Auth users      | Ilimitado            | ✅                     |

**Custo estimado inicial: R$ 0/mês** 🎉

---

## 📞 SUPORTE

Instagram: @oftal.pro

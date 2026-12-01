// Configuração do Planejador de Instagram Uset
//
// 1) FIREBASE: cole aqui o objeto "firebaseConfig" do seu projeto
//    (Firebase Console > engrenagem > Configurações do projeto > Seus apps > app da Web).
//    Enquanto estiver vazio, o site funciona em "modo local" (salva só neste navegador).
//
// 2) MIGRAR_DO_SUPABASE: usado só na primeira vez que o site abrir com o Firebase.
//    O site copia as ideias que estão no Supabase para o Firebase, uma única vez.
//    Depois que a cópia der certo, você pode apagar este bloco.

window.USET_CONFIG = {
  FIREBASE: {
    apiKey: "AIzaSyCBhloN6ebBSJC025zIKc3kWmV8wqvbv9Q",
    authDomain: "uset-instagram.firebaseapp.com",
    projectId: "uset-instagram",
    storageBucket: "uset-instagram.firebasestorage.app",
    messagingSenderId: "56869028155",
    appId: "1:56869028155:web:aeedab8b69a4d9eb6a771e"
  },

  MIGRAR_DO_SUPABASE: {
    URL: "https://krgvymxqkqyfnlupfvfv.supabase.co",
    KEY: "sb_publishable_2AWooo1MH3uZMVyAEdOSUQ_a2vqIgdt"
  }
};

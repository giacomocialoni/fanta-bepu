// Collegamento a Firebase: accesso con email e password, dati sincronizzati e disponibili anche senza rete.
import * as F from './vendor/firebase.js';
import {firebaseConfig} from './config.js';

const prova = location.hostname === 'localhost' && new URLSearchParams(location.search).has('prova');
const config = prova ? {apiKey: 'prova', projectId: 'demo-bepu'} : firebaseConfig;
export const pronto = !!config;

let auth, store;
if (pronto) {
  const app = F.initializeApp(config);
  auth = F.initializeAuth(app, {persistence: [F.indexedDBLocalPersistence, F.browserLocalPersistence]});
  store = F.initializeFirestore(app, {localCache: F.persistentLocalCache({tabManager: F.persistentMultipleTabManager()})});
  if (prova) {
    F.connectAuthEmulator(auth, 'http://localhost:9099', {disableWarnings: true});
    F.connectFirestoreEmulator(store, 'localhost', 8080);
  }
}
export const seguiAccesso = f => F.onAuthStateChanged(auth, f);
export const entra = (email, password) => F.signInWithEmailAndPassword(auth, email, password);
export const esci = () => F.signOut(auth);
export const nuovaPassword = email => F.sendPasswordResetEmail(auth, email);

// merge unisce i campi: due telefoni che scrivono insieme non si cancellano a vicenda.
export const unisci = (path, dati) => F.setDoc(F.doc(store, path), dati, {merge: true});
const meta = {includeMetadataChanges: true};
export const seguiDocumento = (path, f, errore) => F.onSnapshot(F.doc(store, path), meta, s => f(s.data() ?? null, s.metadata.fromCache), errore);
export const seguiRaccolta = (path, f, errore) => F.onSnapshot(F.collection(store, path), meta, q => f(Object.fromEntries(q.docs.map(d => [d.id, d.data()])), q.metadata.fromCache), errore);

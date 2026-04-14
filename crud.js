import { db } from "./firebase.js";

import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// CREATE
export async function criar(dado) {
  await addDoc(collection(db, "usuarios"), dado);
}

// READ
export async function listar() {
  const snapshot = await getDocs(collection(db, "usuarios"));
  let lista = [];

  snapshot.forEach((item) => {
    lista.push({ id: item.id, ...item.data() });
  });

  return lista;
}

// UPDATE 
export async function atualizar(id, dados) {
  const ref = doc(db, "usuarios", id);
  await updateDoc(ref, dados);
}

// DELETE
export async function deletar(id) {
  const ref = doc(db, "usuarios", id);
  await deleteDoc(ref);
}
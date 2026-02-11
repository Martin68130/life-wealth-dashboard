import { collection, addDoc } from "firebase/firestore";
import { db } from "./firebase";
import "./App.css";

function App() {
  const addTestDoc = async () => {
    try {
      await addDoc(collection(db, "testCollection"), {
        message: "Hello Firebase",
        createdAt: new Date(),
      });
      alert("Doc ajouté !");
    } catch (e) {
      console.error("Erreur Firestore", e);
      alert("Erreur Firestore, regarde la console");
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Test Firebase</h1>
      <button onClick={addTestDoc}>Ajouter un doc de test</button>
    </div>
  );
}

export default App;

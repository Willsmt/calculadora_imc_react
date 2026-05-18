import { useState } from "react";
import styles from "./FormImc.module.css";

function FormImc({ onCalcular }) {
  const [altura, setAltura] = useState("");
  const [peso, setPeso] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!altura || !peso) return;

    // Se o usuário digitar 174, interpretamos como centímetros
    let alturaMetros = parseFloat(altura.replace(",", "."));
    if (alturaMetros > 10) {
      // Se for maior que 10, provavelmente digitou em centímetros
      alturaMetros = alturaMetros / 100;
    }

    const pesoKg = parseFloat(peso.replace(",", "."));

    onCalcular(alturaMetros, pesoKg);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div className={styles.field}>
        <label className={styles.label}>Altura (em metros): </label>
        <input
          type="text"
          value={altura}
          onChange={(e) => setAltura(e.target.value)}
          placeholder="Ex: 174 ou 1,74"
          className={styles.input}
          required
        />
      </div>
      <div className={styles.field}>
        <label className={styles.label}>Peso (em kg): </label>
        <input
          type="text"
          value={peso}
          onChange={(e) => setPeso(e.target.value)}
          placeholder="Ex: 70,5"
          className={styles.input}
          required
        />
      </div>
      <button type="submit" className={styles.button}>
        Calcular
      </button>
    </form>
  );
}

export default FormImc;

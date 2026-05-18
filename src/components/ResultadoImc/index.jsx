import styles from "./ResultadoIMC.module.css";

function ResultadoIMC({ resultado }) {
  if (!resultado) return null;

  return (
    <div className={styles.resultado}>
      <h3 className={styles.titulo}>Resultado</h3>
      <p className={styles.texto}>
        <strong>IMC:</strong> {resultado.imc}
      </p>
      <p className={styles.texto}>
        <strong>Classificação:</strong> {resultado.classificacao}
      </p>
    </div>
  );
}

export default ResultadoIMC;

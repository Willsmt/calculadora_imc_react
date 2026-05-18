import styles from "./TabelaIMC.module.css";

function TabelaIMC() {
  return (
    <div className={styles.container}>
      <h3 className={styles.titulo}>Tabela de Classificação</h3>
      <table className={styles.tabela}>
        <thead>
          <tr>
            <th>IMC</th>
            <th>Classificação</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Menor que 18.5</td>
            <td>Abaixo do peso</td>
          </tr>
          <tr>
            <td>18.5 - 24.9</td>
            <td>Peso normal</td>
          </tr>
          <tr>
            <td>25 - 29.9</td>
            <td>Sobrepeso</td>
          </tr>
          <tr>
            <td>30 - 34.9</td>
            <td>Obesidade grau I</td>
          </tr>
          <tr>
            <td>35 - 39.9</td>
            <td>Obesidade grau II</td>
          </tr>
          <tr>
            <td>Maior ou igual a 40</td>
            <td>Obesidade grau III</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default TabelaIMC;

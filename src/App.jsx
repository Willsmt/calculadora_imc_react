import { useState } from "react";
import FormIMC from "./components/FormImc";
import ResultadoIMC from "./components/ResultadoImc";
import TabelaIMC from "./components/TabelaImc";
import "./global.css";

function App() {
  const [resultado, setResultado] = useState(null);

  const calcularIMC = (altura, peso) => {
    const imc = peso / (altura * altura);

    const classificacao =
      imc < 18.5
        ? "Abaixo do peso"
        : imc < 24.9
          ? "Peso normal"
          : imc < 29.9
            ? "Sobrepeso"
            : imc < 34.9
              ? "Obesidade grau I"
              : imc < 39.9
                ? "Obesidade grau II"
                : "Obesidade grau III";

    setResultado({ imc: imc.toFixed(2), classificacao });
  };

  return (
    <div className="container">
      <h2>Calculadora de IMC</h2>
      <FormIMC onCalcular={calcularIMC} />
      <ResultadoIMC resultado={resultado} />
      <TabelaIMC />
    </div>
  );
}

export default App;

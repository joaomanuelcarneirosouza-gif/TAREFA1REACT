
import { useState } from "react";

function SeletorCores() {
  const cores = [
    "#FF0000",
    "#0000FF",
    "#00AA00",
    "#FFFF00",
    "#800080",
    "#FF8000",
    "#000000"
  ];

  const [corSelecionada, setCorSelecionada] = useState(cores[0]);

  return (
    <div>
      <h2>Seletor de Cores</h2>

      <div style={{
        display: "flex",
        gap: "10px",
        marginBottom: "20px"
      }}>
        {cores.map((cor) => (
          <div
            key={cor}
            onClick={() => setCorSelecionada(cor)}
            style={{
              width: "30px",
              height: "30px",
              borderRadius: "50%",
              backgroundColor: cor,
              cursor: "pointer",
              border: corSelecionada === cor
                ? "3px solid gray"
                : "1px solid #ccc"
            }}
          />
        ))}
      </div>

      <div style={{
        width: "300px",
        height: "150px",
        backgroundColor: corSelecionada,
        borderRadius: "10px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: corSelecionada === "#FFFF00" ? "black" : "white"
      }}>
        Cor em uso: {corSelecionada}
      </div>

      <p>Cor selecionada: {corSelecionada}</p>
    </div>
  );
}

export default SeletorCores;

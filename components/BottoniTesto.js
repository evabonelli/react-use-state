import { useState } from "react";

export default function BottoniTesto() {
  const [selezione, setSelezione] = useState(null);

  const testi = {
    1: "Affermazione che, indipendentemente dalla sua verità o falsità intrinseca, è presentata in forma tale da sorprendere il lettore o l’uditore: essere amante dei paradossi; ragionare per paradossi.",
    2: "L’insieme statistico delle condizioni meteorologiche di una zona osservate nel corso di alcuni decenni: clima mediterraneo, continentale; clima rigido, mite; clima umido, secco.",
    3: "Qualsiasi schema o procedimento sistematico di calcolo.",
    4: "Qualsiasi causa capace di modificare lo stato di quiete o di moto di un corpo; se applicata a un corpo non rigido ne causa la deformazione.",
  };

  return (
    <div>
      <div style={{ display: "flex", gap: "10px" }}>
        <button onClick={() => setSelezione(1)}>Paradosso</button>
        <button onClick={() => setSelezione(2)}>Clima</button>
        <button onClick={() => setSelezione(3)}>Algoritmo</button>
        <button onClick={() => setSelezione(4)}>Forza</button>
      </div>

      <div style={{ marginTop: "20px" }}>
        {selezione && <p>{testi[selezione]}</p>}
      </div>
    </div>
  );
}
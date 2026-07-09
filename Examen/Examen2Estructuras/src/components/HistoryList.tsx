// Ejercicio 4: Componente de Visualizacion del Historial
// Recibe la pila o su arreglo interno como prop y muestra el historial

interface HistoryEntry {
  expression: string;
  result: number;
}

export const HistoryList = ({ historial }: { historial: HistoryEntry[] }) => {
  return (
    <div>
      <h3 style={{ margin: "0 0 8px 0" }}>Historial de operaciones</h3>
      {historial.length === 0 ? (
        <div style={{ color: "#868e96", fontSize: 13 }}>
          Sin operaciones aún
        </div>
      ) : (
        historial.map((entry, i) => (
          <div
            key={i}
            style={{
              padding: "6px 10px",
              border: "1px solid #444",
              borderBottom: i === historial.length - 1 ? "1px solid #444" : "none",
              backgroundColor: i === 0 ? "#1c3a5c" : "#1a1a1a",
              borderRadius: i === 0 ? "6px 6px 0 0" : i === historial.length - 1 ? "0 0 6px 6px" : "0",
              fontSize: 14,
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span>{entry.expression}</span>
            <span style={{ fontWeight: "bold", color: "#4dabf7" }}>= {entry.result}</span>
          </div>
        ))
      )}
    </div>
  );
};

import { useRef, useState } from "react";
import { Stack } from "../estructuras/Pila";
import { HistoryList } from "./HistoryList";

export const Calculator = () => {
  // Ejercicio 1: Variables de estado con tipos explicitos de TS
  const [displayValue, setDisplayValue] = useState<string>("0");
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [pendingOperator, setPendingOperator] = useState<string | null>(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState<boolean>(false);

  // Ejercicio 3: Pila generica para el historial de operaciones
  interface HistoryEntry {
    expression: string;
    result: number;
  }

  const historialRef = useRef(new Stack<HistoryEntry>());
  const [historial, setHistorial] = useState<HistoryEntry[]>([]);

  // sincronizar: clona los datos de la pila hacia el estado de React
  const sincronizar = () => {
    const items: HistoryEntry[] = [];
    const temp: HistoryEntry[] = [];
    // Sacamos todo de la pila
    while (!historialRef.current.isEmpty()) {
      temp.push(historialRef.current.pop()!);
    }

    for (let i = temp.length - 1; i >= 0; i--) {
      historialRef.current.push(temp[i]);
      items.push(temp[i]);
    }

    setHistorial(items.reverse());
  };

  // Ejercicio 2: Funciones controladoras

  // 1. handleDigit: agrega un digito al display, respetando waitingForNewValue
  const handleDigit = (d: string) => {
    if (waitingForNewValue) {
      setDisplayValue(d);
      setWaitingForNewValue(false);
    } else {
      setDisplayValue(displayValue === "0" ? d : displayValue + d);
    }
  };

  // 2. handleDecimal: agrega punto decimal solo si aun no existe uno
  const handleDecimal = () => {
    if (waitingForNewValue) {
      setDisplayValue("0.");
      setWaitingForNewValue(false);
      return;
    }
    if (!displayValue.includes(".")) {
      setDisplayValue(displayValue + ".");
    }
  };

  // Funcion auxiliar para calcular el resultado segun el operador
  const calcular = (a: number, b: number, op: string): number => {
    switch (op) {
      case "+": return a + b;
      case "-": return a - b;
      case "x": return a * b;
      case "÷": return b !== 0 ? a / b : 0;
      default: return b;
    }
  };

  // 3. handleOperator: guarda el operador y el valor previo y permite encadenar
  const handleOperator = (op: string) => {
    const current = parseFloat(displayValue);

    if (previousValue !== null && pendingOperator && !waitingForNewValue) {
      const result = calcular(previousValue, current, pendingOperator);
      setDisplayValue(String(result));
      setPreviousValue(result);
    } else {
      setPreviousValue(current);
    }

    setPendingOperator(op);
    setWaitingForNewValue(true);
  };

  // 4. handleEquals: calcula el resultado segun el operador guardado y lo muestra en pantalla
  const handleEquals = () => {
    if (previousValue === null || !pendingOperator) return;

    const current = parseFloat(displayValue);
    const result = calcular(previousValue, current, pendingOperator);

    // Ejercicio 3: guardar la operacion en la pila
    const expression = `${previousValue} ${pendingOperator} ${current}`;
    historialRef.current.push({ expression, result });
    sincronizar();

    setDisplayValue(String(result));
    setPreviousValue(null);
    setPendingOperator(null);
    setWaitingForNewValue(true);
  };

  // 5. handleClear: reinicia todo el estado de la calculadora a sus valores iniciales
  const handleClear = () => {
    setDisplayValue("0");
    setPreviousValue(null);
    setPendingOperator(null);
    setWaitingForNewValue(false);
  };

  // Ejercicio 3: Deshacer - hace pop() del ultimo calculo y restaura ese resultado
  const handleDeshacer = () => {
    if (historialRef.current.isEmpty()) return; // caso borde: pila vacia

    historialRef.current.pop();
    sincronizar();

    // Restaurar el resultado anterior como valor actual en la pantalla
    const anterior = historialRef.current.peek();
    if (anterior) {
      setDisplayValue(String(anterior.result));
    } else {
      setDisplayValue("0");
    }
  };

  return (
    <div style={{ fontFamily: "monospace", maxWidth: 380, padding: 24, backgroundColor: "#575757", borderRadius: 12, color: "#fff" }}>
      {/* Estilos para hover ya que los inline styles no soportan :hover */}
      <style>{`
        .calc-btn { padding: 14px; font-size: 1.2rem; border: none; border-radius: 8px; cursor: pointer; background-color: #3d3d3d; color: #fff; }
        .calc-btn:hover { background-color: #374c35b6; }
        .btn-clear { background-color: #e03131; color: #fff; }
        .btn-clear:hover { background-color: #c92a2a; }
        .btn-undo { grid-column: span 2; background-color: #2f9e44; color: #fff; }
        .btn-undo:hover { background-color: #2b8a3e; }
        .btn-operator { background-color: #f08c00; color: #fff; font-weight: bold; }
        .btn-operator:hover { background-color: #e8590c; }
        .btn-equals { background-color: #1971c2; color: #fff; }
        .btn-equals:hover { background-color: #1864ab; }
      `}</style>

      <h2 style={{ margin: "0 0 16px 0", textAlign: "center" }}>Genial</h2>
      <h2 style={{ margin: "0 0 16px 0", textAlign: "center" }}>El tornillo sad pipipi</h2>

      {/* Pantalla (display) - muestra el valor actual en tiempo real */}
      <div
        style={{
          backgroundColor: "#4d5238d7",
          border: "2px solid #292828",
          borderRadius: 8,
          padding: "16px",
          fontSize: 32,
          textAlign: "right",
          marginBottom: 16,
          minHeight: 44,
          wordBreak: "break-all",
          color: "#000000",
        }}
      >
        {displayValue}
      </div>

      {/* Cuadricula de botones */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 8,
          marginBottom: 16,
        }}
      >
        <button className="calc-btn btn-clear" onClick={handleClear}>C</button>
        <button className="calc-btn btn-undo" onClick={handleDeshacer}>Deshacer</button>
        <button className="calc-btn btn-operator" onClick={() => handleOperator("÷")}>÷</button>

        <button className="calc-btn" onClick={() => handleDigit("7")}>7</button>
        <button className="calc-btn" onClick={() => handleDigit("8")}>8</button>
        <button className="calc-btn" onClick={() => handleDigit("9")}>9</button>
        <button className="calc-btn btn-operator" onClick={() => handleOperator("x")}>x</button>

        <button className="calc-btn" onClick={() => handleDigit("4")}>4</button>
        <button className="calc-btn" onClick={() => handleDigit("5")}>5</button>
        <button className="calc-btn" onClick={() => handleDigit("6")}>6</button>
        <button className="calc-btn btn-operator" onClick={() => handleOperator("-")}>-</button>

        <button className="calc-btn" onClick={() => handleDigit("1")}>1</button>
        <button className="calc-btn" onClick={() => handleDigit("2")}>2</button>
        <button className="calc-btn" onClick={() => handleDigit("3")}>3</button>
        <button className="calc-btn btn-operator" onClick={() => handleOperator("+")}>+</button>

        <button className="calc-btn" style={{ gridColumn: "span 2" }} onClick={() => handleDigit("0")}>0</button>
        <button className="calc-btn" onClick={handleDecimal}>.</button>
        <button className="calc-btn btn-equals" onClick={handleEquals}>=</button>
      </div>

      {/* Ejercicio 4: Visualizacion del historial */}
      <HistoryList historial={historial} />
    </div>
  );
};
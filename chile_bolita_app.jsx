import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { saveAs } from "file-saver";

export default function ChileBolitaApp() {
  const [pin, setPin] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [sales, setSales] = useState([]);
  const [newSale, setNewSale] = useState({ concepto: "", monto: "" });

  const handleLogin = () => {
    if (pin === "0000") {
      setIsAdmin(true);
    } else {
      alert("PIN incorrecto");
    }
  };

  const handleAddSale = () => {
    if (newSale.concepto && newSale.monto) {
      setSales([...sales, newSale]);
      setNewSale({ concepto: "", monto: "" });
    }
  };

  const exportToPDF = () => {
    const content = sales.map((s, i) => `${i + 1}. ${s.concepto} - $${s.monto}`).join("\n");
    const blob = new Blob([content], { type: "application/pdf" });
    saveAs(blob, "reporte-chile-bolita.pdf");
  };

  return (
    <div className="p-4 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4 text-center">Chile Bolita - App de Control</h1>

      {!isAdmin ? (
        <div className="space-y-4">
          <Input
            type="password"
            placeholder="Ingresa tu PIN"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
          />
          <Button onClick={handleLogin}>Entrar</Button>
        </div>
      ) : (
        <div className="space-y-4">
          <Card>
            <CardContent className="space-y-2 pt-4">
              <Input
                placeholder="Concepto"
                value={newSale.concepto}
                onChange={(e) =>
                  setNewSale({ ...newSale, concepto: e.target.value })
                }
              />
              <Input
                type="number"
                placeholder="Monto"
                value={newSale.monto}
                onChange={(e) =>
                  setNewSale({ ...newSale, monto: e.target.value })
                }
              />
              <Button onClick={handleAddSale}>Agregar</Button>
            </CardContent>
          </Card>

          <div className="bg-white rounded-xl shadow p-4">
            <h2 className="font-semibold text-lg mb-2">Historial de Ingresos</h2>
            {sales.length === 0 ? (
              <p className="text-gray-500">No hay ingresos registrados.</p>
            ) : (
              <ul className="space-y-1">
                {sales.map((s, i) => (
                  <li key={i}>
                    {i + 1}. {s.concepto} - ${s.monto}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <Button onClick={exportToPDF} className="w-full">
            Descargar PDF
          </Button>
        </div>
      )}
    </div>
  );
}

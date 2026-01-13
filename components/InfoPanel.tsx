import React from 'react';
import { LegendItem } from '../types';

const legendItems: LegendItem[] = [
  { color: 'bg-red-600', label: 'Inizio/Critico', description: 'Punti di partenza o situazioni di emergenza.' },
  { color: 'bg-yellow-200', label: 'Decisione', description: 'Biforcazioni logiche o verifiche.' },
  { color: 'bg-white', label: 'Processo', description: 'Azioni standard o stati operativi.' },
  { color: 'bg-blue-100', label: 'Diurno Dedicato', description: 'Operatività specifica 08:00-20:00.' },
  { color: 'bg-slate-600', label: 'Notturno', description: 'Copertura notturna o ordinaria.' },
];

const InfoPanel: React.FC = () => {
  return (
    <div className="absolute top-4 left-4 z-10 w-80 bg-white/95 backdrop-blur shadow-xl rounded-lg border border-slate-200 p-4 max-h-[90vh] overflow-y-auto">
      <h2 className="text-xl font-bold text-slate-800 mb-2">SAPR Toscana</h2>
      <p className="text-xs text-slate-500 mb-4">
        Diagramma operativo basato sulla disposizione del 15 Settembre 2025.
      </p>

      <div className="mb-6">
        <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wider mb-2">Legenda</h3>
        <ul className="space-y-2">
          {legendItems.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className={`w-4 h-4 rounded-full mt-0.5 shrink-0 ${item.color} border border-slate-300`}></span>
              <div>
                <span className="block text-sm font-medium text-slate-900">{item.label}</span>
                <span className="block text-xs text-slate-500">{item.description}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-slate-100 pt-4">
        <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wider mb-2">Dettagli Chiave</h3>
        <ul className="text-sm text-slate-600 space-y-2 list-disc pl-4">
          <li><strong>Organico:</strong> 17 Piloti totali.</li>
          <li><strong>Turnazione:</strong> 4 piloti a settimana (M1/M3 e M2/M4).</li>
          <li><strong>Domenica:</strong> Coperta in straordinario.</li>
          <li><strong>AFM:</strong> Riferimento ufficiale per disponibilità.</li>
          <li><strong>Mezzi:</strong> AF VF31198 (Dedicato).</li>
        </ul>
      </div>
    </div>
  );
};

export default InfoPanel;
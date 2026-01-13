import { Node, Edge, MarkerType, Position } from 'reactflow';

// Theme Colors
const COLOR_START = '#dc2626'; // Red-600
const COLOR_PROCESS = '#ffffff'; // White
const COLOR_DECISION = '#fef08a'; // Yellow-200
const COLOR_END = '#1e293b'; // Slate-800
const COLOR_NIGHT = '#475569'; // Slate-600

const nodeDefaults = {
  style: { 
    background: '#fff', 
    border: '1px solid #94a3b8', 
    borderRadius: '8px',
    padding: '10px',
    fontSize: '12px',
    textAlign: 'center' as const,
    fontWeight: 500,
    width: 180,
    color: '#1e293b'
  },
};

export const initialNodes: Node[] = [
  // --- HEADER / SETUP ---
  {
    id: 'start',
    type: 'input',
    data: { label: 'Start: Nuova Organizzazione SAPR Toscana (15 Sett 2025)' },
    position: { x: 400, y: 0 },
    style: { ...nodeDefaults.style, background: COLOR_START, color: 'white', borderColor: COLOR_START, fontWeight: 700, width: 250 },
  },
  {
    id: 'planning',
    data: { label: 'Pianificazione Mensile (Resp. Operativo + Funzionario)' },
    position: { x: 400, y: 80 },
    style: { ...nodeDefaults.style },
  },
  {
    id: 'submission',
    data: { label: 'Invio a SODIR entro il 25 del mese' },
    position: { x: 400, y: 160 },
    style: { ...nodeDefaults.style },
  },

  // --- BRANCHING: DAY vs NIGHT ---
  {
    id: 'check-time',
    data: { label: 'Fascia Oraria?' },
    position: { x: 400, y: 240 },
    style: { ...nodeDefaults.style, background: COLOR_DECISION, shape: 'diamond' },
  },

  // --- NIGHT PATH ---
  {
    id: 'night-shift',
    data: { label: 'Turno Notturno / Ordinario' },
    position: { x: 150, y: 320 },
    style: { ...nodeDefaults.style, background: COLOR_NIGHT, color: 'white' },
  },
  {
    id: 'night-staff',
    data: { label: 'Personale in servizio ordinario presso sedi VF' },
    position: { x: 50, y: 400 },
    style: { ...nodeDefaults.style },
  },
  {
    id: 'night-recall',
    data: { label: 'Disponibili al richiamo (Art. 79 DPR 64/2012)' },
    position: { x: 250, y: 400 },
    style: { ...nodeDefaults.style },
  },

  // --- DAY PATH ---
  {
    id: 'day-shift',
    data: { label: 'Turno Diurno Dedicato (08:00 - 20:00)' },
    position: { x: 650, y: 320 },
    style: { ...nodeDefaults.style, background: '#dbeafe' }, // light blue
  },
  {
    id: 'check-day-type',
    data: { label: 'Tipo Giornata?' },
    position: { x: 650, y: 400 },
    style: { ...nodeDefaults.style, background: COLOR_DECISION },
  },
  {
    id: 'standard-day',
    data: { label: 'Lun-Sab: 4 Piloti (Turnazione 12/36)' },
    position: { x: 500, y: 480 },
    style: { ...nodeDefaults.style },
  },
  {
    id: 'sunday',
    data: { label: 'Domenica' },
    position: { x: 800, y: 480 },
    style: { ...nodeDefaults.style },
  },
  // NEW DECISION NODE FOR SUNDAY
  {
    id: 'check-sunday-avail',
    data: { label: 'Disponibilità Straordinario?' },
    position: { x: 800, y: 560 },
    style: { ...nodeDefaults.style, background: COLOR_DECISION },
  },
  {
    id: 'sunday-staff',
    data: { label: 'Equipaggio a rientro (Straordinario)' },
    position: { x: 800, y: 660 }, // Moved down
    style: { ...nodeDefaults.style },
  },

  // --- LOGISTICS (Side info) ---
  {
    id: 'logistics',
    type: 'output',
    data: { label: 'Logistica: Basi Pistoia/Siena. Mezzo AF VF31198. Auto servizio autorizzata.' },
    position: { x: 850, y: 80 },
    style: { ...nodeDefaults.style, width: 200, borderStyle: 'dashed', background: '#f8fafc' },
  },

  // --- EXCEPTION HANDLING (The complex part) ---
  {
    id: 'absences',
    data: { label: 'EVENTO: Assenza Non Programmata (Malattia, ecc.)' },
    position: { x: 400, y: 650 },
    style: { ...nodeDefaults.style, background: '#fee2e2', borderColor: '#ef4444', fontWeight: 700, width: 250 },
  },
  {
    id: 'sodir-check',
    data: { label: 'SODIR verifica AFM (Pagine Statiche)' },
    position: { x: 400, y: 730 },
    style: { ...nodeDefaults.style },
  },
  {
    id: 'check-avail',
    data: { label: 'Personale Disponibile su AFM?' },
    position: { x: 400, y: 810 },
    style: { ...nodeDefaults.style, background: COLOR_DECISION },
  },
  
  // Available ->
  {
    id: 'assign-extra',
    data: { label: 'Impiego personale a rientro (Straordinario)' },
    position: { x: 200, y: 900 },
    style: { ...nodeDefaults.style, background: '#dcfce7', borderColor: '#166534' },
  },

  // Not Available ->
  {
    id: 'use-shift',
    data: { label: 'Utilizzo Risorse presenti in turno' },
    position: { x: 600, y: 900 },
    style: { ...nodeDefaults.style, background: '#ffedd5' },
  },
  {
    id: 'check-sufficient',
    data: { label: 'Risorse Sufficienti?' },
    position: { x: 600, y: 980 },
    style: { ...nodeDefaults.style, background: COLOR_DECISION },
  },
  
  // Not Sufficient ->
  {
    id: 'contact-socav',
    type: 'output',
    data: { label: 'SODIR richiede a SOCAV risorse da altri Nuclei' },
    position: { x: 600, y: 1100 },
    style: { ...nodeDefaults.style, background: '#f1f5f9', fontWeight: 700 },
  }
];

export const initialEdges: Edge[] = [
  { id: 'e1', source: 'start', target: 'planning', markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e2', source: 'planning', target: 'submission', markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e3', source: 'submission', target: 'check-time', markerEnd: { type: MarkerType.ArrowClosed } },
  
  // Time Split
  { id: 'e4', source: 'check-time', target: 'night-shift', label: 'Notte', style: { stroke: '#475569' } },
  { id: 'e5', source: 'check-time', target: 'day-shift', label: 'Giorno', style: { stroke: '#2563eb' } },

  // Night Logic
  { id: 'e6', source: 'night-shift', target: 'night-staff', type: 'smoothstep' },
  { id: 'e7', source: 'night-shift', target: 'night-recall', type: 'smoothstep' },

  // Day Logic
  { id: 'e8', source: 'day-shift', target: 'check-day-type', markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e9', source: 'check-day-type', target: 'standard-day', label: 'Lun-Sab' },
  { id: 'e10', source: 'check-day-type', target: 'sunday', label: 'Domenica' },
  
  // Modified Sunday Logic
  { id: 'e11', source: 'sunday', target: 'check-sunday-avail', markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e11-yes', source: 'check-sunday-avail', target: 'sunday-staff', label: 'Sì', style: { stroke: '#16a34a' } },
  { id: 'e11-no', source: 'check-sunday-avail', target: 'use-shift', label: 'No', style: { stroke: '#ea580c' } },

  // Connection to Absences (Conceptually flowing from operations)
  // We don't draw a direct line from daily ops to absences to keep it clean, but absences interrupt operations.
  
  // Absence Logic
  { id: 'e12', source: 'absences', target: 'sodir-check', markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e13', source: 'sodir-check', target: 'check-avail', markerEnd: { type: MarkerType.ArrowClosed } },
  
  { id: 'e14', source: 'check-avail', target: 'assign-extra', label: 'Sì', style: { stroke: '#16a34a' } },
  { id: 'e15', source: 'check-avail', target: 'use-shift', label: 'No', style: { stroke: '#ea580c' } },
  
  { id: 'e16', source: 'use-shift', target: 'check-sufficient', markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e17', source: 'check-sufficient', target: 'contact-socav', label: 'No', style: { stroke: '#dc2626', strokeWidth: 2 } },
  { id: 'e18', source: 'check-sufficient', target: 'standard-day', label: 'Sì', type: 'step', style: { strokeDasharray: '5,5' } }, // Back to normalish
];
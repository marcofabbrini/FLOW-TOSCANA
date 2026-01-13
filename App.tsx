import React, { useCallback, useState } from 'react';
import ReactFlow, { 
  Background, 
  Controls, 
  MiniMap, 
  useNodesState, 
  useEdgesState, 
  ConnectionMode,
  Node,
  Edge
} from 'reactflow';
import InfoPanel from './components/InfoPanel';
import { initialNodes, initialEdges } from './constants';

const App: React.FC = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, , onEdgesChange] = useEdgesState(initialEdges);
  const [editNode, setEditNode] = useState<{ id: string; label: string } | null>(null);

  // Fit view on load
  const onInit = useCallback((reactFlowInstance: any) => {
    reactFlowInstance.fitView({ padding: 0.2 });
  }, []);

  const onNodeDoubleClick = useCallback((event: React.MouseEvent, node: Node) => {
    setEditNode({ id: node.id, label: typeof node.data.label === 'string' ? node.data.label : '' });
  }, []);

  const handleLabelChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setEditNode((prev) => prev ? { ...prev, label: e.target.value } : null);
  };

  const saveLabel = () => {
    if (editNode) {
      setNodes((nds) =>
        nds.map((n) => {
          if (n.id === editNode.id) {
            return {
              ...n,
              data: {
                ...n.data,
                label: editNode.label,
              },
            };
          }
          return n;
        })
      );
      setEditNode(null);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      saveLabel();
    }
    if (e.key === 'Escape') {
      setEditNode(null);
    }
  };

  return (
    <div className="w-full h-screen relative bg-slate-50 overflow-hidden">
      {/* Header for mobile or print contexts */}
      <div className="absolute top-0 right-0 p-4 z-10 hidden md:block opacity-50 hover:opacity-100 transition-opacity">
        <h1 className="text-2xl font-bold text-slate-800 text-right">Diagramma Flusso Operativo</h1>
        <p className="text-sm text-slate-600 text-right">Direzione Regionale VVF Toscana</p>
      </div>

      <InfoPanel />

      <div className="w-full h-full">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onInit={onInit}
          onNodeDoubleClick={onNodeDoubleClick}
          connectionMode={ConnectionMode.Loose}
          fitView
          attributionPosition="bottom-right"
        >
          <Background color="#cbd5e1" gap={20} size={1} />
          <Controls className="bg-white border-slate-200 shadow-md text-slate-600" />
          <MiniMap 
            nodeStrokeColor={(n: Node) => {
              if (n.style?.background) return n.style.background as string;
              if (n.type === 'input') return '#dc2626';
              if (n.type === 'output') return '#1e293b';
              return '#eee';
            }}
            nodeColor={(n: Node) => {
              if (n.style?.background) return n.style.background as string;
              return '#fff';
            }}
            style={{ border: '1px solid #e2e8f0', borderRadius: '8px' }}
          />
        </ReactFlow>
      </div>

      {/* Edit Modal */}
      {editNode && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md border border-slate-200 overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="bg-slate-50 px-4 py-3 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-lg font-bold text-slate-800">Modifica Testo</h3>
              <button onClick={() => setEditNode(null)} className="text-slate-400 hover:text-slate-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
            <div className="p-4">
              <textarea
                className="w-full p-3 border border-slate-300 rounded-md text-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none text-center"
                rows={4}
                value={editNode.label}
                onChange={handleLabelChange}
                onKeyDown={handleKeyDown}
                autoFocus
                placeholder="Inserisci il testo del nodo..."
              />
              <p className="text-xs text-slate-400 mt-2 text-right">Premi Invio per salvare, Shift+Invio per a capo</p>
            </div>
            <div className="bg-slate-50 px-4 py-3 border-t border-slate-100 flex justify-end gap-2">
              <button
                onClick={() => setEditNode(null)}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-200 rounded-md transition-colors"
              >
                Annulla
              </button>
              <button
                onClick={saveLabel}
                className="px-4 py-2 text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 rounded-md shadow-sm transition-colors"
              >
                Salva Modifiche
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
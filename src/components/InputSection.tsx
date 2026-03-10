import { useState } from 'react';
import { HelpCircle } from 'lucide-react';

interface InputSectionProps {
  numProcesses: number;
  numResources: number;
  available: number[];
  maximum: number[][];
  allocation: number[][];
  onNumProcessesChange: (value: number) => void;
  onNumResourcesChange: (value: number) => void;
  onAvailableChange: (index: number, value: number) => void;
  onMaximumChange: (i: number, j: number, value: number) => void;
  onAllocationChange: (i: number, j: number, value: number) => void;
  onLoadExample: () => void;
  onReset: () => void;
}

export default function InputSection({
  numProcesses,
  numResources,
  available,
  maximum,
  allocation,
  onNumProcessesChange,
  onNumResourcesChange,
  onAvailableChange,
  onMaximumChange,
  onAllocationChange,
  onLoadExample,
  onReset
}: InputSectionProps) {
  const [showMatrices, setShowMatrices] = useState(false);
  const [tooltips, setTooltips] = useState<Record<string, boolean>>({});

  const handleGenerate = () => {
    if (numProcesses > 0 && numResources > 0) {
      setShowMatrices(true);
    }
  };

  const toggleTooltip = (key: string) => {
    setTooltips(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const Tooltip = ({ children, text }: { children: React.ReactNode, text: string }) => (
    <div className="relative inline-block">
      <button
        onClick={() => toggleTooltip(text)}
        className="ml-1 inline-flex items-center justify-center w-5 h-5 rounded-full bg-blue-200 text-blue-700 text-xs hover:bg-blue-300 transition-colors"
        title={text}
      >
        ?
      </button>
      {tooltips[text] && (
        <div className="absolute left-0 top-6 z-10 w-48 p-2 text-xs bg-gray-900 text-white rounded-lg shadow-lg">
          {text}
        </div>
      )}
    </div>
  );

  return (
    <div className="card-glass rounded-2xl shadow-xl p-8 mb-6 fade-in">
      <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
        Input Configuration
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
            Number of Processes (n)
            <Tooltip text="The number of processes in your system (typically 1-10)" />
          </label>
          <input
            type="number"
            min="1"
            max="10"
            value={numProcesses}
            onChange={(e) => {
              onNumProcessesChange(Math.max(1, parseInt(e.target.value) || 1));
              setShowMatrices(false);
            }}
            className="w-full px-4 py-3 border-2 border-blue-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white font-semibold"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
            Number of Resource Types (m)
            <Tooltip text="The different types of resources in your system (CPU, Memory, Disk, etc.)" />
          </label>
          <input
            type="number"
            min="1"
            max="10"
            value={numResources}
            onChange={(e) => {
              onNumResourcesChange(Math.max(1, parseInt(e.target.value) || 1));
              setShowMatrices(false);
            }}
            className="w-full px-4 py-3 border-2 border-blue-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white font-semibold"
          />
        </div>
      </div>

      <div className="flex gap-3 mb-6 flex-wrap">
        <button
          onClick={handleGenerate}
          className="btn-primary"
        >
          Generate Matrices
        </button>
        <button
          onClick={onLoadExample}
          className="btn-secondary"
        >
          Load Example
        </button>
        <button
          onClick={onReset}
          className="px-6 py-3 rounded-xl font-semibold transition-all duration-300 bg-gradient-to-r from-gray-400 to-gray-500 text-white hover:shadow-lg hover:from-gray-500 hover:to-gray-600 active:transform active:scale-95"
        >
          Reset
        </button>
      </div>

      {showMatrices && (
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-200">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
              Available Resources
              <Tooltip text="The total available units of each resource type in the system" />
            </h3>
            <div className="flex gap-3 flex-wrap">
              {available.map((val, i) => (
                <div key={i} className="flex flex-col items-center">
                  <label className="text-xs font-semibold text-blue-700 mb-2">Resource {i}</label>
                  <input
                    type="number"
                    min="0"
                    value={val}
                    onChange={(e) => onAvailableChange(i, Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-20 px-3 py-2 border-2 border-blue-300 rounded-lg text-center focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white font-semibold shadow-sm"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
              Maximum Demand Matrix
              <Tooltip text="The maximum units of each resource that each process may need" />
            </h3>
            <div className="overflow-x-auto">
              <table className="min-w-full border-2 border-purple-300 rounded-lg overflow-hidden shadow-md">
                <thead className="bg-gradient-to-r from-purple-400 to-pink-400">
                  <tr>
                    <th className="px-4 py-3 border border-purple-300 text-sm font-bold text-white">Process</th>
                    {Array.from({ length: numResources }, (_, i) => (
                      <th key={i} className="px-4 py-3 border border-purple-300 text-sm font-bold text-white">
                        R{i}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {maximum.map((row, i) => (
                    <tr key={i} className="hover:bg-purple-100 transition-colors">
                      <td className="px-4 py-3 border border-purple-300 text-center font-bold text-purple-700 bg-purple-50">
                        P{i}
                      </td>
                      {row.map((val, j) => (
                        <td key={j} className="px-2 py-3 border border-purple-300">
                          <input
                            type="number"
                            min="0"
                            value={val}
                            onChange={(e) => onMaximumChange(i, j, Math.max(0, parseInt(e.target.value) || 0))}
                            className="w-full px-2 py-2 text-center border-2 border-purple-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white font-semibold"
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border-2 border-orange-200">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
              Allocation Matrix
              <Tooltip text="The units of each resource currently allocated to each process" />
            </h3>
            <div className="overflow-x-auto">
              <table className="min-w-full border-2 border-orange-300 rounded-lg overflow-hidden shadow-md">
                <thead className="bg-gradient-to-r from-orange-400 to-red-400">
                  <tr>
                    <th className="px-4 py-3 border border-orange-300 text-sm font-bold text-white">Process</th>
                    {Array.from({ length: numResources }, (_, i) => (
                      <th key={i} className="px-4 py-3 border border-orange-300 text-sm font-bold text-white">
                        R{i}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {allocation.map((row, i) => (
                    <tr key={i} className="hover:bg-orange-100 transition-colors">
                      <td className="px-4 py-3 border border-orange-300 text-center font-bold text-orange-700 bg-orange-50">
                        P{i}
                      </td>
                      {row.map((val, j) => (
                        <td key={j} className="px-2 py-3 border border-orange-300">
                          <input
                            type="number"
                            min="0"
                            value={val}
                            onChange={(e) => onAllocationChange(i, j, Math.max(0, parseInt(e.target.value) || 0))}
                            className="w-full px-2 py-2 text-center border-2 border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white font-semibold"
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

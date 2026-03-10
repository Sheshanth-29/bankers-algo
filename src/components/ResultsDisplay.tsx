import { SafetyResult } from '../types';
import { CheckCircle, XCircle } from 'lucide-react';
import SafeSequenceTimeline from './SafeSequenceTimeline';

interface ResultsDisplayProps {
  result: SafetyResult | null;
  need: number[][];
  numResources: number;
  showSteps: boolean;
}

export default function ResultsDisplay({ result, need, numResources, showSteps }: ResultsDisplayProps) {
  if (!result) return null;

  return (
    <div className="space-y-6">
      <div className="card-glass rounded-2xl shadow-xl p-8 fade-in">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
          Safety Analysis Results
        </h2>

        <div className={`p-8 rounded-2xl mb-6 ${
          result.isSafe
            ? 'bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-500 card-success'
            : 'bg-gradient-to-br from-red-50 to-rose-50 border-2 border-red-500 card-danger'
        }`}>
          <div className="flex items-center gap-4">
            {result.isSafe ? (
              <CheckCircle className="text-green-600 flex-shrink-0" size={56} />
            ) : (
              <XCircle className="text-red-600 flex-shrink-0" size={56} />
            )}
            <div>
              <h3 className={`text-3xl font-bold ${result.isSafe ? 'text-green-800' : 'text-red-800'}`}>
                {result.isSafe ? 'SAFE STATE' : 'UNSAFE STATE'}
              </h3>
              <p className={`text-sm ${result.isSafe ? 'text-green-700' : 'text-red-700'}`}>
                {result.isSafe
                  ? 'System is in a safe state. No deadlock will occur.'
                  : 'System is in an UNSAFE state. Deadlock may occur!'}
              </p>
            </div>
          </div>
        </div>

        {result.isSafe && result.safeSequence.length > 0 && (
          <SafeSequenceTimeline safeSequence={result.safeSequence} />
        )}

        <div className="mt-8">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Need Matrix (Maximum - Allocation)</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full border-2 border-blue-300 rounded-lg overflow-hidden shadow-md">
              <thead className="bg-gradient-to-r from-blue-400 to-cyan-400">
                <tr>
                  <th className="px-4 py-3 border border-blue-300 text-sm font-bold text-white">Process</th>
                  {Array.from({ length: numResources }, (_, i) => (
                    <th key={i} className="px-4 py-3 border border-blue-300 text-sm font-bold text-white">
                      R{i}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {need.map((row, i) => (
                  <tr key={i} className="hover:bg-blue-50 transition-colors">
                    <td className="px-4 py-3 border border-blue-300 text-center font-bold text-blue-700 bg-blue-50">
                      P{i}
                    </td>
                    {row.map((val, j) => (
                      <td key={j} className="px-4 py-3 border border-blue-300 text-center font-semibold text-gray-800">
                        {val}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {showSteps && result.steps.length > 0 && (
        <div className="card-glass rounded-2xl shadow-xl p-8 fade-in">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Algorithm Execution Steps</h3>
          <div className="space-y-4">
            {result.steps.map((step, index) => (
              <div
                key={index}
                className="p-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border-2 border-blue-200 hover:shadow-lg transition-all"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg font-bold text-sm">
                    Step {index + 1}
                  </span>
                  <span className="font-bold text-lg text-gray-800">Process P{step.processId}</span>
                  {step.canFinish && (
                    <CheckCircle className="text-green-600 ml-auto" size={24} />
                  )}
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="bg-white rounded-lg p-3 border border-blue-200">
                    <span className="font-bold text-blue-700 block mb-1">Work Vector:</span>
                    <span className="text-gray-700 font-mono">[{step.work.join(', ')}]</span>
                  </div>
                  <div className="bg-white rounded-lg p-3 border border-blue-200">
                    <span className="font-bold text-blue-700 block mb-1">Need:</span>
                    <span className="text-gray-700 font-mono">[{step.need.join(', ')}]</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

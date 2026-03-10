import { useState } from 'react';
import { RequestResult } from '../types';
import { CheckCircle, XCircle, ArrowRight } from 'lucide-react';

interface RequestSectionProps {
  numProcesses: number;
  numResources: number;
  onRequest: (processId: number, request: number[]) => void;
  requestResult: RequestResult | null;
}

export default function RequestSection({ numProcesses, numResources, onRequest, requestResult }: RequestSectionProps) {
  const [selectedProcess, setSelectedProcess] = useState(0);
  const [requestVector, setRequestVector] = useState<number[]>(Array(numResources).fill(0));

  const handleRequest = () => {
    onRequest(selectedProcess, requestVector);
  };

  const handleRequestChange = (index: number, value: number) => {
    const newRequest = [...requestVector];
    newRequest[index] = Math.max(0, value);
    setRequestVector(newRequest);
  };

  return (
    <div className="card-glass rounded-2xl shadow-xl p-8 mb-6 fade-in">
      <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
        Resource Request Simulator
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
          <label className="block text-sm font-bold text-purple-800 mb-3">
            Select Process
          </label>
          <select
            value={selectedProcess}
            onChange={(e) => setSelectedProcess(parseInt(e.target.value))}
            className="w-full px-4 py-3 border-2 border-purple-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all bg-white font-semibold"
          >
            {Array.from({ length: numProcesses }, (_, i) => (
              <option key={i} value={i}>
                Process P{i}
              </option>
            ))}
          </select>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl p-6 border-2 border-orange-200">
          <label className="block text-sm font-bold text-orange-800 mb-3">
            Request Vector
          </label>
          <div className="flex gap-3 flex-wrap">
            {requestVector.map((val, i) => (
              <div key={i} className="flex flex-col items-center">
                <label className="text-xs font-semibold text-orange-700 mb-2">R{i}</label>
                <input
                  type="number"
                  min="0"
                  value={val}
                  onChange={(e) => handleRequestChange(i, parseInt(e.target.value) || 0)}
                  className="w-20 px-3 py-2 border-2 border-orange-300 rounded-lg text-center focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all bg-white font-semibold"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={handleRequest}
        className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-xl font-bold text-lg transition-all duration-300 hover:from-blue-700 hover:to-purple-700 active:transform active:scale-95"
      >
        Request Resources
      </button>

      {requestResult && (
        <div className={`mt-8 p-8 rounded-2xl fade-in ${
          requestResult.granted
            ? 'bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-500 card-success'
            : 'bg-gradient-to-br from-red-50 to-rose-50 border-2 border-red-500 card-danger'
        }`}>
          <div className="flex items-start gap-4 mb-4">
            {requestResult.granted ? (
              <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={40} />
            ) : (
              <XCircle className="text-red-600 flex-shrink-0 mt-1" size={40} />
            )}
            <div className="flex-1">
              <h3 className={`text-2xl font-bold mb-2 ${requestResult.granted ? 'text-green-800' : 'text-red-800'}`}>
                {requestResult.granted ? 'Request Granted' : 'Request Denied'}
              </h3>
              <p className={`text-sm ${requestResult.granted ? 'text-green-700' : 'text-red-700'}`}>
                {requestResult.message}
              </p>
            </div>
          </div>

          {requestResult.granted && requestResult.safetyResult && (
            <div className="mt-6 pt-6 border-t-2 border-green-200">
              <p className="text-sm font-bold text-green-800 mb-4 flex items-center gap-2">
                <ArrowRight size={20} />
                New Safe Sequence After Resource Allocation:
              </p>
              <div className="flex items-center gap-2 flex-wrap">
                {requestResult.safetyResult.safeSequence.map((pid, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <span className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg font-bold text-sm shadow-md">
                      P{pid}
                    </span>
                    {index < requestResult.safetyResult!.safeSequence.length - 1 && (
                      <span className="text-green-600 text-lg">→</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

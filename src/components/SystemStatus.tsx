import { CheckCircle2, AlertCircle, Zap } from 'lucide-react';

interface SystemStatusProps {
  isSafe: boolean;
  totalProcesses: number;
  availableResources: number[];
  allocationMatrix: number[][];
}

export default function SystemStatus({
  isSafe,
  totalProcesses,
  availableResources,
  allocationMatrix
}: SystemStatusProps) {
  const totalAllocated = availableResources.length > 0
    ? allocationMatrix.reduce((sum, row) => sum + row.reduce((a, b) => a + b, 0), 0)
    : 0;

  const totalAvailable = availableResources.reduce((a, b) => a + b, 0);
  const utilizationPercent = totalAvailable > 0 ? Math.round((totalAllocated / (totalAllocated + totalAvailable)) * 100) : 0;
  const deadlockRisk = utilizationPercent > 80 ? 'High' : utilizationPercent > 50 ? 'Medium' : 'Low';
  const riskColor = deadlockRisk === 'High' ? 'text-red-600' : deadlockRisk === 'Medium' ? 'text-orange-600' : 'text-green-600';

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 fade-in">
      <div className={`rounded-2xl shadow-lg p-8 ${isSafe ? 'card-success bg-gradient-to-br from-green-50 to-emerald-50' : 'card-danger bg-gradient-to-br from-red-50 to-rose-50'}`}>
        <div className="flex items-center gap-4 mb-4">
          {isSafe ? (
            <CheckCircle2 className="text-green-600" size={48} />
          ) : (
            <AlertCircle className="text-red-600" size={48} />
          )}
          <div>
            <p className={`text-sm font-semibold ${isSafe ? 'text-green-700' : 'text-red-700'}`}>
              System Status
            </p>
            <h3 className={`text-3xl font-bold ${isSafe ? 'text-green-800' : 'text-red-800'}`}>
              {isSafe ? 'SAFE' : 'UNSAFE'}
            </h3>
          </div>
        </div>
        <p className={`text-sm ${isSafe ? 'text-green-700' : 'text-red-700'}`}>
          {isSafe
            ? 'System is in a safe state. No deadlock will occur.'
            : 'System is in an unsafe state. Deadlock may occur!'}
        </p>
      </div>

      <div className="rounded-2xl shadow-lg p-8 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="flex items-center gap-4 mb-4">
          <Zap className="text-blue-600" size={48} />
          <div>
            <p className="text-sm font-semibold text-blue-700">Resource Utilization</p>
            <h3 className="text-3xl font-bold text-blue-800">{utilizationPercent}%</h3>
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-sm text-blue-700">
            <span className="font-semibold">Processes:</span> {totalProcesses}
          </p>
          <p className="text-sm text-blue-700">
            <span className="font-semibold">Total Available:</span> {totalAvailable}
          </p>
          <p className="text-sm text-blue-700">
            <span className="font-semibold">Total Allocated:</span> {totalAllocated}
          </p>
        </div>
      </div>

      <div className="rounded-2xl shadow-lg p-8 bg-gradient-to-br from-purple-50 to-pink-50 md:col-span-2">
        <div className="mb-4">
          <p className="text-sm font-semibold text-purple-700 mb-2">Deadlock Risk Assessment</p>
          <div className="flex items-center gap-3">
            <div className="flex-1 bg-gray-200 rounded-full h-3 overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${
                  deadlockRisk === 'High'
                    ? 'bg-gradient-to-r from-red-500 to-rose-500'
                    : deadlockRisk === 'Medium'
                    ? 'bg-gradient-to-r from-orange-500 to-yellow-500'
                    : 'bg-gradient-to-r from-green-500 to-emerald-500'
                }`}
                style={{ width: `${utilizationPercent}%` }}
              />
            </div>
            <span className={`font-bold text-lg ${riskColor}`}>{deadlockRisk}</span>
          </div>
        </div>
        <div className="text-xs text-purple-700">
          <p>Low Risk: 0-50% | Medium Risk: 50-80% | High Risk: 80-100%</p>
        </div>
      </div>
    </div>
  );
}

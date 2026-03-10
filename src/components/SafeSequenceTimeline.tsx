import { CheckCircle2, ArrowRight } from 'lucide-react';

interface SafeSequenceTimelineProps {
  safeSequence: number[];
}

export default function SafeSequenceTimeline({ safeSequence }: SafeSequenceTimelineProps) {
  return (
    <div className="rounded-2xl shadow-lg p-8 bg-gradient-to-r from-green-50 to-emerald-50 fade-in">
      <h3 className="text-xl font-bold text-gray-800 mb-6">Execution Timeline</h3>

      <div className="relative">
        <div className="absolute top-12 left-0 right-0 h-1 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full" />

        <div className="relative flex items-center justify-between gap-2">
          {safeSequence.map((processId, index) => (
            <div key={index} className="flex flex-col items-center flex-1">
              <div className="relative z-10 mb-4">
                <div className="animate-pulse">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:scale-110">
                    <span className="text-white font-bold text-lg">P{processId}</span>
                  </div>
                </div>
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-sm font-semibold text-green-700">
                  Step {index + 1}
                </div>
              </div>

              {index < safeSequence.length - 1 && (
                <div className="absolute top-0 left-1/2 w-12 h-20 flex items-center justify-center pointer-events-none">
                  <ArrowRight className="text-green-500 rotate-90" size={24} />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t-2 border-green-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-white rounded-lg border-2 border-green-200">
              <p className="text-sm text-gray-600 font-medium mb-1">Total Processes</p>
              <p className="text-2xl font-bold text-green-600">{safeSequence.length}</p>
            </div>
            <div className="text-center p-4 bg-white rounded-lg border-2 border-green-200">
              <p className="text-sm text-gray-600 font-medium mb-1">First to Execute</p>
              <p className="text-2xl font-bold text-green-600">P{safeSequence[0]}</p>
            </div>
            <div className="text-center p-4 bg-white rounded-lg border-2 border-green-200">
              <p className="text-sm text-gray-600 font-medium mb-1">Last to Execute</p>
              <p className="text-2xl font-bold text-green-600">P{safeSequence[safeSequence.length - 1]}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

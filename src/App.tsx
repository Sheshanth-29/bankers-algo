import { useState } from 'react';
import { BankersInput, SafetyResult, RequestResult } from './types';
import { calculateNeed, checkSafety, requestResources } from './utils/bankersAlgorithm';
import InputSection from './components/InputSection';
import ResultsDisplay from './components/ResultsDisplay';
import RequestSection from './components/RequestSection';
import ResourceChart from './components/ResourceChart';
import ProcessChart from './components/ProcessChart';
import SystemStatus from './components/SystemStatus';
import { Shield } from 'lucide-react';
import backgroundImage from './background.jpg';

function App() {
  const [numProcesses, setNumProcesses] = useState(5);
  const [numResources, setNumResources] = useState(3);
  const [available, setAvailable] = useState<number[]>(Array(3).fill(0));
  const [maximum, setMaximum] = useState<number[][]>(
    Array(5).fill(null).map(() => Array(3).fill(0))
  );
  const [allocation, setAllocation] = useState<number[][]>(
    Array(5).fill(null).map(() => Array(3).fill(0))
  );
  const [safetyResult, setSafetyResult] = useState<SafetyResult | null>(null);
  const [requestResult, setRequestResult] = useState<RequestResult | null>(null);
  const [showSteps, setShowSteps] = useState(false);

  const handleNumProcessesChange = (value: number) => {
    setNumProcesses(value);
    setMaximum(Array(value).fill(null).map(() => Array(numResources).fill(0)));
    setAllocation(Array(value).fill(null).map(() => Array(numResources).fill(0)));
    setSafetyResult(null);
    setRequestResult(null);
  };

  const handleNumResourcesChange = (value: number) => {
    setNumResources(value);
    setAvailable(Array(value).fill(0));
    setMaximum(Array(numProcesses).fill(null).map(() => Array(value).fill(0)));
    setAllocation(Array(numProcesses).fill(null).map(() => Array(value).fill(0)));
    setSafetyResult(null);
    setRequestResult(null);
  };

  const handleAvailableChange = (index: number, value: number) => {
    const newAvailable = [...available];
    newAvailable[index] = value;
    setAvailable(newAvailable);
  };

  const handleMaximumChange = (i: number, j: number, value: number) => {
    const newMaximum = maximum.map(row => [...row]);
    newMaximum[i][j] = value;
    setMaximum(newMaximum);
  };

  const handleAllocationChange = (i: number, j: number, value: number) => {
    const newAllocation = allocation.map(row => [...row]);
    newAllocation[i][j] = value;
    setAllocation(newAllocation);
  };

  const handleCheckSafety = () => {
    const input: BankersInput = {
      numProcesses,
      numResources,
      available,
      maximum,
      allocation
    };
    const result = checkSafety(input);
    setSafetyResult(result);
    setRequestResult(null);
  };

  const handleRequest = (processId: number, request: number[]) => {
    const input: BankersInput = {
      numProcesses,
      numResources,
      available,
      maximum,
      allocation
    };
    const result = requestResources(input, processId, request);
    setRequestResult(result);

    if (result.granted && result.newState) {
      setAvailable(result.newState.available);
      setAllocation(result.newState.allocation);
    }
  };

  const handleLoadExample = () => {
    setNumProcesses(5);
    setNumResources(3);
    setAvailable([3, 3, 2]);
    setMaximum([
      [7, 5, 3],
      [3, 2, 2],
      [9, 0, 2],
      [2, 2, 2],
      [4, 3, 3]
    ]);
    setAllocation([
      [0, 1, 0],
      [2, 0, 0],
      [3, 0, 2],
      [2, 1, 1],
      [0, 0, 2]
    ]);
    setSafetyResult(null);
    setRequestResult(null);
  };

  const handleReset = () => {
    setAvailable(Array(numResources).fill(0));
    setMaximum(Array(numProcesses).fill(null).map(() => Array(numResources).fill(0)));
    setAllocation(Array(numProcesses).fill(null).map(() => Array(numResources).fill(0)));
    setSafetyResult(null);
    setRequestResult(null);
  };

  const need = calculateNeed(maximum, allocation);

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
      }}
    >
      <div className="absolute inset-0 opacity-10 bg-grid-pattern"></div>
      <div className="container mx-auto px-4 py-8 relative z-10">
        <div className="text-center mb-8 animate-fade-in">
          <div className="flex items-center justify-center gap-3 mb-4 float">
            <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 shadow-2xl">
              <Shield className="text-white" size={48} />
            </div>
            <div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Banker's Algorithm Simulator
              </h1>
            </div>
          </div>
          <p className="text-white max-w-2xl mx-auto text-lg leading-relaxed">
            A sophisticated deadlock avoidance algorithm that tests system safety by simulating
            resource allocation with predetermined maximum claims.
          </p>
        </div>

        <InputSection
          numProcesses={numProcesses}
          numResources={numResources}
          available={available}
          maximum={maximum}
          allocation={allocation}
          onNumProcessesChange={handleNumProcessesChange}
          onNumResourcesChange={handleNumResourcesChange}
          onAvailableChange={handleAvailableChange}
          onMaximumChange={handleMaximumChange}
          onAllocationChange={handleAllocationChange}
          onLoadExample={handleLoadExample}
          onReset={handleReset}
        />

        <div className="card-glass rounded-2xl shadow-xl p-6 mb-6 fade-in">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <button
              onClick={handleCheckSafety}
              className="btn-primary w-full md:w-auto"
            >
              Check Safe State
            </button>
            <label className="flex items-center gap-3 cursor-pointer bg-gradient-to-r from-blue-50 to-purple-50 px-6 py-3 rounded-xl border-2 border-blue-200 hover:shadow-md transition-all">
              <input
                type="checkbox"
                checked={showSteps}
                onChange={(e) => setShowSteps(e.target.checked)}
                className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
              />
              <span className="font-semibold text-gray-700">Show Execution Steps</span>
            </label>
          </div>
        </div>

        {safetyResult && (
          <>
            <SystemStatus
              isSafe={safetyResult.isSafe}
              totalProcesses={numProcesses}
              availableResources={available}
              allocationMatrix={allocation}
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 my-6">
              <ResourceChart
                available={available}
                allocation={allocation}
                maximum={maximum}
                numResources={numResources}
              />
              <ProcessChart
                allocation={allocation}
                maximum={maximum}
                numProcesses={numProcesses}
              />
            </div>

            <ResultsDisplay
              result={safetyResult}
              need={need}
              numResources={numResources}
              showSteps={showSteps}
            />
          </>
        )}

        {safetyResult && safetyResult.isSafe && (
          <RequestSection
            numProcesses={numProcesses}
            numResources={numResources}
            onRequest={handleRequest}
            requestResult={requestResult}
          />
        )}

        <footer className="text-center text-gray-600 text-sm mt-12 py-6 border-t border-gray-300">
          <p className="font-medium text-white">Developed by Sheshanth S</p>
        </footer>
      </div>
    </div>
  );
}

export default App;

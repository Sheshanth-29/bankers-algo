export interface BankersInput {
  numProcesses: number;
  numResources: number;
  available: number[];
  maximum: number[][];
  allocation: number[][];
}

export interface SafetyResult {
  isSafe: boolean;
  safeSequence: number[];
  steps: SafetyStep[];
}

export interface SafetyStep {
  processId: number;
  work: number[];
  need: number[];
  canFinish: boolean;
}

export interface RequestResult {
  granted: boolean;
  message: string;
  newState?: BankersInput;
  safetyResult?: SafetyResult;
}

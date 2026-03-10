import { BankersInput, SafetyResult, SafetyStep, RequestResult } from '../types';

export function calculateNeed(maximum: number[][], allocation: number[][]): number[][] {
  const need: number[][] = [];
  for (let i = 0; i < maximum.length; i++) {
    need[i] = [];
    for (let j = 0; j < maximum[0].length; j++) {
      need[i][j] = maximum[i][j] - allocation[i][j];
    }
  }
  return need;
}

export function checkSafety(input: BankersInput): SafetyResult {
  const { numProcesses, numResources, available, maximum, allocation } = input;
  const need = calculateNeed(maximum, allocation);

  const work = [...available];
  const finish = new Array(numProcesses).fill(false);
  const safeSequence: number[] = [];
  const steps: SafetyStep[] = [];

  let count = 0;

  while (count < numProcesses) {
    let found = false;

    for (let i = 0; i < numProcesses; i++) {
      if (!finish[i]) {
        let canAllocate = true;

        for (let j = 0; j < numResources; j++) {
          if (need[i][j] > work[j]) {
            canAllocate = false;
            break;
          }
        }

        if (canAllocate) {
          steps.push({
            processId: i,
            work: [...work],
            need: [...need[i]],
            canFinish: true
          });

          for (let j = 0; j < numResources; j++) {
            work[j] += allocation[i][j];
          }

          finish[i] = true;
          safeSequence.push(i);
          found = true;
          count++;
        }
      }
    }

    if (!found) {
      return {
        isSafe: false,
        safeSequence: [],
        steps
      };
    }
  }

  return {
    isSafe: true,
    safeSequence,
    steps
  };
}

export function requestResources(
  input: BankersInput,
  processId: number,
  request: number[]
): RequestResult {
  const { numResources, available, maximum, allocation } = input;
  const need = calculateNeed(maximum, allocation);

  for (let i = 0; i < numResources; i++) {
    if (request[i] > need[processId][i]) {
      return {
        granted: false,
        message: `Request denied: Process P${processId} has exceeded its maximum claim for resource ${i}.`
      };
    }
  }

  for (let i = 0; i < numResources; i++) {
    if (request[i] > available[i]) {
      return {
        granted: false,
        message: `Request denied: Not enough resources available. Process P${processId} must wait.`
      };
    }
  }

  const newAvailable = [...available];
  const newAllocation = allocation.map(row => [...row]);

  for (let i = 0; i < numResources; i++) {
    newAvailable[i] -= request[i];
    newAllocation[processId][i] += request[i];
  }

  const newState: BankersInput = {
    ...input,
    available: newAvailable,
    allocation: newAllocation
  };

  const safetyResult = checkSafety(newState);

  if (safetyResult.isSafe) {
    return {
      granted: true,
      message: `Request safely granted to Process P${processId}. System remains in safe state.`,
      newState,
      safetyResult
    };
  } else {
    return {
      granted: false,
      message: `Request denied to avoid deadlock. Granting this request would leave the system in an unsafe state.`
    };
  }
}

export type OperationOutcomeSeverity =
    | 'fatal'
    | 'error'
    | 'warning'
    | 'information';

export type OperationOutcomeCode =
    | 'invalid'
    | 'structure'
    | 'required'
    | 'not-found'
    | 'exception'
    | 'processing';

export interface OperationOutcome {
    resourceType: 'OperationOutcome';
    issue: Array<{
        severity: OperationOutcomeSeverity;
        code: OperationOutcomeCode;
        diagnostics: string;
        expression?: string[];
    }>;
}

export function operationOutcome(
    code: OperationOutcomeCode,
    diagnostics: string,
    expression?: string[],
    severity: OperationOutcomeSeverity = 'error',
): OperationOutcome {
    return {
        resourceType: 'OperationOutcome',
        issue: [
            {
                severity,
                code,
                diagnostics,
                ...(expression ? { expression } : {}),
            },
        ],
    };
}

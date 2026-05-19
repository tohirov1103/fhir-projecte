"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.operationOutcome = operationOutcome;
function operationOutcome(code, diagnostics, expression, severity = 'error') {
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

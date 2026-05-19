"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PatientService = void 0;
const common_1 = require("@nestjs/common");
const crypto_1 = require("crypto");
const operation_outcome_1 = require("../operation-outcome");
let PatientService = class PatientService {
    create(input) {
        const validationError = this.validateCreateInput(input);
        if (validationError) {
            return validationError;
        }
        return {
            ...input,
            id: (0, crypto_1.randomUUID)(),
            meta: {
                versionId: '1',
                lastUpdated: new Date().toISOString(),
            },
        };
    }
    validateCreateInput(input) {
        if (!input || input.resourceType !== 'Patient') {
            return (0, operation_outcome_1.operationOutcome)('invalid', 'resourceType must be Patient', ['Patient.resourceType']);
        }
        if (!input.name || input.name.length === 0) {
            return (0, operation_outcome_1.operationOutcome)('required', 'Patient.name is required for this demo API', ['Patient.name']);
        }
        if (input.birthDate && !/^\d{4}-\d{2}-\d{2}$/.test(input.birthDate)) {
            return (0, operation_outcome_1.operationOutcome)('invalid', 'Patient.birthDate must use YYYY-MM-DD format', ['Patient.birthDate']);
        }
        return null;
    }
};
exports.PatientService = PatientService;
exports.PatientService = PatientService = __decorate([
    (0, common_1.Injectable)()
], PatientService);

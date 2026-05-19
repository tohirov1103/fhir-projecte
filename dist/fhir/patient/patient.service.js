"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PatientService = void 0;
const common_1 = require("@nestjs/common");
const crypto_1 = require("crypto");
const operation_outcome_1 = require("../common/operation-outcome");
const runtime_1 = require("../common/runtime");
const patient_store_1 = require("./patient.store");
const VALID_GENDERS = new Set(['male', 'female', 'other', 'unknown']);
let PatientService = class PatientService {
    constructor(patientStore) {
        this.patientStore = patientStore;
    }
    create(input) {
        const validationError = this.validateInput(input);
        if (validationError) {
            return validationError;
        }
        const patient = {
            ...input,
            id: (0, crypto_1.randomUUID)(),
            meta: {
                versionId: '1',
                lastUpdated: new Date().toISOString(),
            },
        };
        return this.patientStore.create(patient);
    }
    update(id, input) {
        const existing = this.patientStore.findById(id);
        if (!existing) {
            return (0, operation_outcome_1.operationOutcome)('not-found', `Patient/${id} was not found`, ['Patient.id']);
        }
        const validationError = this.validateInput(input);
        if (validationError) {
            return validationError;
        }
        if ((0, runtime_1.isRecord)(input) && input.id !== undefined && input.id !== id) {
            return (0, operation_outcome_1.operationOutcome)('invalid', 'Patient.id in the request body must match the URL id', ['Patient.id']);
        }
        const nextVersion = String(Number(existing.meta?.versionId ?? '1') + 1);
        const patient = {
            ...input,
            id,
            meta: {
                versionId: nextVersion,
                lastUpdated: new Date().toISOString(),
            },
        };
        return this.patientStore.update(patient);
    }
    findById(id) {
        const patient = this.patientStore.findById(id);
        if (!patient) {
            return (0, operation_outcome_1.operationOutcome)('not-found', `Patient/${id} was not found`, ['Patient.id']);
        }
        return patient;
    }
    search(params) {
        return this.patientStore.search(params);
    }
    validateInput(input) {
        if (!(0, runtime_1.isRecord)(input) || input.resourceType !== 'Patient') {
            return (0, operation_outcome_1.operationOutcome)('invalid', 'resourceType must be Patient', ['Patient.resourceType']);
        }
        if (!Array.isArray(input.identifier) || input.identifier.length === 0) {
            return (0, operation_outcome_1.operationOutcome)('required', 'Patient.identifier is required for this demo API', ['Patient.identifier']);
        }
        const invalidIdentifier = input.identifier.some((identifier) => !(0, runtime_1.isRecord)(identifier) || !(0, runtime_1.isNonEmptyString)(identifier.value));
        if (invalidIdentifier) {
            return (0, operation_outcome_1.operationOutcome)('invalid', 'Each Patient.identifier item must include a non-empty value', ['Patient.identifier.value']);
        }
        if (!Array.isArray(input.name) || input.name.length === 0) {
            return (0, operation_outcome_1.operationOutcome)('required', 'Patient.name is required for this demo API', ['Patient.name']);
        }
        const invalidName = input.name.some((name) => {
            if (!(0, runtime_1.isRecord)(name)) {
                return true;
            }
            const given = Array.isArray(name.given) ? name.given : [];
            return !(0, runtime_1.isNonEmptyString)(name.family) && !given.some(runtime_1.isNonEmptyString);
        });
        if (invalidName) {
            return (0, operation_outcome_1.operationOutcome)('invalid', 'Each Patient.name item must include family or given', ['Patient.name']);
        }
        if (input.gender !== undefined && !VALID_GENDERS.has(String(input.gender))) {
            return (0, operation_outcome_1.operationOutcome)('invalid', 'Patient.gender must be male, female, other, or unknown', ['Patient.gender']);
        }
        if (input.birthDate !== undefined) {
            if (!(0, runtime_1.isNonEmptyString)(input.birthDate) || !(0, runtime_1.isValidFhirDate)(input.birthDate)) {
                return (0, operation_outcome_1.operationOutcome)('invalid', 'Patient.birthDate must use a valid YYYY-MM-DD date', ['Patient.birthDate']);
            }
        }
        return null;
    }
};
exports.PatientService = PatientService;
exports.PatientService = PatientService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [patient_store_1.PatientStore])
], PatientService);

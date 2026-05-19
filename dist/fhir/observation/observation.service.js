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
exports.ObservationService = void 0;
const common_1 = require("@nestjs/common");
const crypto_1 = require("crypto");
const operation_outcome_1 = require("../common/operation-outcome");
const runtime_1 = require("../common/runtime");
const patient_store_1 = require("../patient/patient.store");
const observation_store_1 = require("./observation.store");
const VALID_STATUSES = new Set([
    'registered',
    'preliminary',
    'final',
    'amended',
    'corrected',
    'cancelled',
    'entered-in-error',
    'unknown',
]);
let ObservationService = class ObservationService {
    constructor(observationStore, patientStore) {
        this.observationStore = observationStore;
        this.patientStore = patientStore;
    }
    create(input) {
        const validationError = this.validateInput(input);
        if (validationError) {
            return validationError;
        }
        const observation = {
            ...input,
            id: (0, crypto_1.randomUUID)(),
            meta: {
                versionId: '1',
                lastUpdated: new Date().toISOString(),
            },
        };
        return this.observationStore.create(observation);
    }
    findById(id) {
        const observation = this.observationStore.findById(id);
        if (!observation) {
            return (0, operation_outcome_1.operationOutcome)('not-found', `Observation/${id} was not found`, ['Observation.id']);
        }
        return observation;
    }
    search(params) {
        return this.observationStore.search(params);
    }
    validateInput(input) {
        if (!(0, runtime_1.isRecord)(input) || input.resourceType !== 'Observation') {
            return (0, operation_outcome_1.operationOutcome)('invalid', 'resourceType must be Observation', ['Observation.resourceType']);
        }
        if (!(0, runtime_1.isNonEmptyString)(input.status) || !VALID_STATUSES.has(input.status)) {
            return (0, operation_outcome_1.operationOutcome)('invalid', 'Observation.status must be a valid FHIR observation status', ['Observation.status']);
        }
        if (!(0, runtime_1.isRecord)(input.code)) {
            return (0, operation_outcome_1.operationOutcome)('required', 'Observation.code is required', ['Observation.code']);
        }
        const hasText = (0, runtime_1.isNonEmptyString)(input.code.text);
        const hasCoding = Array.isArray(input.code.coding) &&
            input.code.coding.some((coding) => (0, runtime_1.isRecord)(coding) && (0, runtime_1.isNonEmptyString)(coding.code));
        if (!hasText && !hasCoding) {
            return (0, operation_outcome_1.operationOutcome)('invalid', 'Observation.code must include text or at least one coding.code', ['Observation.code']);
        }
        if (!(0, runtime_1.isRecord)(input.subject) || !(0, runtime_1.isNonEmptyString)(input.subject.reference)) {
            return (0, operation_outcome_1.operationOutcome)('required', 'Observation.subject.reference is required', ['Observation.subject.reference']);
        }
        const patientId = this.extractPatientId(input.subject.reference);
        if (!patientId) {
            return (0, operation_outcome_1.operationOutcome)('invalid', 'Observation.subject.reference must use Patient/{id}', ['Observation.subject.reference']);
        }
        if (!this.patientStore.findById(patientId)) {
            return (0, operation_outcome_1.operationOutcome)('not-found', `${input.subject.reference} was not found`, ['Observation.subject.reference']);
        }
        if (input.valueQuantity !== undefined) {
            if (!(0, runtime_1.isRecord)(input.valueQuantity) || typeof input.valueQuantity.value !== 'number') {
                return (0, operation_outcome_1.operationOutcome)('invalid', 'Observation.valueQuantity.value must be a number when valueQuantity is provided', ['Observation.valueQuantity.value']);
            }
        }
        if (input.effectiveDateTime !== undefined) {
            const timestamp = Date.parse(String(input.effectiveDateTime));
            if (!(0, runtime_1.isNonEmptyString)(input.effectiveDateTime) || Number.isNaN(timestamp)) {
                return (0, operation_outcome_1.operationOutcome)('invalid', 'Observation.effectiveDateTime must be a valid date-time', ['Observation.effectiveDateTime']);
            }
        }
        return null;
    }
    extractPatientId(reference) {
        const match = /^Patient\/([A-Za-z0-9-.]{1,128})$/.exec(reference);
        return match?.[1] ?? null;
    }
};
exports.ObservationService = ObservationService;
exports.ObservationService = ObservationService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [observation_store_1.ObservationStore,
        patient_store_1.PatientStore])
], ObservationService);

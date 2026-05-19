import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { operationOutcome, OperationOutcome } from '../common/operation-outcome';
import { isNonEmptyString, isRecord } from '../common/runtime';
import { PatientStore } from '../patient/patient.store';
import {
    CreateObservationInput,
    Observation,
    ObservationSearchParams,
} from './observation.types';
import { ObservationStore } from './observation.store';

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

@Injectable()
export class ObservationService {
    constructor(
        private readonly observationStore: ObservationStore,
        private readonly patientStore: PatientStore,
    ) {}

    create(input: unknown): Observation | OperationOutcome {
        const validationError = this.validateInput(input);

        if (validationError) {
            return validationError;
        }

        const observation: Observation & { id: string } = {
            ...(input as CreateObservationInput),
            id: randomUUID(),
            meta: {
                versionId: '1',
                lastUpdated: new Date().toISOString(),
            },
        };

        return this.observationStore.create(observation);
    }

    findById(id: string): Observation | OperationOutcome {
        const observation = this.observationStore.findById(id);

        if (!observation) {
            return operationOutcome(
                'not-found',
                `Observation/${id} was not found`,
                ['Observation.id'],
            );
        }

        return observation;
    }

    search(params: ObservationSearchParams): Observation[] {
        return this.observationStore.search(params);
    }

    private validateInput(input: unknown): OperationOutcome | null {
        if (!isRecord(input) || input.resourceType !== 'Observation') {
            return operationOutcome(
                'invalid',
                'resourceType must be Observation',
                ['Observation.resourceType'],
            );
        }

        if (!isNonEmptyString(input.status) || !VALID_STATUSES.has(input.status)) {
            return operationOutcome(
                'invalid',
                'Observation.status must be a valid FHIR observation status',
                ['Observation.status'],
            );
        }

        if (!isRecord(input.code)) {
            return operationOutcome(
                'required',
                'Observation.code is required',
                ['Observation.code'],
            );
        }

        const hasText = isNonEmptyString(input.code.text);
        const hasCoding =
            Array.isArray(input.code.coding) &&
            input.code.coding.some((coding) => isRecord(coding) && isNonEmptyString(coding.code));

        if (!hasText && !hasCoding) {
            return operationOutcome(
                'invalid',
                'Observation.code must include text or at least one coding.code',
                ['Observation.code'],
            );
        }

        if (!isRecord(input.subject) || !isNonEmptyString(input.subject.reference)) {
            return operationOutcome(
                'required',
                'Observation.subject.reference is required',
                ['Observation.subject.reference'],
            );
        }

        const patientId = this.extractPatientId(input.subject.reference);

        if (!patientId) {
            return operationOutcome(
                'invalid',
                'Observation.subject.reference must use Patient/{id}',
                ['Observation.subject.reference'],
            );
        }

        if (!this.patientStore.findById(patientId)) {
            return operationOutcome(
                'not-found',
                `${input.subject.reference} was not found`,
                ['Observation.subject.reference'],
            );
        }

        if (input.valueQuantity !== undefined) {
            if (!isRecord(input.valueQuantity) || typeof input.valueQuantity.value !== 'number') {
                return operationOutcome(
                    'invalid',
                    'Observation.valueQuantity.value must be a number when valueQuantity is provided',
                    ['Observation.valueQuantity.value'],
                );
            }
        }

        if (input.effectiveDateTime !== undefined) {
            const timestamp = Date.parse(String(input.effectiveDateTime));

            if (!isNonEmptyString(input.effectiveDateTime) || Number.isNaN(timestamp)) {
                return operationOutcome(
                    'invalid',
                    'Observation.effectiveDateTime must be a valid date-time',
                    ['Observation.effectiveDateTime'],
                );
            }
        }

        return null;
    }

    private extractPatientId(reference: string): string | null {
        const match = /^Patient\/([A-Za-z0-9-.]{1,128})$/.exec(reference);
        return match?.[1] ?? null;
    }
}

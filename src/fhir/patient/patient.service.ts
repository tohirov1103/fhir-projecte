import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { operationOutcome, OperationOutcome } from '../common/operation-outcome';
import { isNonEmptyString, isRecord, isValidFhirDate } from '../common/runtime';
import {
    CreatePatientInput,
    Patient,
    PatientSearchParams,
    UpdatePatientInput,
} from './patient.types';
import { PatientStore } from './patient.store';

const VALID_GENDERS = new Set(['male', 'female', 'other', 'unknown']);

@Injectable()
export class PatientService {
    constructor(private readonly patientStore: PatientStore) {}

    create(input: unknown): Patient | OperationOutcome {
        const validationError = this.validateInput(input);

        if (validationError) {
            return validationError;
        }

        const patient: Patient & { id: string } = {
            ...(input as CreatePatientInput),
            id: randomUUID(),
            meta: {
                versionId: '1',
                lastUpdated: new Date().toISOString(),
            },
        };

        return this.patientStore.create(patient);
    }

    update(id: string, input: unknown): Patient | OperationOutcome {
        const existing = this.patientStore.findById(id);

        if (!existing) {
            return operationOutcome('not-found', `Patient/${id} was not found`, ['Patient.id']);
        }

        const validationError = this.validateInput(input);

        if (validationError) {
            return validationError;
        }

        if (isRecord(input) && input.id !== undefined && input.id !== id) {
            return operationOutcome(
                'invalid',
                'Patient.id in the request body must match the URL id',
                ['Patient.id'],
            );
        }

        const nextVersion = String(Number(existing.meta?.versionId ?? '1') + 1);
        const patient: Patient & { id: string } = {
            ...(input as UpdatePatientInput),
            id,
            meta: {
                versionId: nextVersion,
                lastUpdated: new Date().toISOString(),
            },
        };

        return this.patientStore.update(patient);
    }

    findById(id: string): Patient | OperationOutcome {
        const patient = this.patientStore.findById(id);

        if (!patient) {
            return operationOutcome('not-found', `Patient/${id} was not found`, ['Patient.id']);
        }

        return patient;
    }

    search(params: PatientSearchParams): Patient[] {
        return this.patientStore.search(params);
    }

    private validateInput(input: unknown): OperationOutcome | null {
        if (!isRecord(input) || input.resourceType !== 'Patient') {
            return operationOutcome('invalid', 'resourceType must be Patient', ['Patient.resourceType']);
        }

        if (!Array.isArray(input.identifier) || input.identifier.length === 0) {
            return operationOutcome(
                'required',
                'Patient.identifier is required for this demo API',
                ['Patient.identifier'],
            );
        }

        const invalidIdentifier = input.identifier.some(
            (identifier) => !isRecord(identifier) || !isNonEmptyString(identifier.value),
        );

        if (invalidIdentifier) {
            return operationOutcome(
                'invalid',
                'Each Patient.identifier item must include a non-empty value',
                ['Patient.identifier.value'],
            );
        }

        if (!Array.isArray(input.name) || input.name.length === 0) {
            return operationOutcome(
                'required',
                'Patient.name is required for this demo API',
                ['Patient.name'],
            );
        }

        const invalidName = input.name.some((name) => {
            if (!isRecord(name)) {
                return true;
            }

            const given = Array.isArray(name.given) ? name.given : [];
            return !isNonEmptyString(name.family) && !given.some(isNonEmptyString);
        });

        if (invalidName) {
            return operationOutcome(
                'invalid',
                'Each Patient.name item must include family or given',
                ['Patient.name'],
            );
        }

        if (input.gender !== undefined && !VALID_GENDERS.has(String(input.gender))) {
            return operationOutcome(
                'invalid',
                'Patient.gender must be male, female, other, or unknown',
                ['Patient.gender'],
            );
        }

        if (input.birthDate !== undefined) {
            if (!isNonEmptyString(input.birthDate) || !isValidFhirDate(input.birthDate)) {
                return operationOutcome(
                    'invalid',
                    'Patient.birthDate must use a valid YYYY-MM-DD date',
                    ['Patient.birthDate'],
                );
            }
        }

        return null;
    }
}

import {
    FhirCodeableConcept,
    FhirQuantity,
    FhirReference,
    FhirResource,
} from '../common/fhir.types';

export type ObservationStatus =
    | 'registered'
    | 'preliminary'
    | 'final'
    | 'amended'
    | 'corrected'
    | 'cancelled'
    | 'entered-in-error'
    | 'unknown';

export interface Observation extends FhirResource {
    resourceType: 'Observation';
    status: ObservationStatus;
    code: FhirCodeableConcept;
    subject: FhirReference;
    effectiveDateTime?: string;
    valueQuantity?: FhirQuantity;
}

export type CreateObservationInput = Omit<Observation, 'id' | 'meta'>;

export interface ObservationSearchParams {
    subject?: string;
    code?: string;
}

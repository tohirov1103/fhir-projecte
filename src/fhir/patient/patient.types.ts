import {
    AdministrativeGender,
    FhirHumanName,
    FhirIdentifier,
    FhirResource,
} from '../common/fhir.types';

export interface Patient extends FhirResource {
    resourceType: 'Patient';
    identifier?: FhirIdentifier[];
    name?: FhirHumanName[];
    gender?: AdministrativeGender;
    birthDate?: string;
    active?: boolean;
}

export type CreatePatientInput = Omit<Patient, 'id' | 'meta'>;
export type UpdatePatientInput = CreatePatientInput & { id?: string };

export interface PatientSearchParams {
    identifier?: string;
    name?: string;
}

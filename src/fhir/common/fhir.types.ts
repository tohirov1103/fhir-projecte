export type FhirResourceType =
    | 'Patient'
    | 'Observation'
    | 'Bundle'
    | 'OperationOutcome'
    | 'CapabilityStatement';

export interface FhirResource {
    resourceType: FhirResourceType;
    id?: string;
    meta?: {
        versionId?: string;
        lastUpdated?: string;
        profile?: string[];
    };
}

export interface FhirReference {
    reference: string;
    display?: string;
}

export interface FhirIdentifier {
    system?: string;
    value: string;
}

export interface FhirHumanName {
    use?: 'usual' | 'official' | 'temp' | 'nickname' | 'anonymous' | 'old' | 'maiden';
    family?: string;
    given?: string[];
}

export type AdministrativeGender = 'male' | 'female' | 'other' | 'unknown';

export interface FhirCoding {
    system?: string;
    code?: string;
    display?: string;
}

export interface FhirCodeableConcept {
    coding?: FhirCoding[];
    text?: string;
}

export interface FhirQuantity {
    value: number;
    unit?: string;
    system?: string;
    code?: string;
}

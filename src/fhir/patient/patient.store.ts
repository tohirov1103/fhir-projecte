import { Injectable } from '@nestjs/common';
import { InMemoryResourceStore } from '../common/in-memory-resource.store';
import { Patient, PatientSearchParams } from './patient.types';

@Injectable()
export class PatientStore extends InMemoryResourceStore<Patient & { id: string }> {
    search(params: PatientSearchParams): Patient[] {
        const identifier = params.identifier?.toLowerCase();
        const name = params.name?.toLowerCase();

        return this.findAll().filter((patient) => {
            if (identifier && !this.matchesIdentifier(patient, identifier)) {
                return false;
            }

            if (name && !this.matchesName(patient, name)) {
                return false;
            }

            return true;
        });
    }

    private matchesIdentifier(patient: Patient, searchValue: string): boolean {
        return (patient.identifier ?? []).some((identifier) => {
            const value = identifier.value.toLowerCase();
            const systemValue = identifier.system
                ? `${identifier.system}|${identifier.value}`.toLowerCase()
                : value;

            return value === searchValue || systemValue === searchValue;
        });
    }

    private matchesName(patient: Patient, searchValue: string): boolean {
        return (patient.name ?? []).some((name) => {
            const parts = [name.family, ...(name.given ?? [])]
                .filter(Boolean)
                .join(' ')
                .toLowerCase();

            return parts.includes(searchValue);
        });
    }
}

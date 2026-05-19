import { Injectable } from '@nestjs/common';
import { InMemoryResourceStore } from '../common/in-memory-resource.store';
import { Observation, ObservationSearchParams } from './observation.types';

@Injectable()
export class ObservationStore extends InMemoryResourceStore<Observation & { id: string }> {
    search(params: ObservationSearchParams): Observation[] {
        const subject = params.subject?.toLowerCase();
        const code = params.code?.toLowerCase();

        return this.findAll().filter((observation) => {
            if (subject && observation.subject.reference.toLowerCase() !== subject) {
                return false;
            }

            if (code && !this.matchesCode(observation, code)) {
                return false;
            }

            return true;
        });
    }

    private matchesCode(observation: Observation, searchCode: string): boolean {
        if (observation.code.text?.toLowerCase().includes(searchCode)) {
            return true;
        }

        return (observation.code.coding ?? []).some((coding) => {
            const plainCode = coding.code?.toLowerCase();
            const systemCode = coding.system && coding.code
                ? `${coding.system}|${coding.code}`.toLowerCase()
                : plainCode;

            return plainCode === searchCode || systemCode === searchCode;
        });
    }
}

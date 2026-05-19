import { FhirResource } from './fhir.types';

export type StoredFhirResource = FhirResource & { id: string };

export class InMemoryResourceStore<T extends StoredFhirResource> {
    private readonly resources = new Map<string, T>();

    create(resource: T): T {
        this.resources.set(resource.id, resource);
        return resource;
    }

    update(resource: T): T {
        this.resources.set(resource.id, resource);
        return resource;
    }

    findById(id: string): T | undefined {
        return this.resources.get(id);
    }

    findAll(): T[] {
        return Array.from(this.resources.values());
    }

    clear(): void {
        this.resources.clear();
    }
}

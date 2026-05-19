import { FhirResource } from './fhir.types';

export interface SearchsetBundle<T extends FhirResource> {
    resourceType: 'Bundle';
    type: 'searchset';
    total: number;
    link: Array<{
        relation: 'self';
        url: string;
    }>;
    entry: Array<{
        fullUrl: string;
        resource: T;
    }>;
}

export function searchsetBundle<T extends FhirResource>(
    selfUrl: string,
    resources: T[],
    resourceBaseUrl = selfUrl.split('?')[0],
): SearchsetBundle<T> {
    return {
        resourceType: 'Bundle',
        type: 'searchset',
        total: resources.length,
        link: [
            {
                relation: 'self',
                url: selfUrl,
            },
        ],
        entry: resources.map((resource) => ({
            fullUrl: `${resourceBaseUrl}/${resource.id}`,
            resource,
        })),
    };
}

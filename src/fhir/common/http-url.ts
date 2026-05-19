export function requestUrl(request: any): string {
    const protocol = request.protocol ?? 'http';
    const host = request.get?.('host') ?? request.headers?.host ?? 'localhost:3000';
    const url = request.originalUrl ?? request.url ?? '';

    return `${protocol}://${host}${url}`;
}

export function resourceBaseUrl(request: any, resourceType: string): string {
    const protocol = request.protocol ?? 'http';
    const host = request.get?.('host') ?? request.headers?.host ?? 'localhost:3000';

    return `${protocol}://${host}/fhir/${resourceType}`;
}

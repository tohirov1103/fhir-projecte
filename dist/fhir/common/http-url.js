"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requestUrl = requestUrl;
exports.resourceBaseUrl = resourceBaseUrl;
function requestUrl(request) {
    const protocol = request.protocol ?? 'http';
    const host = request.get?.('host') ?? request.headers?.host ?? 'localhost:3000';
    const url = request.originalUrl ?? request.url ?? '';
    return `${protocol}://${host}${url}`;
}
function resourceBaseUrl(request, resourceType) {
    const protocol = request.protocol ?? 'http';
    const host = request.get?.('host') ?? request.headers?.host ?? 'localhost:3000';
    return `${protocol}://${host}/fhir/${resourceType}`;
}

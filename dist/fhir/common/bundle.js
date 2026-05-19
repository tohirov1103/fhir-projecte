"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.searchsetBundle = searchsetBundle;
function searchsetBundle(selfUrl, resources, resourceBaseUrl = selfUrl.split('?')[0]) {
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

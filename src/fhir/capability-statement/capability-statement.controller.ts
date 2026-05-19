import { Controller, Get, Res } from '@nestjs/common';

@Controller('metadata')
export class CapabilityStatementController {
    @Get()
    metadata(@Res() response: any) {
        return response.status(200).type('application/fhir+json').json({
            resourceType: 'CapabilityStatement',
            status: 'draft',
            date: new Date().toISOString(),
            publisher: 'mini-fhir-project',
            kind: 'instance',
            fhirVersion: '4.0.1',
            format: ['json'],
            implementation: {
                description: 'Mini FHIR R4-style API for portfolio and learning use',
                url: 'http://localhost:3000',
            },
            rest: [
                {
                    mode: 'server',
                    resource: [
                        {
                            type: 'Patient',
                            interaction: [
                                { code: 'create' },
                                { code: 'read' },
                                { code: 'update' },
                                { code: 'search-type' },
                            ],
                            searchParam: [
                                { name: 'identifier', type: 'token' },
                                { name: 'name', type: 'string' },
                            ],
                        },
                        {
                            type: 'Observation',
                            interaction: [
                                { code: 'create' },
                                { code: 'read' },
                                { code: 'search-type' },
                            ],
                            searchParam: [
                                { name: 'subject', type: 'reference' },
                                { name: 'code', type: 'token' },
                            ],
                        },
                    ],
                },
            ],
        });
    }
}

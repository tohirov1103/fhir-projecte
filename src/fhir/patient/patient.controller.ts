import { Body, Controller, Get, Param, Post, Put, Query, Req, Res } from '@nestjs/common';
import { searchsetBundle } from '../common/bundle';
import { resourceBaseUrl, requestUrl } from '../common/http-url';
import { OperationOutcome } from '../common/operation-outcome';
import { PatientService } from './patient.service';
import { Patient } from './patient.types';

@Controller('fhir/Patient')
export class PatientController {
    constructor(private readonly patientService: PatientService) {}

    @Post()
    create(@Body() body: unknown, @Res() response: any) {
        const result = this.patientService.create(body);

        if (this.isOperationOutcome(result)) {
            return this.fhirJson(response, 400, result);
        }

        return this.fhirJson(response, 201, result);
    }

    @Get(':id')
    findById(@Param('id') id: string, @Res() response: any) {
        const result = this.patientService.findById(id);

        if (this.isOperationOutcome(result)) {
            return this.fhirJson(response, 404, result);
        }

        return this.fhirJson(response, 200, result);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() body: unknown, @Res() response: any) {
        const result = this.patientService.update(id, body);

        if (this.isOperationOutcome(result)) {
            const statusCode = result.issue[0]?.code === 'not-found' ? 404 : 400;
            return this.fhirJson(response, statusCode, result);
        }

        return this.fhirJson(response, 200, result);
    }

    @Get()
    search(
        @Req() request: any,
        @Res() response: any,
        @Query('identifier') identifier?: string,
        @Query('name') name?: string,
    ) {
        const patients = this.patientService.search({ identifier, name });
        const bundle = searchsetBundle(
            requestUrl(request),
            patients,
            resourceBaseUrl(request, 'Patient'),
        );

        return this.fhirJson(response, 200, bundle);
    }

    private isOperationOutcome(result: Patient | OperationOutcome): result is OperationOutcome {
        return result.resourceType === 'OperationOutcome';
    }

    private fhirJson(response: any, statusCode: number, body: unknown) {
        return response.status(statusCode).type('application/fhir+json').json(body);
    }
}

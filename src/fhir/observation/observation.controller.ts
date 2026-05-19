import { Body, Controller, Get, Param, Post, Query, Req, Res } from '@nestjs/common';
import { searchsetBundle } from '../common/bundle';
import { resourceBaseUrl, requestUrl } from '../common/http-url';
import { OperationOutcome } from '../common/operation-outcome';
import { ObservationService } from './observation.service';
import { Observation } from './observation.types';

@Controller('fhir/Observation')
export class ObservationController {
    constructor(private readonly observationService: ObservationService) {}

    @Post()
    create(@Body() body: unknown, @Res() response: any) {
        const result = this.observationService.create(body);

        if (this.isOperationOutcome(result)) {
            const statusCode = result.issue[0]?.code === 'not-found' ? 404 : 400;
            return this.fhirJson(response, statusCode, result);
        }

        return this.fhirJson(response, 201, result);
    }

    @Get(':id')
    findById(@Param('id') id: string, @Res() response: any) {
        const result = this.observationService.findById(id);

        if (this.isOperationOutcome(result)) {
            return this.fhirJson(response, 404, result);
        }

        return this.fhirJson(response, 200, result);
    }

    @Get()
    search(
        @Req() request: any,
        @Res() response: any,
        @Query('subject') subject?: string,
        @Query('code') code?: string,
    ) {
        const observations = this.observationService.search({ subject, code });
        const bundle = searchsetBundle(
            requestUrl(request),
            observations,
            resourceBaseUrl(request, 'Observation'),
        );

        return this.fhirJson(response, 200, bundle);
    }

    private isOperationOutcome(result: Observation | OperationOutcome): result is OperationOutcome {
        return result.resourceType === 'OperationOutcome';
    }

    private fhirJson(response: any, statusCode: number, body: unknown) {
        return response.status(statusCode).type('application/fhir+json').json(body);
    }
}

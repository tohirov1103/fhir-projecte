"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CapabilityStatementController = void 0;
const common_1 = require("@nestjs/common");
let CapabilityStatementController = class CapabilityStatementController {
    metadata(response) {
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
};
exports.CapabilityStatementController = CapabilityStatementController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], CapabilityStatementController.prototype, "metadata", null);
exports.CapabilityStatementController = CapabilityStatementController = __decorate([
    (0, common_1.Controller)('metadata')
], CapabilityStatementController);

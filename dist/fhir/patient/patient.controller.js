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
exports.PatientController = void 0;
const common_1 = require("@nestjs/common");
const bundle_1 = require("../common/bundle");
const http_url_1 = require("../common/http-url");
const patient_service_1 = require("./patient.service");
let PatientController = class PatientController {
    constructor(patientService) {
        this.patientService = patientService;
    }
    create(body, response) {
        const result = this.patientService.create(body);
        if (this.isOperationOutcome(result)) {
            return this.fhirJson(response, 400, result);
        }
        return this.fhirJson(response, 201, result);
    }
    findById(id, response) {
        const result = this.patientService.findById(id);
        if (this.isOperationOutcome(result)) {
            return this.fhirJson(response, 404, result);
        }
        return this.fhirJson(response, 200, result);
    }
    update(id, body, response) {
        const result = this.patientService.update(id, body);
        if (this.isOperationOutcome(result)) {
            const statusCode = result.issue[0]?.code === 'not-found' ? 404 : 400;
            return this.fhirJson(response, statusCode, result);
        }
        return this.fhirJson(response, 200, result);
    }
    search(request, response, identifier, name) {
        const patients = this.patientService.search({ identifier, name });
        const bundle = (0, bundle_1.searchsetBundle)((0, http_url_1.requestUrl)(request), patients, (0, http_url_1.resourceBaseUrl)(request, 'Patient'));
        return this.fhirJson(response, 200, bundle);
    }
    isOperationOutcome(result) {
        return result.resourceType === 'OperationOutcome';
    }
    fhirJson(response, statusCode, body) {
        return response.status(statusCode).type('application/fhir+json').json(body);
    }
};
exports.PatientController = PatientController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], PatientController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], PatientController.prototype, "findById", null);
__decorate([
    (0, common_1.Put)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], PatientController.prototype, "update", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)()),
    __param(2, (0, common_1.Query)('identifier')),
    __param(3, (0, common_1.Query)('name')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, String, String]),
    __metadata("design:returntype", void 0)
], PatientController.prototype, "search", null);
exports.PatientController = PatientController = __decorate([
    (0, common_1.Controller)('fhir/Patient'),
    __metadata("design:paramtypes", [patient_service_1.PatientService])
], PatientController);

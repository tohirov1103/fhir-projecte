"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PatientStore = void 0;
const common_1 = require("@nestjs/common");
const in_memory_resource_store_1 = require("../common/in-memory-resource.store");
let PatientStore = class PatientStore extends in_memory_resource_store_1.InMemoryResourceStore {
    search(params) {
        const identifier = params.identifier?.toLowerCase();
        const name = params.name?.toLowerCase();
        return this.findAll().filter((patient) => {
            if (identifier && !this.matchesIdentifier(patient, identifier)) {
                return false;
            }
            if (name && !this.matchesName(patient, name)) {
                return false;
            }
            return true;
        });
    }
    matchesIdentifier(patient, searchValue) {
        return (patient.identifier ?? []).some((identifier) => {
            const value = identifier.value.toLowerCase();
            const systemValue = identifier.system
                ? `${identifier.system}|${identifier.value}`.toLowerCase()
                : value;
            return value === searchValue || systemValue === searchValue;
        });
    }
    matchesName(patient, searchValue) {
        return (patient.name ?? []).some((name) => {
            const parts = [name.family, ...(name.given ?? [])]
                .filter(Boolean)
                .join(' ')
                .toLowerCase();
            return parts.includes(searchValue);
        });
    }
};
exports.PatientStore = PatientStore;
exports.PatientStore = PatientStore = __decorate([
    (0, common_1.Injectable)()
], PatientStore);

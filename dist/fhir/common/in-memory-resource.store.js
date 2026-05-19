"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InMemoryResourceStore = void 0;
class InMemoryResourceStore {
    constructor() {
        this.resources = new Map();
    }
    create(resource) {
        this.resources.set(resource.id, resource);
        return resource;
    }
    update(resource) {
        this.resources.set(resource.id, resource);
        return resource;
    }
    findById(id) {
        return this.resources.get(id);
    }
    findAll() {
        return Array.from(this.resources.values());
    }
    clear() {
        this.resources.clear();
    }
}
exports.InMemoryResourceStore = InMemoryResourceStore;

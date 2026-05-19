# Mini FHIR Project

A small FHIR R4-style HealthTech API built with NestJS and TypeScript.

This project is designed as a portfolio piece for roles that require practical FHIR experience. It is not a certified FHIR server and does not implement the full specification. It focuses on a realistic subset that is easy to run, test, and explain in an interview.

## What It Demonstrates

- NestJS and TypeScript backend development
- FHIR-style `Patient` and `Observation` resources
- `OperationOutcome` responses for validation and lookup errors
- `Bundle` responses for search endpoints
- Minimal `CapabilityStatement` at `/metadata`
- Synthetic healthcare fixture generation with Python
- Dockerized local deployment
- Bash smoke testing with `curl`

## Implemented Endpoints

```text
GET  /health
GET  /metadata
POST /fhir/Patient
GET  /fhir/Patient/:id
PUT  /fhir/Patient/:id
GET  /fhir/Patient?identifier=...&name=...
POST /fhir/Observation
GET  /fhir/Observation/:id
GET  /fhir/Observation?subject=Patient/:id&code=...
```

## FHIR Concepts Covered

- `resourceType`
- logical `id`
- `meta.versionId` and `meta.lastUpdated`
- `Patient.identifier`
- `Patient.name`
- `Observation.status`
- `Observation.code`
- `Observation.subject.reference`
- `Bundle.type = "searchset"`
- `OperationOutcome.issue`
- `CapabilityStatement`

## Local Setup

```bash
npm install
npm run start:dev
```

Check the API:

```bash
curl http://localhost:3000/health
curl http://localhost:3000/metadata
```

## Tests

```bash
npm test
```

The tests build the TypeScript app and run API-level checks using Node's built-in test runner.

## Smoke Test

Start the API first:

```bash
npm run start:dev
```

In another terminal:

```bash
npm run smoke
```

## Generate Synthetic Fixtures

```bash
npm run generate:fixtures
```

Generated files are written to `fixtures/generated/`. The data is synthetic and should not be treated as real patient data.

## Docker

```bash
docker compose up --build
```

The API will be available at:

```text
http://localhost:3000
```

## Example Patient Create

```bash
curl -X POST http://localhost:3000/fhir/Patient \
  -H "Content-Type: application/json" \
  -d '{
    "resourceType": "Patient",
    "identifier": [{"system": "https://hospital.example/mrn", "value": "MRN-1001"}],
    "name": [{"use": "official", "family": "Karimov", "given": ["Ali"]}],
    "gender": "male",
    "birthDate": "1990-04-12",
    "active": true
  }'
```

## How This Maps To The AI-first Developer Role

This project shows the minimum practical FHIR knowledge needed to work on healthcare data workflows: resource shapes, references, validation errors, search bundles, and service metadata. It also shows Node.js, TypeScript, Docker, Bash, and Python scripting in one small HealthTech-oriented codebase.

LLMs can be used in this project to generate edge-case payloads, review validation logic, summarize failed test output, and propose additional healthcare scenarios. Human review is still required for healthcare correctness, privacy, and interoperability decisions.

## Limitations And Next Steps

Current limitations:

- In-memory storage only
- No authentication or authorization
- No SMART-on-FHIR flow
- No terminology server
- No profile-aware validation
- Only `Patient` and `Observation` are implemented

Useful next steps:

- Add PostgreSQL persistence
- Add OpenAPI documentation
- Add request logging and correlation IDs
- Add `Encounter` and `DiagnosticReport`
- Add profile validation for a specific implementation guide
- Add a small LLM-assisted case generation workflow
# fhir-projecte
# fhir-projecte

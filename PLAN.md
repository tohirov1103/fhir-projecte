# Mini FHIR Project Plan

## Goal

Build a small but credible HealthTech portfolio project that demonstrates practical FHIR knowledge, NestJS/TypeScript backend development, Python scripting, Docker usage, testing, and AI-first development workflow.

The project should be useful for applying to the AI-first Developer role where FHIR experience is mandatory.


## Current Implementation Status

- [x] NestJS + TypeScript API implemented.
- [x] Health endpoint implemented.
- [x] FHIR common helpers implemented.
- [x] Patient resource implemented.
- [x] Observation resource implemented.
- [x] CapabilityStatement implemented.
- [x] Python synthetic fixture generator implemented and verified.
- [x] API tests implemented and passing.
- [x] Dockerfile and Docker Compose config added.
- [x] Smoke script implemented and passing against local API.
- [x] README written for portfolio/job positioning.
- [x] Docker image build has not been run in this environment.
- [ ] Linting/formatting tooling is not configured yet.

## Project Positioning

This is not a full FHIR server. It is a focused FHIR R4-style mini API that implements a realistic subset of the standard:

- Patient resource management
- Observation resource management
- FHIR-style validation
- OperationOutcome error responses
- Bundle search responses
- CapabilityStatement metadata
- Synthetic healthcare fixture generation
- Dockerized local deployment
- Tests and smoke scripts

## Tech Stack

- [x] NestJS
- [x] TypeScript
- [x] Node.js
- [x] Python for synthetic FHIR fixture generation
- [x] Docker
- [x] Bash smoke scripts
- [x] Node test runner for tests

## Non-Goals

- [ ] Do not implement the full FHIR specification.
- [ ] Do not implement SMART-on-FHIR authentication in the first version.
- [ ] Do not implement a terminology server.
- [ ] Do not implement every FHIR resource.
- [ ] Do not use real patient data.

## Phase 1: Project Foundation

- [x] Scaffold a NestJS application.
- [ ] Configure TypeScript, linting, and formatting.
- [x] Add environment configuration.
- [x] Add a basic health check endpoint.
- [x] Add global validation and error handling structure.
- [x] Add project folders for FHIR modules.

Suggested structure:

```text
src/
  main.ts
  app.module.ts
  health/
  fhir/
    capability-statement/
    patient/
    observation/
    common/
```

## Phase 2: FHIR Common Layer

- [x] Create common FHIR TypeScript types.
- [x] Create `OperationOutcome` response helper.
- [x] Create `Bundle` searchset response helper.
- [x] Create resource ID generation helper.
- [x] Create basic in-memory repository abstraction.
- [x] Add FHIR JSON content-type handling where practical.

FHIR concepts to demonstrate:

- [x] `resourceType`
- [x] logical `id`
- [x] `meta`
- [x] references like `Patient/{id}`
- [x] `Bundle.type = "searchset"`
- [x] `OperationOutcome.issue`

## Phase 3: Patient Resource

- [x] Define Patient interfaces and DTOs.
- [x] Validate `resourceType = "Patient"`.
- [x] Validate `identifier`.
- [x] Validate `name`.
- [x] Validate `gender`.
- [x] Validate `birthDate`.
- [x] Implement `POST /fhir/Patient`.
- [x] Implement `GET /fhir/Patient/:id`.
- [x] Implement `PUT /fhir/Patient/:id`.
- [x] Implement `GET /fhir/Patient`.
- [x] Implement basic search by identifier and name.
- [x] Return `OperationOutcome` for invalid input and missing resources.
- [x] Return search results as FHIR `Bundle`.

## Phase 4: Observation Resource

- [x] Define Observation interfaces and DTOs.
- [x] Validate `resourceType = "Observation"`.
- [x] Validate `status`.
- [x] Validate `code`.
- [x] Validate `subject.reference`.
- [x] Validate optional `valueQuantity`.
- [x] Ensure referenced Patient exists when creating Observation.
- [x] Implement `POST /fhir/Observation`.
- [x] Implement `GET /fhir/Observation/:id`.
- [x] Implement `GET /fhir/Observation`.
- [x] Implement search by `subject=Patient/{id}`.
- [x] Return search results as FHIR `Bundle`.

## Phase 5: CapabilityStatement

- [x] Implement `GET /metadata`.
- [x] Return a minimal FHIR `CapabilityStatement`.
- [x] Declare supported resources: Patient and Observation.
- [x] Declare supported interactions: create, read, update, search-type.
- [x] Document that the project is FHIR R4-style, not a certified full FHIR server.

## Phase 6: Python Fixture Generator

- [x] Create `scripts/generate_fixtures.py`.
- [x] Generate synthetic Patient resources.
- [x] Generate synthetic Observation resources linked to generated patients.
- [x] Save generated files under `fixtures/generated/`.
- [x] Ensure no real patient data is used.
- [x] Add README instructions for generating fixtures.

Example command:

```bash
python3 scripts/generate_fixtures.py --patients 20 --observations 50
```

## Phase 7: Tests

- [ ] Add unit tests for FHIR helpers.
- [x] Add Patient API tests.
- [x] Add Observation API tests.
- [x] Test invalid Patient returns `OperationOutcome`.
- [x] Test invalid Observation reference returns `OperationOutcome`.
- [x] Test Patient search returns `Bundle`.
- [x] Test Observation search by subject returns `Bundle`.
- [x] Add test command to `package.json`.

## Phase 8: Docker And Local Operations

- [x] Add `Dockerfile`.
- [x] Add `docker-compose.yml`.
- [x] Expose API on port `3000`.
- [x] Add `.dockerignore`.
- [x] Add `scripts/smoke.sh`.
- [x] Smoke test health endpoint.
- [x] Smoke test Patient create/read/search.
- [x] Smoke test Observation create/read/search.

## Phase 9: README And Portfolio Polish

- [x] Write project overview.
- [x] Explain why this project exists.
- [x] Explain implemented FHIR resources.
- [x] Explain FHIR concepts demonstrated.
- [x] Add local setup instructions.
- [x] Add Docker setup instructions.
- [x] Add example curl commands.
- [x] Add testing instructions.
- [x] Add section: "How this maps to the AI-first Developer role".
- [x] Add section: "LLM-assisted workflow".
- [x] Add section: "Limitations and next steps".

## AI-First Workflow Notes

- [ ] Use LLMs to generate edge-case FHIR payloads.
- [ ] Use LLMs to review validation logic.
- [ ] Use LLMs to summarize logs and test failures.
- [ ] Use LLMs to propose missing API test cases.
- [ ] Document where human review is required, especially for healthcare data correctness.

## Future Improvements

- [ ] Add PostgreSQL persistence.
- [ ] Add Prisma or TypeORM.
- [ ] Add OpenAPI documentation.
- [ ] Add request logging and correlation IDs.
- [ ] Add basic auth or OAuth placeholder.
- [ ] Add support for Encounter.
- [ ] Add support for DiagnosticReport.
- [ ] Add profile-aware validation.
- [ ] Add terminology validation for common code systems.
- [ ] Add vector search demo for clinical note retrieval.
- [ ] Add LLM-generated case review workflow.

## Definition Of Done

- [x] Project runs locally with `npm run start:dev`.
- [ ] Project runs through Docker Compose.
- [x] Tests pass.
- [x] Smoke script passes.
- [x] README explains the FHIR subset clearly.
- [x] Repository is ready to share as a portfolio project.

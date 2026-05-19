const assert = require('node:assert/strict');
const { after, before, test } = require('node:test');
const { NestFactory } = require('@nestjs/core');
const { AppModule } = require('../dist/app.module');

let app;
let baseUrl;
let patientId;

async function jsonFetch(path, options = {}) {
  const response = await fetch(`${baseUrl}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers ?? {}),
    },
  });
  const body = await response.json();
  return { response, body };
}

before(async () => {
  app = await NestFactory.create(AppModule, { logger: false });
  await app.listen(0);
  baseUrl = await app.getUrl();
});

after(async () => {
  await app?.close();
});

test('health endpoint returns service status', async () => {
  const { response, body } = await jsonFetch('/health');

  assert.equal(response.status, 200);
  assert.equal(body.status, 'OK');
});

test('metadata endpoint returns CapabilityStatement', async () => {
  const { response, body } = await jsonFetch('/metadata');

  assert.equal(response.status, 200);
  assert.equal(body.resourceType, 'CapabilityStatement');
  assert.equal(body.fhirVersion, '4.0.1');
});

test('invalid patient returns OperationOutcome', async () => {
  const { response, body } = await jsonFetch('/fhir/Patient', {
    method: 'POST',
    body: JSON.stringify({ resourceType: 'Patient' }),
  });

  assert.equal(response.status, 400);
  assert.equal(body.resourceType, 'OperationOutcome');
  assert.equal(body.issue[0].code, 'required');
});

test('creates, reads, updates, and searches a patient', async () => {
  const createResult = await jsonFetch('/fhir/Patient', {
    method: 'POST',
    body: JSON.stringify({
      resourceType: 'Patient',
      identifier: [{ system: 'https://hospital.example/mrn', value: 'MRN-TEST-1' }],
      name: [{ use: 'official', family: 'Karimov', given: ['Ali'] }],
      gender: 'male',
      birthDate: '1990-04-12',
      active: true,
    }),
  });

  assert.equal(createResult.response.status, 201);
  assert.equal(createResult.body.resourceType, 'Patient');
  assert.ok(createResult.body.id);
  patientId = createResult.body.id;

  const readResult = await jsonFetch(`/fhir/Patient/${patientId}`);
  assert.equal(readResult.response.status, 200);
  assert.equal(readResult.body.id, patientId);

  const updateResult = await jsonFetch(`/fhir/Patient/${patientId}`, {
    method: 'PUT',
    body: JSON.stringify({
      resourceType: 'Patient',
      identifier: [{ system: 'https://hospital.example/mrn', value: 'MRN-TEST-1' }],
      name: [{ use: 'official', family: 'Karimov', given: ['Ali'] }],
      gender: 'male',
      birthDate: '1990-04-12',
      active: false,
    }),
  });

  assert.equal(updateResult.response.status, 200);
  assert.equal(updateResult.body.active, false);
  assert.equal(updateResult.body.meta.versionId, '2');

  const searchResult = await jsonFetch('/fhir/Patient?identifier=MRN-TEST-1');
  assert.equal(searchResult.response.status, 200);
  assert.equal(searchResult.body.resourceType, 'Bundle');
  assert.equal(searchResult.body.type, 'searchset');
  assert.equal(searchResult.body.total, 1);
});

test('observation rejects missing patient reference', async () => {
  const { response, body } = await jsonFetch('/fhir/Observation', {
    method: 'POST',
    body: JSON.stringify({
      resourceType: 'Observation',
      status: 'final',
      code: { text: 'Heart rate' },
      subject: { reference: 'Patient/not-found' },
      valueQuantity: { value: 72, unit: 'beats/minute' },
    }),
  });

  assert.equal(response.status, 404);
  assert.equal(body.resourceType, 'OperationOutcome');
  assert.equal(body.issue[0].code, 'not-found');
});

test('creates and searches observation by subject', async () => {
  assert.ok(patientId, 'patient should be created by previous test');

  const createResult = await jsonFetch('/fhir/Observation', {
    method: 'POST',
    body: JSON.stringify({
      resourceType: 'Observation',
      status: 'final',
      code: {
        coding: [{ system: 'http://loinc.org', code: '8867-4', display: 'Heart rate' }],
        text: 'Heart rate',
      },
      subject: { reference: `Patient/${patientId}` },
      effectiveDateTime: '2026-05-19T12:00:00Z',
      valueQuantity: {
        value: 72,
        unit: 'beats/minute',
        system: 'http://unitsofmeasure.org',
        code: '/min',
      },
    }),
  });

  assert.equal(createResult.response.status, 201);
  assert.equal(createResult.body.resourceType, 'Observation');
  assert.equal(createResult.body.subject.reference, `Patient/${patientId}`);

  const searchResult = await jsonFetch(`/fhir/Observation?subject=Patient/${patientId}`);
  assert.equal(searchResult.response.status, 200);
  assert.equal(searchResult.body.resourceType, 'Bundle');
  assert.equal(searchResult.body.type, 'searchset');
  assert.equal(searchResult.body.total, 1);
});

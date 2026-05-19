#!/usr/bin/env bash
set -euo pipefail

API_BASE="${API_BASE:-http://localhost:3000}"

echo "Checking health endpoint"
curl -fsS "$API_BASE/health"
printf '\n'

echo "Checking CapabilityStatement"
curl -fsS "$API_BASE/metadata" | python3 -c 'import json,sys; print(json.load(sys.stdin)["resourceType"])'

echo "Creating Patient"
PATIENT_RESPONSE=$(curl -fsS -X POST "$API_BASE/fhir/Patient" \
  -H 'Content-Type: application/json' \
  -d '{
    "resourceType": "Patient",
    "identifier": [{"system": "https://hospital.example/mrn", "value": "MRN-SMOKE-1"}],
    "name": [{"use": "official", "family": "Karimov", "given": ["Ali"]}],
    "gender": "male",
    "birthDate": "1990-04-12",
    "active": true
  }')
PATIENT_ID=$(printf '%s' "$PATIENT_RESPONSE" | python3 -c 'import json,sys; print(json.load(sys.stdin)["id"])')
echo "Created Patient/$PATIENT_ID"

echo "Reading Patient"
curl -fsS "$API_BASE/fhir/Patient/$PATIENT_ID" | python3 -c 'import json,sys; print(json.load(sys.stdin)["resourceType"])'

echo "Searching Patient"
curl -fsS "$API_BASE/fhir/Patient?identifier=MRN-SMOKE-1" | python3 -c 'import json,sys; data=json.load(sys.stdin); print(data["resourceType"], data["total"])'

echo "Creating Observation"
OBSERVATION_RESPONSE=$(curl -fsS -X POST "$API_BASE/fhir/Observation" \
  -H 'Content-Type: application/json' \
  -d "{
    \"resourceType\": \"Observation\",
    \"status\": \"final\",
    \"code\": {
      \"coding\": [{\"system\": \"http://loinc.org\", \"code\": \"8867-4\", \"display\": \"Heart rate\"}],
      \"text\": \"Heart rate\"
    },
    \"subject\": {\"reference\": \"Patient/$PATIENT_ID\"},
    \"effectiveDateTime\": \"2026-05-19T12:00:00Z\",
    \"valueQuantity\": {\"value\": 72, \"unit\": \"beats/minute\", \"system\": \"http://unitsofmeasure.org\", \"code\": \"/min\"}
  }")
OBSERVATION_ID=$(printf '%s' "$OBSERVATION_RESPONSE" | python3 -c 'import json,sys; print(json.load(sys.stdin)["id"])')
echo "Created Observation/$OBSERVATION_ID"

echo "Searching Observation by subject"
curl -fsS "$API_BASE/fhir/Observation?subject=Patient/$PATIENT_ID" | python3 -c 'import json,sys; data=json.load(sys.stdin); print(data["resourceType"], data["total"])'

echo "Smoke test passed"

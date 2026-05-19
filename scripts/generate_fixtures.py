#!/usr/bin/env python3
import argparse
import json
import random
from datetime import datetime, timedelta, timezone
from pathlib import Path

FIRST_NAMES = [
    'Ali',
    'Aziza',
    'Bekzod',
    'Dilnoza',
    'Jasur',
    'Madina',
    'Sardor',
    'Sevara',
]
LAST_NAMES = [
    'Karimov',
    'Tursunov',
    'Rakhimova',
    'Akbarov',
    'Nazarova',
    'Saidov',
]
OBSERVATION_CODES = [
    {
        'system': 'http://loinc.org',
        'code': '8867-4',
        'display': 'Heart rate',
        'unit': 'beats/minute',
        'ucum': '/min',
        'min': 55,
        'max': 105,
    },
    {
        'system': 'http://loinc.org',
        'code': '29463-7',
        'display': 'Body weight',
        'unit': 'kg',
        'ucum': 'kg',
        'min': 45,
        'max': 110,
    },
    {
        'system': 'http://loinc.org',
        'code': '8480-6',
        'display': 'Systolic blood pressure',
        'unit': 'mmHg',
        'ucum': 'mm[Hg]',
        'min': 95,
        'max': 150,
    },
]


def patient(index: int) -> dict:
    first = random.choice(FIRST_NAMES)
    last = random.choice(LAST_NAMES)
    birth_year = random.randint(1950, 2010)
    birth_month = random.randint(1, 12)
    birth_day = random.randint(1, 28)

    return {
        'resourceType': 'Patient',
        'id': f'patient-{index:04d}',
        'identifier': [
            {
                'system': 'https://hospital.example/mrn',
                'value': f'MRN-{1000 + index}',
            }
        ],
        'name': [
            {
                'use': 'official',
                'family': last,
                'given': [first],
            }
        ],
        'gender': random.choice(['male', 'female', 'unknown']),
        'birthDate': f'{birth_year:04d}-{birth_month:02d}-{birth_day:02d}',
        'active': True,
    }


def observation(index: int, patients: list[dict]) -> dict:
    selected_patient = random.choice(patients)
    code = random.choice(OBSERVATION_CODES)
    effective = datetime.now(timezone.utc) - timedelta(days=random.randint(0, 60))

    return {
        'resourceType': 'Observation',
        'id': f'observation-{index:04d}',
        'status': 'final',
        'code': {
            'coding': [
                {
                    'system': code['system'],
                    'code': code['code'],
                    'display': code['display'],
                }
            ],
            'text': code['display'],
        },
        'subject': {
            'reference': f"Patient/{selected_patient['id']}",
            'display': f"{selected_patient['name'][0]['given'][0]} {selected_patient['name'][0]['family']}",
        },
        'effectiveDateTime': effective.isoformat().replace('+00:00', 'Z'),
        'valueQuantity': {
            'value': round(random.uniform(code['min'], code['max']), 1),
            'unit': code['unit'],
            'system': 'http://unitsofmeasure.org',
            'code': code['ucum'],
        },
    }


def write_json(path: Path, payload: object) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(payload, indent=2) + '\n', encoding='utf-8')


def main() -> None:
    parser = argparse.ArgumentParser(description='Generate synthetic FHIR-style fixtures.')
    parser.add_argument('--patients', type=int, default=20)
    parser.add_argument('--observations', type=int, default=50)
    parser.add_argument('--seed', type=int, default=42)
    parser.add_argument('--output', default='fixtures/generated')
    args = parser.parse_args()

    random.seed(args.seed)
    output = Path(args.output)
    generated_patients = [patient(index + 1) for index in range(args.patients)]
    generated_observations = [
        observation(index + 1, generated_patients) for index in range(args.observations)
    ]

    write_json(output / 'patients.json', generated_patients)
    write_json(output / 'observations.json', generated_observations)

    for item in generated_patients:
        write_json(output / 'patients' / f"{item['id']}.json", item)

    for item in generated_observations:
        write_json(output / 'observations' / f"{item['id']}.json", item)

    print(f'Generated {len(generated_patients)} patients and {len(generated_observations)} observations in {output}')


if __name__ == '__main__':
    main()

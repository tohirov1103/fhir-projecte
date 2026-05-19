import { Module } from '@nestjs/common';
import { CapabilityStatementModule } from './fhir/capability-statement/capability-statement.module';
import { ObservationModule } from './fhir/observation/observation.module';
import { PatientModule } from './fhir/patient/patient.module';
import { HealthModule } from './health/health.module';

@Module({
    imports: [HealthModule, CapabilityStatementModule, PatientModule, ObservationModule],
})
export class AppModule {}

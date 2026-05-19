import { Module } from '@nestjs/common';
import { PatientModule } from '../patient/patient.module';
import { ObservationController } from './observation.controller';
import { ObservationService } from './observation.service';
import { ObservationStore } from './observation.store';

@Module({
    imports: [PatientModule],
    controllers: [ObservationController],
    providers: [ObservationService, ObservationStore],
    exports: [ObservationService, ObservationStore],
})
export class ObservationModule {}

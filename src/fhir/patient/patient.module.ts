import { Module } from '@nestjs/common';
import { PatientController } from './patient.controller';
import { PatientService } from './patient.service';
import { PatientStore } from './patient.store';

@Module({
    controllers: [PatientController],
    providers: [PatientService, PatientStore],
    exports: [PatientService, PatientStore],
})
export class PatientModule {}

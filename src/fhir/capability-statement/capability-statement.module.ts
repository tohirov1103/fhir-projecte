import { Module } from '@nestjs/common';
import { CapabilityStatementController } from './capability-statement.controller';

@Module({
    controllers: [CapabilityStatementController],
})
export class CapabilityStatementModule {}

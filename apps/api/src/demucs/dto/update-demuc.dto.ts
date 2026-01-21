import { PartialType } from '@nestjs/swagger';
import { CreateDemucDto } from './create-demuc.dto';

export class UpdateDemucDto extends PartialType(CreateDemucDto) {}

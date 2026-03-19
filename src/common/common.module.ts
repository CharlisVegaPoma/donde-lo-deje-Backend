// src/common/common.module.ts
import { Module, Global } from '@nestjs/common';
import { UploadService } from './upload.service';

@Global()
@Module({
    providers: [UploadService],
    exports: [UploadService],
})
export class CommonModule { }
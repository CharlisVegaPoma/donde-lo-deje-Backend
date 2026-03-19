// src/common/upload.service.ts
import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class UploadService {
    private readonly uploadsDir = path.join(__dirname, '..', '..', 'uploads');

    // Guarda una imagen base64 en disco y devuelve la ruta relativa
    saveBase64Image(base64Data: string, folder: string): string {
        const folderPath = path.join(this.uploadsDir, folder);

        // Crear carpeta si no existe
        if (!fs.existsSync(folderPath)) {
            fs.mkdirSync(folderPath, { recursive: true });
        }

        // Generar nombre único
        const fileName = `${uuidv4()}.jpg`;
        const filePath = path.join(folderPath, fileName);

        // Decodificar base64 y guardar archivo
        const buffer = Buffer.from(base64Data, 'base64');
        fs.writeFileSync(filePath, buffer);

        // Devolver ruta relativa (para guardar en BD)
        return `/uploads/${folder}/${fileName}`;
    }

    // Elimina un archivo por su ruta relativa
    deleteFile(relativePath: string): void {
        if (!relativePath) return;

        const fullPath = path.join(this.uploadsDir, '..', relativePath);
        if (fs.existsSync(fullPath)) {
            fs.unlinkSync(fullPath);
        }
    }
}
// src/auth/jwt-auth.guard.ts
import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

// Guard que protege rutas - solo permite acceso con token JWT válido
// Uso: @UseGuards(JwtAuthGuard) en el controlador o ruta
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') { }
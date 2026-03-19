// src/auth/auth.service.ts
import {
    Injectable,
    UnauthorizedException,
    ConflictException,
    NotFoundException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../modules/users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
    constructor(
        private readonly usersService: UsersService,
        private readonly jwtService: JwtService,
    ) { }

    // ── REGISTRO ──
    async register(registerDto: RegisterDto) {
        // Verifica si el email ya existe
        const existingUser = await this.usersService.findByEmail(registerDto.email);
        if (existingUser) {
            throw new ConflictException('Este correo ya está registrado');
        }

        // Encripta la contraseña
        const passwordHash = await bcrypt.hash(registerDto.password, 10);

        // Crea el usuario
        const user = await this.usersService.create({
            email: registerDto.email,
            passwordHash: passwordHash,
            fullName: registerDto.fullName,
        });

        // Genera el token JWT
        const token = this.jwtService.sign({
            sub: user.id,
            email: user.email,
        });

        return {
            user: {
                id: user.id,
                email: user.email,
                fullName: user.fullName,
            },
            token: token,
        };
    }

    // ── LOGIN ──
    async login(loginDto: LoginDto) {
        // Busca el usuario por email
        const user = await this.usersService.findByEmail(loginDto.email);
        if (!user) {
            throw new UnauthorizedException('Correo o contraseña incorrectos');
        }

        // Verifica la contraseña
        const isPasswordValid = await bcrypt.compare(
            loginDto.password,
            user.passwordHash,
        );
        if (!isPasswordValid) {
            throw new UnauthorizedException('Correo o contraseña incorrectos');
        }

        // Genera el token JWT
        const token = this.jwtService.sign({
            sub: user.id,
            email: user.email,
        });

        return {
            user: {
                id: user.id,
                email: user.email,
                fullName: user.fullName,
            },
            token: token,
        };
    }

    // ── PERFIL (obtener datos del usuario autenticado) ──
    async getProfile(userId: number) {
        const user = await this.usersService.findById(userId);
        if (!user) {
            throw new UnauthorizedException('Usuario no encontrado');
        }

        return {
            id: user.id,
            email: user.email,
            fullName: user.fullName,
            avatarUrl: user.avatarUrl,
            isActive: user.isActive,
        };
    }


    async updateProfile(userId: number, fullName: string) {
        const user = await this.usersService.findById(userId);
        if (!user) {
            throw new NotFoundException('Usuario no encontrado');
        }
        user.fullName = fullName;
        await this.usersService.save(user);
        return { message: 'Perfil actualizado', fullName: user.fullName };
    }
}
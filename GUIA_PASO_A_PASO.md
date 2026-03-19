# 🚀 Guía Paso a Paso - Backend NestJS

## PASO 1: Crear el proyecto
Abre una nueva terminal (sin cerrar la de Flutter) y ejecuta:

```bash
cd E:\proyectos
npm i -g @nestjs/cli
nest new inventory-backend
```
Cuando pregunte el gestor de paquetes, selecciona **npm**.

## PASO 2: Entrar al proyecto e instalar dependencias
```bash
cd inventory-backend
npm install @nestjs/config @nestjs/typeorm typeorm mysql2 class-validator class-transformer @nestjs/jwt @nestjs/passport passport passport-jwt bcrypt
npm install -D @types/passport-jwt @types/bcrypt
```

## PASO 3: Crear el archivo .env
Crea un archivo `.env` en la raíz del proyecto (E:\proyectos\inventory-backend\.env)
con el contenido del archivo `.env` que te proporcioné.

## PASO 4: Copiar los archivos
Copia cada archivo en su ubicación dentro de `src/`:

```
inventory-backend/src/
├── main.ts
├── app.module.ts
├── auth/
│   ├── auth.module.ts
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   ├── jwt.strategy.ts
│   ├── jwt-auth.guard.ts
│   └── dto/
│       ├── login.dto.ts
│       └── register.dto.ts
└── modules/
    └── users/
        ├── users.module.ts
        ├── users.service.ts
        └── entities/
            └── user.entity.ts
```

## PASO 5: Levantar el servidor
```bash
npm run start:dev
```

Deberías ver:
```
🚀 Servidor corriendo en: http://localhost:3000/api
```

## PASO 6: Probar con Flutter
1. Asegúrate de que XAMPP/MySQL esté corriendo
2. El backend NestJS esté corriendo (npm run start:dev)
3. Flutter esté corriendo (flutter run -d chrome)
4. Ve a la pantalla de Registro y crea una cuenta

## Solución de problemas
- **ER_ACCESS_DENIED**: Revisa usuario y contraseña en .env
- **ER_BAD_DB_ERROR**: Verifica que la base de datos inventory_app exista en phpMyAdmin
- **ECONNREFUSED**: Asegúrate que MySQL esté corriendo en puerto 3306

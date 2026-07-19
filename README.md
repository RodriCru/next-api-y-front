# Development
Pasos para levantar el proyecto en desarrollo

1. Levantar la base de datos 
```bash 
docker compose up -d 
```

2. Crea una copia de el .env.template con este comando y remplaza las variables de entorno 
```bash
cp .env.template .env 
````

3. Ejecuta el comando 
```bash
pnpm i
```

4. para iniciar prisma, cada comando separado

```bash
npx prisma init
npx migrate dev
npx prisma generate
```

5. Ejecutar el comando par alevantar el proyecto
```bash 
pnpm run dev
```

6. Ejecutar el SEEd para [crear la base de datos local](localhost:3000/api/seed)

# Prisma comandos
para iniciar prisma

```bash
npx prisma init
npx migrate dev
npx prisma generate
```
# Prod

# Stage
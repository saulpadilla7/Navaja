import 'dotenv/config';
import { z } from 'zod';

/* Describimos como debe de verse la configuracion correcta. Todo lo que
llega de process.env son textos (o undefined), así que aquí los validamos
y convertimos */
const envSchema = z.object({
    NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
    PORT: z.coerce.number().int().min(1).max(65535).default(3000),
    DATABASE_URL: z
    .string()
    .regex(/^postgres(ql)?:\/\//, 'debe empezar con postgresql://'),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
    console.error('Configuración inválida (revisa tu archivo .env):');
    for (const issue of parsed.error.issues) {
        console.error(` - ${issue.path.join('.')}: ${issue.message}`);
    }
    process.exit(1);
}

export const config = parsed.data;
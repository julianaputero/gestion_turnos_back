/**
 * Crea la cuenta de Gestión (admin) en la base. Los datos salen de variables de
 * entorno (ver .env.example) — nada de nombres ni contraseñas en el código.
 * Las cuentas de profesionales no se crean acá: las da de alta Gestión desde la app
 * (Fichas Profesionales → "Nuevo profesional").
 * Se puede correr varias veces: si el email ya existe, no lo duplica.
 *
 *   npm run db:seed
 */
require('../src/config/env');
const prisma = require('../src/data/prisma');
const { createUser, findByEmail } = require('../src/data/users.repository');
const { USER_ROLES } = require('../src/constants/roles.constants');

const PREFIX = 'SEED_GESTION';

async function main() {
  const nombre = process.env[`${PREFIX}_NOMBRE`];
  const email = process.env[`${PREFIX}_EMAIL`];
  const password = process.env[`${PREFIX}_PASSWORD`];

  if (!nombre || !email || !password) {
    console.log(`[seed] faltan ${PREFIX}_NOMBRE/EMAIL/PASSWORD, no se crea nada.`);
    return;
  }

  if (await findByEmail(email)) {
    console.log(`[seed] ${email} ya existe, se omite.`);
    return;
  }

  await createUser({ nombre, email, password, role: USER_ROLES.gestion });
  console.log(`[seed] gestión: creado ${email}.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());

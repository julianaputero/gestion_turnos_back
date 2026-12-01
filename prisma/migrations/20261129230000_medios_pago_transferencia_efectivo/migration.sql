-- Medios de pago: solo transferencia o efectivo.
-- Los pagos ya cargados con otro medio (mercado_pago, tarjeta, otro) pasan a transferencia.
UPDATE "pagos" SET "medio" = 'transferencia' WHERE "medio" NOT IN ('transferencia', 'efectivo');

-- Reemplazar el enum por uno con solo los dos valores.
CREATE TYPE "MedioPago_new" AS ENUM ('transferencia', 'efectivo');
ALTER TABLE "pagos" ALTER COLUMN "medio" TYPE "MedioPago_new" USING ("medio"::text::"MedioPago_new");
ALTER TYPE "MedioPago" RENAME TO "MedioPago_old";
ALTER TYPE "MedioPago_new" RENAME TO "MedioPago";
DROP TYPE "MedioPago_old";

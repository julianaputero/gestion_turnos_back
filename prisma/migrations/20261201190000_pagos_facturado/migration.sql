-- Si el pago ya tiene factura emitida. Los pagos existentes quedan en false.
-- AlterTable
ALTER TABLE "pagos" ADD COLUMN     "facturado" BOOLEAN NOT NULL DEFAULT false;


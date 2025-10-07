-- CreateTable
CREATE TABLE "Product" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "titulo" TEXT NOT NULL,
    "precio" TEXT NOT NULL,
    "descripcion" TEXT NOT NULL,
    "imagenLocal" TEXT,
    "imagenUri" TEXT
);

import express, { type Request, type Response } from "express";
import cors from "cors";
import { prisma } from "./prisma.js"; 
const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

app.get("/products", async (req: Request, res: Response) => {
  try {
    const products = await prisma.product.findMany();
    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener productos" });
  }
});


app.post("/products", async (req: Request, res: Response) => {
  const { titulo, precio, descripcion, imagenLocal, imagenUri } = req.body;
  try {
    const newProduct = await prisma.product.create({
      data: { titulo, precio, descripcion, imagenLocal, imagenUri },
    });
    res.json(newProduct);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al crear producto" });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor corriendo en http://0.0.0.0:${PORT}`);
});


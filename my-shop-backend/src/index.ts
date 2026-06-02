import express, { Request, Response } from "express";
import cors from "cors";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// ── Types ──────────────────────────────────────────────
interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

interface User {
  id: number;
  name: string;
  email: string;
  createdAt: string;
}

// ── In-memory database ─────────────────────────────────
const products: Product[] = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 129.99,
    description: "Premium sound quality with active noise cancellation.",
    category: "Audio",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",
  },
  {
    id: 2,
    name: "Mechanical Keyboard",
    price: 89.99,
    description: "Tactile switches, RGB backlight, compact 75% layout.",
    category: "Peripherals",
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&q=80",
  },
  {
    id: 3,
    name: "4K Webcam",
    price: 74.99,
    description: "Crystal-clear video calls with built-in microphone.",
    category: "Video",
    image:
      "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&q=80",
  },
  {
    id: 4,
    name: "USB-C Hub",
    price: 49.99,
    description: "7-in-1 hub: HDMI, USB-A, SD card, and more.",
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1625895197185-efcec01cffe0?w=400&q=80",
  },
  {
    id: 5,
    name: "LED Desk Lamp",
    price: 39.99,
    description: "Adjustable color temperature and brightness.",
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80",
  },
  {
    id: 6,
    name: "Portable SSD",
    price: 109.99,
    description: "1TB storage, USB 3.2, shockproof enclosure.",
    category: "Storage",
    image:
      "https://images.unsplash.com/photo-1597008641621-cefdcf718025?w=400&q=80",
  },
];

const users: User[] = [];

// ── Routes ─────────────────────────────────────────────

// GET all products
app.get("/api/products", (_req: Request, res: Response) => {
  res.json(products);
});

// GET single product
app.get("/api/products/:id", (req: Request, res: Response) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }
  res.json(product);
});

// POST signup
app.post("/api/signup", (req: Request, res: Response) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    res.status(400).json({ error: "All fields are required." });
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    res.status(400).json({ error: "Invalid email address." });
    return;
  }

  if (password.length < 6) {
    res.status(400).json({ error: "Password must be at least 6 characters." });
    return;
  }

  const exists = users.find((u) => u.email === email);
  if (exists) {
    res.status(409).json({ error: "Email already registered." });
    return;
  }

  const newUser: User = {
    id: users.length + 1,
    name,
    email,
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);

  res.status(201).json({
    message: "Account created successfully!",
    user: { id: newUser.id, name: newUser.name, email: newUser.email },
  });
});

// ── Start server ───────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ Backend running at http://localhost:${PORT}`);
});

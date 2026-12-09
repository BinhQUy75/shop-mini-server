import { products, generateId } from "../data/products.js";

// GET /api/products?keyword=thun&category=Thời trang
export function getAll(req, res) {
  const { keyword = "", category } = req.query;
  const kw = String(keyword).toLowerCase();
  const result = products.filter(
    (p) => p.name.toLowerCase().includes(kw) && (!category || p.category === category)
  );
  res.json(result);
}

// GET /api/categories
export function getCategories(req, res) {
  const categories = [...new Set(products.map((p) => p.category))];
  res.json(categories);
}

// GET /api/products/:id
export function getById(req, res) {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }
  res.json(product);
}

// POST /api/products
export function create(req, res) {
  const { name, price, category, stock = 0 } = req.body ?? {};
  if (
    !name ||
    typeof name !== "string" ||
    typeof price !== "number" ||
    !Number.isFinite(price) ||
    price < 0 ||
    !category ||
    typeof category !== "string" ||
    typeof stock !== "number" ||
    !Number.isFinite(stock) ||
    stock < 0
  ) {
    return res.status(400).json({ message: "Thiếu name, category hoặc price không hợp lệ" });
  }
  const product = { id: generateId(), name, price, category, stock };
  products.push(product);
  res.status(201).json(product); // 201 Created
}

// PUT /api/products/:id
export function update(req, res) {
  const index = products.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }
  const merged = { ...products[index], ...(req.body ?? {}), id: products[index].id };
  const { name, price, category, stock } = merged;
  if (
    !name ||
    typeof name !== "string" ||
    typeof price !== "number" ||
    !Number.isFinite(price) ||
    price < 0 ||
    !category ||
    typeof category !== "string" ||
    typeof stock !== "number" ||
    !Number.isFinite(stock) ||
    stock < 0
  ) {
    return res.status(400).json({ message: "Thiếu name, category hoặc price không hợp lệ" });
  }
  products[index] = merged;
  res.json(products[index]);
}

// PATCH /api/products/:id/stock
export function updateStock(req, res) {
  const index = products.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }
  const { stock } = req.body ?? {};
  if (typeof stock !== "number" || !Number.isFinite(stock) || stock < 0) {
    return res.status(400).json({ message: "stock phải là số không âm" });
  }
  products[index] = { ...products[index], stock };
  res.json(products[index]);
}

// DELETE /api/products/:id
export function remove(req, res) {
  const index = products.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }
  products.splice(index, 1);
  res.status(204).end(); // 204 No Content
}

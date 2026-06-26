// src/controllers/product.controller.js
const ProductModel = require('../models/product.model');

async function getAll(req, res) {
  try {
    const products = await ProductModel.getAll();
    return res.status(200).json(products);
  } catch (err) {
    console.error('Error getAll:', err);
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
}

async function getById(req, res) {
  try {
    const { id } = req.params;
    if (isNaN(id)) {
      return res.status(400).json({ error: 'El ID debe ser un número entero' });
    }
    const product = await ProductModel.getById(parseInt(id));
    if (!product) {
      return res.status(404).json({ error: `Producto con id ${id} no encontrado` });
    }
    return res.status(200).json(product);
  } catch (err) {
    console.error('Error getById:', err);
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
}

async function create(req, res) {
  try {
    const { name, price, description } = req.body;
    if (!name || price === undefined) {
      return res.status(400).json({ error: 'name y price son obligatorios' });
    }
    if (typeof price !== 'number' || price <= 0) {
      return res.status(400).json({ error: 'price debe ser un número mayor a 0' });
    }
    const created_by   = req.user.id;
    const creator_name = req.user.name;
    const newProduct = await ProductModel.create({ name, price, description, created_by, creator_name });
    const productCount = await ProductModel.countByUser(created_by);
    return res.status(201).json({
      message: 'Producto creado exitosamente',
      product: newProduct,
      creator_stats: {
        user_id:       created_by,
        name:          creator_name,
        product_count: productCount,
        display:       `${creator_name} (${productCount})`
      }
    });
  } catch (err) {
    console.error('Error create:', err);
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
}

async function update(req, res) {
  try {
    const { id } = req.params;
    const { name, price, description, in_stock } = req.body;
    if (isNaN(id)) {
      return res.status(400).json({ error: 'El ID debe ser un número entero' });
    }
    if (price !== undefined && (typeof price !== 'number' || price <= 0)) {
      return res.status(400).json({ error: 'price debe ser un número mayor a 0' });
    }
    const updated = await ProductModel.update(parseInt(id), { name, price, description, in_stock });
    if (!updated) {
      return res.status(404).json({ error: `Producto con id ${id} no encontrado` });
    }
    return res.status(200).json({ message: 'Producto actualizado exitosamente', product: updated });
  } catch (err) {
    console.error('Error update:', err);
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
}

async function remove(req, res) {
  try {
    const { id } = req.params;
    if (isNaN(id)) {
      return res.status(400).json({ error: 'El ID debe ser un número entero' });
    }
    const deleted = await ProductModel.delete(parseInt(id));
    if (!deleted) {
      return res.status(404).json({ error: `Producto con id ${id} no encontrado` });
    }
    return res.status(200).json({ message: 'Producto eliminado exitosamente', product: deleted });
  } catch (err) {
    console.error('Error delete:', err);
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
}

module.exports = { getAll, getById, create, update, remove };
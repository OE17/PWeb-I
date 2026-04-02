const { Op } = require('sequelize');
const { Category } = require('../models');

/**
 * GET /v1/category/search
 * Paginated search for categories.
 */
const searchCategories = async (req, res, next) => {
  try {
    let { limit, page, fields, use_in_menu } = req.query;

    limit = limit !== undefined ? parseInt(limit, 10) : 12;
    page = page !== undefined ? parseInt(page, 10) : 1;

    // Build where clause
    const where = {};
    if (use_in_menu !== undefined) {
      where.use_in_menu = use_in_menu === 'true' || use_in_menu === '1';
    }

    // Build attributes (fields)
    let attributes;
    if (fields) {
      attributes = fields.split(',').map((f) => f.trim());
    }

    // If limit is -1, fetch all
    const queryOptions = {
      where,
      ...(attributes && { attributes }),
      order: [['id', 'ASC']],
    };

    if (limit === -1) {
      const categories = await Category.findAll(queryOptions);
      return res.status(200).json({
        data: categories,
        total: categories.length,
        limit: -1,
        page: 1,
      });
    }

    const offset = (page - 1) * limit;
    queryOptions.limit = limit;
    queryOptions.offset = offset;

    const { count, rows } = await Category.findAndCountAll(queryOptions);

    return res.status(200).json({
      data: rows,
      total: count,
      limit,
      page,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * GET /v1/category/:id
 * Returns category by id.
 */
const getCategoryById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const category = await Category.findByPk(id);

    if (!category) {
      return res.status(404).json({ message: 'Categoria não encontrada.' });
    }

    return res.status(200).json(category);
  } catch (error) {
    return next(error);
  }
};

/**
 * POST /v1/category
 * Creates a new category (requires JWT).
 */
const createCategory = async (req, res, next) => {
  try {
    const { name, slug, use_in_menu } = req.body;

    if (!name || !slug) {
      return res.status(400).json({ message: 'Os campos name e slug são obrigatórios.' });
    }

    const category = await Category.create({
      name,
      slug,
      use_in_menu: use_in_menu !== undefined ? use_in_menu : false,
    });

    return res.status(201).json(category);
  } catch (error) {
    return next(error);
  }
};

/**
 * PUT /v1/category/:id
 * Updates a category (requires JWT).
 */
const updateCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, slug, use_in_menu } = req.body;

    const category = await Category.findByPk(id);

    if (!category) {
      return res.status(404).json({ message: 'Categoria não encontrada.' });
    }

    const updateData = {};
    if (name !== undefined) updateData.name = name;
    if (slug !== undefined) updateData.slug = slug;
    if (use_in_menu !== undefined) updateData.use_in_menu = use_in_menu;

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({ message: 'Nenhum dado para atualizar.' });
    }

    await category.update(updateData);

    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
};

/**
 * DELETE /v1/category/:id
 * Deletes a category (requires JWT).
 */
const deleteCategory = async (req, res, next) => {
  try {
    const { id } = req.params;

    const category = await Category.findByPk(id);

    if (!category) {
      return res.status(404).json({ message: 'Categoria não encontrada.' });
    }

    await category.destroy();

    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  searchCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};

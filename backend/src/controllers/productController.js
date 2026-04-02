const { Op } = require('sequelize');
const path = require('path');
const fs = require('fs');
const {
  sequelize,
  Product,
  Category,
  ProductImage,
  ProductOption,
  ProductCategory,
} = require('../models');

/**
 * GET /v1/product/search
 * Advanced paginated search for products.
 */
const searchProducts = async (req, res, next) => {
  try {
    let { limit, page, fields, match, category_ids } = req.query;
    const priceRange = req.query['price-range'];

    limit = limit !== undefined ? parseInt(limit, 10) : 12;
    page = page !== undefined ? parseInt(page, 10) : 1;

    // Build where clause
    const where = {};

    // Text search (match)
    if (match) {
      where[Op.or] = [
        { name: { [Op.like]: `%${match}%` } },
        { description: { [Op.like]: `%${match}%` } },
      ];
    }

    // Price range filter
    if (priceRange) {
      const [minPrice, maxPrice] = priceRange.split('-').map(Number);
      if (!isNaN(minPrice) && !isNaN(maxPrice)) {
        where.price = { [Op.between]: [minPrice, maxPrice] };
      }
    }

    // Parse option filters (option[ID]=Value)
    const optionFilters = [];
    for (const key of Object.keys(req.query)) {
      const optionMatch = key.match(/^option\[(\d+)\]$/);
      if (optionMatch) {
        optionFilters.push({
          id: parseInt(optionMatch[1], 10),
          value: req.query[key],
        });
      }
    }

    // Build attributes (fields)
    let attributes;
    if (fields) {
      attributes = fields.split(',').map((f) => f.trim());
    }

    // Include associations
    const include = [
      {
        model: Category,
        as: 'categories',
        attributes: ['id'],
        through: { attributes: [] },
      },
      {
        model: ProductImage,
        as: 'images',
        attributes: ['id', 'enabled', 'path'],
      },
      {
        model: ProductOption,
        as: 'options',
        attributes: ['id', 'title', 'shape', 'radius', 'type', 'values'],
      },
    ];

    // Category filter
    if (category_ids) {
      const catIds = category_ids.split(',').map((id) => parseInt(id.trim(), 10));
      include[0].where = { id: { [Op.in]: catIds } };
      include[0].required = true;
    }

    // Option dynamic filters
    if (optionFilters.length > 0) {
      include[2].where = {
        [Op.or]: optionFilters.map((optFilter) => ({
          id: optFilter.id,
          values: { [Op.like]: `%${optFilter.value}%` },
        })),
      };
      include[2].required = true;
    }

    const queryOptions = {
      where,
      include,
      distinct: true,
      ...(attributes && { attributes }),
      order: [['id', 'ASC']],
    };

    if (limit === -1) {
      const products = await Product.findAll(queryOptions);
      const formatted = products.map(formatProductResponse);
      return res.status(200).json({
        data: formatted,
        total: formatted.length,
        limit: -1,
        page: 1,
      });
    }

    const offset = (page - 1) * limit;
    queryOptions.limit = limit;
    queryOptions.offset = offset;

    const { count, rows } = await Product.findAndCountAll(queryOptions);

    const formatted = rows.map(formatProductResponse);

    return res.status(200).json({
      data: formatted,
      total: count,
      limit,
      page,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * GET /v1/product/:id
 * Returns product details with associations.
 */
const getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const product = await Product.findByPk(id, {
      include: [
        {
          model: Category,
          as: 'categories',
          attributes: ['id'],
          through: { attributes: [] },
        },
        {
          model: ProductImage,
          as: 'images',
          attributes: ['id', 'enabled', 'path'],
        },
        {
          model: ProductOption,
          as: 'options',
          attributes: ['id', 'title', 'shape', 'radius', 'type', 'values'],
        },
      ],
    });

    if (!product) {
      return res.status(404).json({ message: 'Produto não encontrado.' });
    }

    return res.status(200).json(formatProductResponse(product));
  } catch (error) {
    return next(error);
  }
};

/**
 * POST /v1/product
 * Creates a product with images, options, and categories (requires JWT).
 */
const createProduct = async (req, res, next) => {
  const t = await sequelize.transaction();

  try {
    const {
      enabled,
      name,
      slug,
      use_in_menu,
      stock,
      description,
      price,
      price_with_discount,
      category_ids,
      images,
      options,
    } = req.body;

    // Validate required fields
    if (!name || !slug || price === undefined || price_with_discount === undefined) {
      await t.rollback();
      return res.status(400).json({
        message: 'Os campos name, slug, price e price_with_discount são obrigatórios.',
      });
    }

    // Create product
    const product = await Product.create(
      {
        enabled: enabled !== undefined ? enabled : false,
        name,
        slug,
        use_in_menu: use_in_menu !== undefined ? use_in_menu : false,
        stock: stock || 0,
        description: description || null,
        price,
        price_with_discount,
      },
      { transaction: t }
    );

    // Create category associations
    if (category_ids && Array.isArray(category_ids) && category_ids.length > 0) {
      const categoryAssociations = category_ids.map((catId) => ({
        product_id: product.id,
        category_id: catId,
      }));
      await ProductCategory.bulkCreate(categoryAssociations, { transaction: t });
    }

    // Process and create images
    if (images && Array.isArray(images) && images.length > 0) {
      const imageRecords = [];
      for (const img of images) {
        let imagePath = img.path || null;

        // Handle base64 image content
        if (img.content) {
          const uploadsDir = path.join(__dirname, '..', '..', 'uploads');
          if (!fs.existsSync(uploadsDir)) {
            fs.mkdirSync(uploadsDir, { recursive: true });
          }

          let extension = img.type || 'png';
          if (extension.includes('/')) {
            extension = extension.split('/')[1];
          }
          const filename = `product_${product.id}_${Date.now()}_${Math.random().toString(36).substring(7)}.${extension}`;
          const filePath = path.join(uploadsDir, filename);

          // Decode base64 and save
          const base64Data = img.content.replace(/^data:image\/\w+;base64,/, '');
          fs.writeFileSync(filePath, Buffer.from(base64Data, 'base64'));

          imagePath = `/uploads/${filename}`;
        }

        if (imagePath) {
          imageRecords.push({
            product_id: product.id,
            enabled: img.enabled !== undefined ? img.enabled : false,
            path: imagePath,
          });
        }
      }

      if (imageRecords.length > 0) {
        await ProductImage.bulkCreate(imageRecords, { transaction: t });
      }
    }

    // Create options
    if (options && Array.isArray(options) && options.length > 0) {
      const optionRecords = options.map((opt) => ({
        product_id: product.id,
        title: opt.title,
        shape: opt.shape || null,
        radius: opt.radius || 0,
        type: opt.type || 'text',
        values: opt.values,
      }));
      await ProductOption.bulkCreate(optionRecords, { transaction: t });
    }

    await t.commit();

    // Reload product with associations
    const createdProduct = await Product.findByPk(product.id, {
      include: [
        {
          model: Category,
          as: 'categories',
          attributes: ['id'],
          through: { attributes: [] },
        },
        {
          model: ProductImage,
          as: 'images',
          attributes: ['id', 'enabled', 'path'],
        },
        {
          model: ProductOption,
          as: 'options',
          attributes: ['id', 'title', 'shape', 'radius', 'type', 'values'],
        },
      ],
    });

    return res.status(201).json(formatProductResponse(createdProduct));
  } catch (error) {
    await t.rollback();
    return next(error);
  }
};

/**
 * PUT /v1/product/:id
 * Updates a product with images and options management (requires JWT).
 */
const updateProduct = async (req, res, next) => {
  const t = await sequelize.transaction();

  try {
    const { id } = req.params;

    const product = await Product.findByPk(id);

    if (!product) {
      await t.rollback();
      return res.status(404).json({ message: 'Produto não encontrado.' });
    }

    const {
      enabled,
      name,
      slug,
      use_in_menu,
      stock,
      description,
      price,
      price_with_discount,
      category_ids,
      images,
      options,
    } = req.body;

    // Update main product data
    const updateData = {};
    if (enabled !== undefined) updateData.enabled = enabled;
    if (name !== undefined) updateData.name = name;
    if (slug !== undefined) updateData.slug = slug;
    if (use_in_menu !== undefined) updateData.use_in_menu = use_in_menu;
    if (stock !== undefined) updateData.stock = stock;
    if (description !== undefined) updateData.description = description;
    if (price !== undefined) updateData.price = price;
    if (price_with_discount !== undefined) updateData.price_with_discount = price_with_discount;

    if (Object.keys(updateData).length > 0) {
      await product.update(updateData, { transaction: t });
    }

    // Update category associations
    if (category_ids !== undefined && Array.isArray(category_ids)) {
      // Remove existing associations
      await ProductCategory.destroy({
        where: { product_id: id },
        transaction: t,
      });

      // Create new associations
      if (category_ids.length > 0) {
        const categoryAssociations = category_ids.map((catId) => ({
          product_id: parseInt(id, 10),
          category_id: catId,
        }));
        await ProductCategory.bulkCreate(categoryAssociations, { transaction: t });
      }
    }

    // Manage images
    if (images !== undefined && Array.isArray(images)) {
      for (const img of images) {
        // Delete flagged images
        if (img.id && img.deleted === true) {
          const existingImage = await ProductImage.findByPk(img.id, { transaction: t });
          if (existingImage) {
            // Optionally delete the file from disk
            const filePath = path.join(__dirname, '..', '..', existingImage.path);
            if (fs.existsSync(filePath)) {
              fs.unlinkSync(filePath);
            }
            await existingImage.destroy({ transaction: t });
          }
          continue;
        }

        // Add new images (with base64 content)
        if (img.content) {
          const uploadsDir = path.join(__dirname, '..', '..', 'uploads');
          if (!fs.existsSync(uploadsDir)) {
            fs.mkdirSync(uploadsDir, { recursive: true });
          }

          let extension = img.type || 'png';
          if (extension.includes('/')) {
            extension = extension.split('/')[1];
          }
          const filename = `product_${id}_${Date.now()}_${Math.random().toString(36).substring(7)}.${extension}`;
          const imgFilePath = path.join(uploadsDir, filename);

          const base64Data = img.content.replace(/^data:image\/\w+;base64,/, '');
          fs.writeFileSync(imgFilePath, Buffer.from(base64Data, 'base64'));

          await ProductImage.create(
            {
              product_id: parseInt(id, 10),
              enabled: img.enabled !== undefined ? img.enabled : false,
              path: `/uploads/${filename}`,
            },
            { transaction: t }
          );
        }
      }
    }

    // Manage options
    if (options !== undefined && Array.isArray(options)) {
      // Remove existing options and recreate
      await ProductOption.destroy({
        where: { product_id: id },
        transaction: t,
      });

      if (options.length > 0) {
        const optionRecords = options.map((opt) => ({
          product_id: parseInt(id, 10),
          title: opt.title,
          shape: opt.shape || null,
          radius: opt.radius || 0,
          type: opt.type || 'text',
          values: opt.values,
        }));
        await ProductOption.bulkCreate(optionRecords, { transaction: t });
      }
    }

    await t.commit();

    return res.status(204).send();
  } catch (error) {
    await t.rollback();
    return next(error);
  }
};

/**
 * DELETE /v1/product/:id
 * Deletes a product and its associations (requires JWT).
 */
const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    const product = await Product.findByPk(id);

    if (!product) {
      return res.status(404).json({ message: 'Produto não encontrado.' });
    }

    // Delete associated images from disk
    const images = await ProductImage.findAll({ where: { product_id: id } });
    for (const img of images) {
      const filePath = path.join(__dirname, '..', '..', img.path);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    // Cascading delete handles related records
    await ProductImage.destroy({ where: { product_id: id } });
    await ProductOption.destroy({ where: { product_id: id } });
    await ProductCategory.destroy({ where: { product_id: id } });
    await product.destroy();

    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
};

/**
 * Helper to format product response with category_ids array.
 */
function formatProductResponse(product) {
  const productJSON = product.toJSON();
  productJSON.category_ids = productJSON.categories
    ? productJSON.categories.map((c) => c.id)
    : [];
  delete productJSON.categories;
  return productJSON;
}

module.exports = {
  searchProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};

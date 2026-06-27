import { Product } from "../models/products.model.js";

export const createProduct = async (req, res, next) => {
  try {
    const {
      productName,
      productCode,
      description,
      productType,
      company,
      createdBy,
      complianceStatus,
      complianceScore,
      deviceClass,
      riskCategory,
      intendedUse,
      approvals,
      market,
    } = req.body;

    const { _id } = req.user;

    const regulatory = {
      deviceClass,
      riskCategory,
      intendedUse,
      market: market ? JSON.parse(market) : [],
      approvals: approvals ? JSON.parse(approvals) : [],
    };

    const images = req.files?.map((img) => ({
      url: img.path,
      publicId: img.filename,
    }));

    console.log(images);
    const product = await Product.create({
      productName,
      productCode,
      description,
      productType,
      company,
      createdBy,
      complianceStatus,
      complianceScore,
      regulatory,
      images,
    });

    return res.status(201).json({
      message: "Product created successfuly",
      data: product,
    });
  } catch (err) {
    next(err);
  }
};

export const getProductsByCompany = async (req, res) => {
  try {
    const { companyId } = req.params;
    const products = await Product.find({ company: companyId });
    return res.status(200).json({
      data: products,
    });
  } catch (err) {
    next(err);
  }
};

export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find({ isActive: true });
    return res.status(200).json({
      data: products,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

import { Organization } from "../models/organization.model.js";
import { BadRequest, Conflict } from "../errors/errors.error.js";

export const createOrganization = async (req, res, next) => {
  try {
    const {
      legalName,
      dbaName,
      address,
      primaryContact,
      phoneNumber,
      website,
      identifiers,
    } = req.body;

    console.log(req.user, "there is no user id");

    if (!legalName || !dbaName) throw new BadRequest("Provide full info");

    const isCompanyExist = {
      $or: [{ dbaName }, { phoneNumber }, { website }],
    };

    const isComapany = await Organization.findOne(isCompanyExist);
    if (isComapany) throw new Conflict("Company already exist");

    const organization = await Organization.create({
      legalName,
      dbaName,
      address,
      primaryContact,
      phoneNumber,
      website,
      identifiers,
      createdBy: req.user._id,
    });
    return res.status(201).json({
      success: true,
      message: " organization create successfully",
      data: organization,
    });
  } catch (err) {
    next(err);
  }
};

export const getAllCompanies = async (req, res, next) => {
  try {
    const companies = await Organization.find();
    if (!companies || companies.length === 0)
      throw new BadRequest("No company exist");

    return res.status(200).json({
      data: companies,
    });
  } catch (err) {
    next(err);
  }
};

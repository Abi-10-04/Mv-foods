const mongoose = require("mongoose");
const CompanyProfile = require("../models/CompanyProfile.model");

exports.upsertCompanyProfile = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const createdBy = new mongoose.Types.ObjectId(userId);

    // ✅ Parse pickupAddress only if it is a JSON string
    let pickupAddress = req.body.pickupAddress;
    if (pickupAddress && typeof pickupAddress === "string") {
      try {
        pickupAddress = JSON.parse(pickupAddress);
      } catch {
        // Keep plain string address as-is
      }
    }

    // ✅ Logo path (after convertToWebP)
    let logoUrl;
    if (req.file) {
      logoUrl = req.file.path;
    }

    const payload = {
      companyName: req.body.companyName,
      brandName: req.body.brandName,
      gstin: req.body.gstin,
      pan: req.body.pan,
      companyEmail: req.body.companyEmail,
      companyPhone: req.body.companyPhone,
      registeredAddress: req.body.registeredAddress,

      pickupAddress, // ✅ object

      ...(logoUrl && { logoUrl }),
      updatedBy: createdBy,
    };

    const companyProfile = await CompanyProfile.findOneAndUpdate(
      { createdBy },
      {
        $set: payload,
        $setOnInsert: { createdBy },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      success: true,
      message: "Company profile saved successfully",
      data: companyProfile,
    });
  } catch (error) {
    console.error("Company Profile Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


/**
 * ---------------------------------------
 * GET My Company Profile
 * GET /company-profile/me
 * ---------------------------------------
 */
exports.getMyCompanyProfile = async (req, res) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const createdBy = new mongoose.Types.ObjectId(userId);

    // ✅ Find profile
    let companyProfile = await CompanyProfile.findOne({
      createdBy,
    }).populate("createdBy", "name email phone");

    // ✅ Auto-create empty profile (UX friendly)
    if (!companyProfile) {
      companyProfile = await CompanyProfile.create({
        createdBy,
      });

      companyProfile = await CompanyProfile.findById(
        companyProfile._id
      ).populate("createdBy", "name email phone");
    }

    return res.status(200).json({
      success: true,
      data: companyProfile,
    });
  } catch (error) {
    console.error("Company Profile Fetch Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


const express = require("express");
const router = express.Router();

const Contact = require("../models/Contact");

// GET - Retrieve all contacts
router.get("/", async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });

    res.status(200).json(contacts);
  } catch (error) {
    res.status(500).json({
      message: "Failed to retrieve contacts",
      error: error.message
    });
  }
});

// GET - Retrieve a single contact
router.get("/:id", async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({
        message: "Contact not found"
      });
    }

    res.status(200).json(contact);
  } catch (error) {
    res.status(400).json({
      message: "Invalid contact ID",
      error: error.message
    });
  }
});

// POST - Create a new contact
router.post("/", async (req, res) => {
  try {
    const { name, email, phone, initials, favorite } = req.body;

    const newContact = await Contact.create({
      name,
      email,
      phone,
      initials,
      favorite
    });

    res.status(201).json({
      message: "Contact created successfully",
      contact: newContact
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to create contact",
      error: error.message
    });
  }
});

// PUT - Update a contact
router.put("/:id", async (req, res) => {
  try {
    const updatedContact = await Contact.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedContact) {
      return res.status(404).json({
        message: "Contact not found"
      });
    }

    res.status(200).json({
      message: "Contact updated successfully",
      contact: updatedContact
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to update contact",
      error: error.message
    });
  }
});

// DELETE - Delete a contact
router.delete("/:id", async (req, res) => {
  try {
    const deletedContact = await Contact.findByIdAndDelete(
      req.params.id
    );

    if (!deletedContact) {
      return res.status(404).json({
        message: "Contact not found"
      });
    }

    res.status(200).json({
      message: "Contact deleted successfully"
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to delete contact",
      error: error.message
    });
  }
});

// PATCH - Toggle favorite status
router.patch("/:id/favorite", async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({
        message: "Contact not found"
      });
    }

    contact.favorite = !contact.favorite;

    await contact.save();

    res.status(200).json({
      message: "Favorite status updated",
      contact
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to update favorite status",
      error: error.message
    });
  }
});

module.exports = router;

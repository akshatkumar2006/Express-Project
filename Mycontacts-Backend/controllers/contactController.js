const aynscHandler = require("express-async-handler");
const Contact = require('../models/contactModel');
// @desc Get all contacts
// @route GET /api/contacts
// @access private

const getContacts = aynscHandler(async (req, res)=>{
    const contacts = await Contact.find({user_id: req.user.id});
    res.status(200).json(contacts);
});

// @desc Create new contact
// @route POST /api/contacts
// @access private

const createContact = aynscHandler(async (req, res)=>{
    console.log("The request body is: ", req.body);
    const {name, email, phone} = req.body;
    if(!name || !email || !phone){
        // console.log("All fields are required");
        // return res.status(400).json({message: "Please enter all fields"});
        res.status(400);
        throw new Error("All fields are required");
    }
    const contact = await Contact.create({
        name, 
        email,
        phone,
        user_id: req.user.id
    });
    res.status(201).json(contact);
});

// @desc Get contact
// @route GET /api/contacts/:id
// @access private

const getContact = aynscHandler(async (req, res)=>{
    const contact = await Contact.findById(req.params.id);
    if(!contact){
        // res.status(404).json({message: "Contact not found"});
        res.status(404);
        throw new Error("Contact not found");
    }
    res.status(200).json(contact);
});

// @desc Update contact
// @route PUT /api/contacts/:id
// @access private

const updateContact = aynscHandler(async (req, res)=>{
    const contact = await Contact.findById(req.params.id);
    if(!contact){
        res.status(404);
        throw new Error("Contact not found");
    }

    if(contact.user_id.toString() != req.user.id){
        res.status(401);
        throw new Error("Not authorized to update this contact");
    }

    const updatedContact = await Contact.findByIdAndUpdate(
        req.params.id, 
        req.body, 
        {new: true});

    res.status(200).json(updatedContact);
});

// @desc Delete contact
// @route DELETE /api/contacts/:id
// @access private

const deleteContact = aynscHandler(async (req, res)=>{
    const contact = await Contact.findById(req.params.id);
    if(!contact){
        res.status(404);
        throw new Error("Contact not found");
    }

    if(contact.user_id.toString() != req.user.id){
        res.status(401);
        throw new Error("Not authorized to delete this contact");
    }

    await Contact.deleteOne(req.params.id);
    res.status(200).json(contact);
});

module.exports = { getContacts, createContact, getContact, updateContact, deleteContact };

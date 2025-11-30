const { validationResult } = require('express-validator');
const mongoose = require('mongoose');
const Employee = require('../models/Employee');

function toPublic(e) {
  return {
    employee_id: e._id.toString(),
    first_name: e.first_name,
    last_name: e.last_name,
    email: e.email,
    position: e.position,
    salary: e.salary,
    date_of_joining: e.date_of_joining,
    department: e.department,
    profile_image_url: e.profile_image_url
  };
}

async function listEmployees(req, res, next) {
  try {
    const all = await Employee.find().sort({ created_at: -1 });
    return res.status(200).json(all.map(toPublic));
  } catch (err) {
    next(err);
  }
}

async function createEmployee(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ status: false, message: errors.array()[0].msg });
    }

    const payload = req.body;

    if (req.file) {
      payload.profile_image_url = `/uploads/${req.file.filename}`;
    }

    const emp = await Employee.create(payload);

    return res.status(201).json({
      status: true,
      message: 'Employee created',
      data: toPublic(emp)
    });
  } catch (err) {
    next(err);
  }
}


async function getEmployee(req, res, next) {
  try {
    const { eid } = req.params;
    if (!mongoose.isValidObjectId(eid)) {
      return res.status(400).json({ status: false, message: 'Invalid employee id' });
    }

    const emp = await Employee.findById(eid);
    if (!emp) {
      return res.status(404).json({ status: false, message: 'Employee not found' });
    }

    return res.status(200).json(toPublic(emp));
  } catch (err) {
    next(err);
  }
}

async function updateEmployee(req, res, next) {
  try {
    const { eid } = req.params;

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ status: false, message: errors.array()[0].msg });
    }

    const update = { ...req.body };

    if (req.file) {
      update.profile_image_url = `/uploads/${req.file.filename}`;
    }

    const emp = await Employee.findByIdAndUpdate(eid, update, { new: true });
    if (!emp) {
      return res.status(404).json({ status: false, message: 'Employee not found' });
    }

    return res.status(200).json({
      status: true,
      message: 'Employee updated',
      data: toPublic(emp)
    });
  } catch (err) {
    next(err);
  }
}

async function searchEmployees(req, res, next) {
  try {
    const { department, position } = req.query;
    const filter = {};
    if (department) filter.department = department;
    if (position) filter.position = position;

    const employees = await Employee.find(filter).sort({ first_name: 1 });

    return res.status(200).json({
      status: true,
      data: employees.map(toPublic)
    });
  } catch (err) {
    next(err);
  }
}


async function deleteEmployee(req, res, next) {
  try {
    const { eid } = req.query;
    if (!eid || !mongoose.isValidObjectId(eid)) {
      return res.status(400).json({ status: false, message: 'Invalid employee id' });
    }

    await Employee.findByIdAndDelete(eid);
    return res.status(204).send();
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listEmployees,
  createEmployee,
  getEmployee,
  updateEmployee,
  deleteEmployee,
  searchEmployees
};


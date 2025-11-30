const express = require('express');
const { body, param, query } = require('express-validator');
const {
  listEmployees,
  createEmployee,
  getEmployee,
  updateEmployee,
  deleteEmployee,
  searchEmployees,
} = require('../controllers/employeeController');
const { requireAuth } = require('../middleware/auth');
const { upload } = require('../middleware/upload');

const router = express.Router();

router.use(requireAuth);

router.get('/employees', listEmployees);

router.get('/employees/search', searchEmployees);

router.post(
  '/employees',
  upload.single('profile_image'), 
  [
    body('first_name').trim().notEmpty().withMessage('first_name is required'),
    body('last_name').trim().notEmpty().withMessage('last_name is required'),
    body('email').trim().isEmail().withMessage('valid email is required'),
    body('position').trim().notEmpty().withMessage('position is required'),
    body('salary').isNumeric().withMessage('salary must be a number'),
    body('date_of_joining').isISO8601().withMessage('date_of_joining must be a valid date'),
    body('department').trim().notEmpty().withMessage('department is required')
  ],
  createEmployee
);

router.get(
  '/employees/:eid',
  [param('eid').isMongoId().withMessage('invalid employee id')],
  getEmployee
);

router.put(
  '/employees/:eid',
  upload.single('profile_image'),
  [
    param('eid').isMongoId().withMessage('invalid employee id'),
    body('email').optional().isEmail().withMessage('invalid email'),
    body('salary').optional().isNumeric().withMessage('salary must be a number'),
    body('date_of_joining').optional().isISO8601().withMessage('invalid date')
  ],
  updateEmployee
);

router.get(
  '/employees/search',
  [
    query().custom((value, { req }) => {
      if (!req.query.department && !req.query.position) {
        throw new Error('department or position is required');
      }
      return true;
    })
  ],
  searchEmployees
);

router.delete(
  '/employees',
  [query('eid').isMongoId().withMessage('invalid employee id')],
  deleteEmployee
);

module.exports = router;

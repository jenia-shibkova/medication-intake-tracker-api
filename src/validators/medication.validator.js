const {
  checkSchema,
} = require('express-validator');

const medicationSchema = checkSchema({
  'medication.name': {
    in: ['body'],
    isString: {
      errorMessage:
        'Name must be a string',
    },
    notEmpty: {
      errorMessage: 'Name is required',
    },
    isLength: {
      options: {max: 250},
      errorMessage:
        'Name must be at most 250 characters',
    },
  },
  'medication.description': {
    in: ['body'],
    optional: true,
    isString: {
      errorMessage:
        'Description must be a string',
    },
    isLength: {
      options: {max: 500},
      errorMessage:
        'Description must be at most 500 characters',
    },
  },
  'medication.initialAmount': {
    in: ['body'],
    isInt: {
      options: {min: 0},
      errorMessage:
        'Initial amount must be a non-negative integer',
    },
    toInt: true,
  },
  'medication.targetAmount': {
    in: ['body'],
    isInt: {
      options: {min: 0},
      errorMessage:
        'Target amount must be a non-negative integer',
    },
    toInt: true,
  },
});

const validateAmounts = (
  req,
  res,
  next,
) => {
  const {initialAmount, targetAmount} =
    req.body.medication || {};

  if (
    typeof initialAmount === 'number' &&
    typeof targetAmount === 'number'
  ) {
    if (targetAmount < initialAmount) {
      return res.status(400).json({
        errors: [
          {
            msg: 'Target amount must be greater than or equal to initial amount',
            param:
              'medication.targetAmount',
            location: 'body',
          },
        ],
      });
    }
  }
  next();
};

module.exports = {
  medicationSchema,
  validateAmounts,
};

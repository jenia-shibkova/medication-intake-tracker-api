const BaseController = require('../../classes/base.controller');
const sessionValidationMiddleware = require('../../middlewares/session-validation.middleware');
const requestValidationMiddleware = require('../../middlewares/request-validation.middleware');
const {
  medicationSchema,
  validateAmounts,
} = require('../../validators/medication.validator');

class MedicationController extends BaseController {
  constructor(
    userService,
    medicationService,
  ) {
    super();

    this.medicationService =
      medicationService;
    this.userService = userService;

    // Make sure all methods are bind to this
    this.getAllMedications =
      this.getAllMedications.bind(this);

    this.createMedication =
      this.createMedication.bind(this);

    this.getMedicationById =
      this.getMedicationById.bind(this);

    this.deleteMedication =
      this.deleteMedication.bind(this);

    this.updateMedication =
      this.updateMedication.bind(this);

    this.router.post(
      '/user/:userId',
      sessionValidationMiddleware(
        this.userService,
      ),
      this.getAllMedications,
    );

    this.router.delete(
      '/delete',
      sessionValidationMiddleware(
        this.userService,
      ),
      this.deleteMedication,
    );

    this.router.put(
      '/update',
      sessionValidationMiddleware(
        this.userService,
      ),
      requestValidationMiddleware([
        medicationSchema,
      ]),
      validateAmounts,
      this.updateMedication,
    );

    this.router.post(
      '/:id',
      sessionValidationMiddleware(
        this.userService,
      ),
      this.getMedicationById,
    );

    this.router.post(
      '/',
      sessionValidationMiddleware(
        this.userService,
      ),
      requestValidationMiddleware([
        medicationSchema,
      ]),
      validateAmounts,
      this.createMedication,
    );
  }

  // eslint-disable-next-line class-methods-use-this
  async getAllMedications(
    req,
    res,
    next,
  ) {
    const {user} = req.body;
    const {userId} = req.params;

    try {
      const medicationVO =
        await this.medicationService.getAllUserMedications(
          user,
          userId,
        );

      return res
        .status(200)
        .json(medicationVO);
    } catch (e) {
      return next(e);
    }
  }

  async getMedicationById(
    req,
    res,
    next,
  ) {
    const {id} = req.params;
    const {user} = req.body;

    try {
      const medicationVO =
        await this.medicationService.getMedicationById(
          {
            user,
            id,
          },
        );

      return res
        .status(200)
        .json(medicationVO);
    } catch (e) {
      return next(e);
    }
  }

  async createMedication(
    req,
    res,
    next,
  ) {
    const {medication, user} = req.body;

    try {
      const medicationVO =
        await this.medicationService.createMedication(
          {
            user,
            medication,
          },
        );

      return res
        .status(200)
        .json(medicationVO);
    } catch (e) {
      return next(e);
    }
  }

  async deleteMedication(
    req,
    res,
    next,
  ) {
    const {id, user} = req.body;

    try {
      const medicationStatus =
        await this.medicationService.deleteMedicationById(
          {
            user,
            id,
          },
        );

      const medicationVO = {
        success: medicationStatus,
      };
      return res
        .status(200)
        .json(medicationVO);
    } catch (e) {
      return next(e);
    }
  }

  async updateMedication(
    req,
    res,
    next,
  ) {
    const {medication, user} = req.body;

    try {
      const medicationVO =
        await this.medicationService.updateMedication(
          {
            user,
            medication,
          },
        );

      return res
        .status(200)
        .json(medicationVO);
    } catch (e) {
      return next(e);
    }
  }
}

module.exports = MedicationController;

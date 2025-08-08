const ApiError = require('../../classes/api.error');
const {
  generateUUID,
} = require('../../utils/generators');

class MedicationService {
  constructor(medicationRepository) {
    this.medicationRepository =
      medicationRepository;
  }

  async getAllUserMedications(
    user,
    userId,
  ) {
    if (user.id !== userId) {
      throw ApiError.BadRequest(
        'Access denied',
      );
    }

    const medicationTO =
      await this.medicationRepository.findMedicationsByUserId(
        userId,
      );

    if (!medicationTO) {
      return [];
    }

    const medicationVO =
      medicationTO.map(
        MedicationService.toVO,
      );

    return medicationVO;
  }

  async getMedicationById({id, user}) {
    const medicationTO =
      await this.medicationRepository.findMedicationById(
        id,
      );

    if (
      medicationTO.userId !== user.id
    ) {
      throw ApiError.BadRequest(
        'Access denied',
      );
    }

    if (medicationTO) {
      return MedicationService.toVO(
        medicationTO,
      );
    }
    return null;
  }

  async createMedication({
    user,
    medication,
  }) {
    const medicationId = generateUUID();
    const now = Date.now();

    const medicationTO = {
      id: medicationId,
      userId: user.id,
      name: medication.name,
      description:
        medication.description,
      initialAmount: Number(
        medication.initialAmount,
      ),
      targetAmount: Number(
        medication.targetAmount,
      ),
      createdBy: user.id,
      updatedBy: user.id,
      createdAt: now,
      updatedAt: now,
    };

    await this.medicationRepository.createMedication(
      medicationTO,
    );

    const medicationVO = {
      ...medication,
    };
    return medicationVO;
  }

  async updateMedication({
    user,
    medication,
  }) {
    MedicationService.validateMedicationUserPermissions(
      {
        user,
        medication,
      },
    );

    const now = Date.now();

    const updatedMedication = {
      ...medication,
      updatedBy: user.id,
      updatedAt: now,
    };

    const medicationTO =
      await this.medicationRepository.updateMedication(
        updatedMedication,
      );

    const medicationVO =
      MedicationService.toVO(
        medicationTO,
      );
    return medicationVO;
  }

  async deleteMedicationById({
    user,
    id,
  }) {
    const medicationTO =
      await this.medicationRepository.findMedicationById(
        id,
      );

    if (
      medicationTO.userId !== user.id
    ) {
      throw ApiError.BadRequest(
        'Access denied',
      );
    }

    const medicationVO =
      await this.medicationRepository.deleteMedicationById(
        id,
      );

    return medicationVO;
  }

  static validateMedicationUserPermissions({
    user,
    medication,
  }) {
    if (!medication || !user) {
      throw ApiError.BadRequest(
        'Invalid input',
      );
    }

    if (medication.userId !== user.id) {
      throw ApiError.BadRequest(
        'Access denied',
      );
    }
  }

  static toVO(medicationTO) {
    return {
      id: medicationTO.id,
      userId: medicationTO.userId,
      name: medicationTO.name,
      description:
        medicationTO.description,
      initialAmount: Number(
        medicationTO.initialAmount,
      ),
      targetAmount: Number(
        medicationTO.targetAmount,
      ),
    };
  }
}

module.exports = MedicationService;

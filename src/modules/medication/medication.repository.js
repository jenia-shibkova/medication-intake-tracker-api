const DatabaseRepository = require('../../classes/db.repository');
const {
  getValuesFromObject,
  getWhereString,
} = require('../../utils/db');

class MedicationRepository extends DatabaseRepository {
  constructor(dbClient) {
    super(dbClient, 'Medication', [
      'id',
      'userId',
      'name',
      'description',
      'initialAmount',
      'targetAmount',
    ]);
  }

  async createMedication(medicationTO) {
    const keys = `"${Object.keys(medicationTO).join('", "')}"`;
    const values = getValuesFromObject(
      medicationTO,
    ).join(', ');

    const sql = `
      INSERT INTO public."${this.tableName}"
      (${keys}) VALUES (${values});
    `;

    await this.dbClient.query(sql);
  }

  async findMedicationsByUserId(
    userId,
  ) {
    const filter = getWhereString(
      this.tableName,
      {userId},
    );

    const fieldsToSelect = `"${this.columnNames.join('", "')}"`;
    const sql = `SELECT ${fieldsToSelect} FROM public."${this.tableName}" WHERE ${filter};`;

    const queryResult =
      await this.dbClient.query(sql);

    return queryResult.rows || null;
  }

  async findMedicationById(id) {
    const filter = getWhereString(
      this.tableName,
      {id},
    );

    const fieldsToSelect = `"${this.columnNames.join('", "')}"`;
    const sql = `SELECT ${fieldsToSelect} FROM public."${this.tableName}" WHERE ${filter} LIMIT 1;`;

    const queryResult =
      await this.dbClient.query(sql);

    return (
      queryResult.rows?.[0] || null
    );
  }

  async updateMedication(medication) {
    const {
      id,
      name,
      description,
      initialAmount,
      targetAmount,
      updatedAt,
      updatedBy,
    } = medication;

    const sql = `
    UPDATE public."Medication"
    SET
      "name" = $1,
      "description" = $2,
      "initialAmount" = $3,
      "targetAmount" = $4,
      "updatedAt" = $5,
      "updatedBy" = $6
    WHERE "id" = $7
    RETURNING *;
  `;

    const values = [
      name,
      description,
      initialAmount,
      targetAmount,
      updatedAt,
      updatedBy,
      id,
    ];

    const queryResult =
      await this.dbClient.query(
        sql,
        values,
      );

    if (queryResult.rowCount === 0) {
      throw new Error(
        `Medication with id ${id} not found.`,
      );
    }

    return queryResult.rows[0];
  }

  async deleteMedicationById(id) {
    const filter = getWhereString(
      this.tableName,
      {id},
    );

    const sql = `DELETE FROM public."${this.tableName}" WHERE ${filter};`;

    const result =
      await this.dbClient.query(sql);
    return result.rowCount > 0;
  }
}

module.exports = MedicationRepository;

import { DataSource } from 'typeorm';
import { Expense } from '../entities/expense.entity';

export async function purgeExpensesAndResetId(dataSource: DataSource) {
  await dataSource.getRepository(Expense).clear();
  try {
    await dataSource.query("DELETE FROM sqlite_sequence WHERE name='expense';");
  } catch {
    /* empty */
  }
}

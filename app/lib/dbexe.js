import db from "./db";


export const createTable = async (name, columns = []) => {
  const columnsSql = columns
    .map((col) => `${col.name} ${col.type}`)
    .join(',\n'); // কমা দিয়ে প্রতিটি কোলাম আলাদা করো

  const sql = `
    CREATE TABLE IF NOT EXISTS \`${name}\` (
      id INT AUTO_INCREMENT PRIMARY KEY,
      ${columnsSql},
      date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;

  await db.execute(sql);
};


export const addMoreTableCollamn = async (tableName, newColumns = []) => {
  for (const col of newColumns) {
    const sql = `
      ALTER TABLE \`${tableName}\`
      ADD COLUMN IF NOT EXISTS \`${col.name}\` ${col.type}
    `;

    try {
      await db.execute(sql);
    } catch (error) {
      // MySQL doesn't support "IF NOT EXISTS" for ADD COLUMN in all versions,
      // so we can ignore the error if column already exists
      if (error.code === 'ER_DUP_FIELDNAME') {
        console.log(`Column "${col.name}" already exists in table "${tableName}"`);
      } else {
        throw error;
      }
    }
  }
};



export const updateData = async (tableName, data = {}, where = {}) => {
  const setFields = Object.keys(data).map(key => `${key} = ?`).join(', ');
  const values = Object.values(data);

  const whereClause = Object.keys(where).map(key => `${key} = ?`).join(' AND ');
  const whereValues = Object.values(where);

  const sql = `
    UPDATE \`${tableName}\`
    SET ${setFields}
    WHERE ${whereClause}
  `;

  await db.execute(sql, [...values, ...whereValues]);
};

export const insertRow = async (tableName, data = {}) => {
  const columns = Object.keys(data).map((key) => `\`${key}\``).join(', ');
  const placeholders = Object.keys(data).map(() => '?').join(', ');
  const values = Object.values(data);

  const sql = `
    INSERT INTO \`${tableName}\` (${columns})
    VALUES (${placeholders})
  `;

  await db.execute(sql, values);
};

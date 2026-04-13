import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('vendas_db.db');

export const initDB = () => {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS vendas (
      id INTEGER,
      telefone INTEGER,
      nome TEXT,
      valor REAL,
      data TEXT,
      PRIMARY KEY (id, telefone)
    );
  `);
};

export default db;
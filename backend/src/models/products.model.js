const connection = require('./connection');

const getAll = async () => {
  const [produtos] = await connection.execute(
    'SELECT * FROM products ORDER BY id',
  );
  return produtos;
};

const getById = async (id) => {
  const [[produto]] = await connection.execute(
    'SELECT * FROM products WHERE id=?',
    [id],
  );
  return produto;
};
const insert = async (name) => {
  const [{ insertId }] = await connection.execute(
    'INSERT INTO products (name) VALUES (?)',
    [name],
  );
  return insertId;
};
const update = async (id, name) => {
  await connection.execute(
    'UPDATE products SET name=? WHERE id=?',
    [name, id],
  );
};
const deleteProduct = async (id) => {
  await connection.execute(
    'DELETE FROM products WHERE id=?',
    [id],
  );
};

module.exports = {
  getAll,
  getById,
  insert,
  update,
  deleteProduct,
};
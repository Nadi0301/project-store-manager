const { productsService } = require('../services');
const mapStatusHTTP = require('../utils/mapStatusHTTP');

const getAll = async (_req, res) => {
  const { status, data } = await productsService.getAll();

  return res.status(mapStatusHTTP(status)).json(data);
};

const getById = async (req, res) => {
  const { id } = req.params;

  const { status, data } = await productsService.getById(id);

  return res.status(mapStatusHTTP(status)).json(data);
};
const insert = async (req, res) => {
  const { name } = req.body;

  const { status, data } = await productsService.insert(name);

  return res.status(mapStatusHTTP(status)).json(data);
};
const update = async (req, res) => {
  const { id } = req.params;
  const { name } = req.body;

  const { status, data } = await productsService.update(id, name);

  return res.status(mapStatusHTTP(status)).json(data);
};
const deleteProduct = async (req, res) => {
  const { id } = req.params;

  const { status } = await productsService.deleteProduct(id);

  return res.status(mapStatusHTTP(status)).json();
};

module.exports = {
  getAll,
  getById,
  insert,
  update,
  deleteProduct,
};
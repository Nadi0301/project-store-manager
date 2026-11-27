const { salesService } = require('../services');
const mapStatusHTTP = require('../utils/mapStatusHTTP');

const getAll = async (_req, res) => {
  const { data, status } = await salesService.getAll();

  return res.status(mapStatusHTTP(status)).json(data);
};

const getById = async (req, res) => {
  const { id } = req.params;

  const { data, status } = await salesService.getById(id);

  return res.status(mapStatusHTTP(status)).json(data);
};
const insert = async (req, res) => {
  const sales = req.body;
  const { status, data } = await salesService.insertSale(sales);
  return res.status(mapStatusHTTP(status)).json(data);
};

module.exports = {
  getAll,
  getById,
  insert,

};
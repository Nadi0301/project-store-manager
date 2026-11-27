const sinon = require('sinon');
const sinonChai = require('sinon-chai');
const chai = require('chai');
const { expect } = require('chai');

chai.use(sinonChai);

const { salesController } = require('../../../src/controllers');
const { salesService } = require('../../../src/services');
const { NOT_FOUND, SUCCESSFUL } = require('../../../src/utils/status');
const { allSalesFromDb, salesByIdFromDb } = require('../../mocks/sales.mocks');
const { postNewSales } = require('../../mocks/sales.mocks');

describe('Realizando testes - SALE CONTROLLER:', function () {
  it('Buscando todas as vendas com sucesso', async function () {
    sinon.stub(salesService, 'getAll').resolves({ status: SUCCESSFUL, data: allSalesFromDb });

    const req = { params: {}, body: {} };
    const res = {
      status: sinon.stub().returnsThis(),
      json: sinon.stub(),
    };

    await salesController.getAll(req, res);

    expect(res.status).to.have.been.calledWith(200);
    expect(res.json).to.have.been.calledWith(allSalesFromDb);
  });

  it('Buscando venda pelo id com sucesso', async function () {
    sinon.stub(salesService, 'getById').resolves({ status: SUCCESSFUL, data: salesByIdFromDb });

    const req = { params: { id: 1 }, body: {} };
    const res = {
      status: sinon.stub().returnsThis(),
      json: sinon.stub(),
    };

    await salesController.getById(req, res);

    expect(res.status).to.have.been.calledWith(200);
    expect(res.json).to.have.been.calledWith(salesByIdFromDb);
  });

  it('Buscando produto por id inexistente', async function () {
    sinon.stub(salesService, 'getById').resolves({ status: NOT_FOUND, data: { message: 'Sale not found' } });

    const req = { params: { id: 999 }, body: {} };
    const res = {
      status: sinon.stub().returnsThis(),
      json: sinon.stub(),
    };

    await salesController.getById(req, res);

    expect(res.status).to.have.been.calledWith(404);
    expect(res.json).to.have.been.calledWith({ message: 'Sale not found' });
  });
  describe('insert', function () {
    it('deve lidar com a inserção de uma venda', async function () {
      sinon.stub(salesService, 'insertSale').resolves(postNewSales);
      const req = { body: [{ productId: 1, quantity: 1 }] };
      const res = {
        status: sinon.stub().returnsThis(),
        json: sinon.stub(),
      };
      await salesController.insert(req, res);
      expect(res.status).to.have.been.calledWith(201);
      expect(res.json).to.have.been.calledWith(postNewSales.data); 
    });
  });

  afterEach(function () {
    sinon.restore();
  });
});
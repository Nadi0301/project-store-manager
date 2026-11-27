const sinon = require('sinon');
const sinonChai = require('sinon-chai');
const chai = require('chai');
const { expect } = require('chai');

chai.use(sinonChai);
const Sinon = require('sinon');
const { productsController } = require('../../../src/controllers');
const { productsService } = require('../../../src/services');
const { NOT_FOUND, SUCCESSFUL } = require('../../../src/utils/status');
const { allProductsFromModel } = require('../../mocks/products.mocks');
const { createdDriver } = require('../../mocks/products.mocks');

describe('Realizando testes - PRODUCT CONTROLLER:', function () {
  it('Buscando todos os produtos com sucesso', async function () {
    sinon.stub(productsService, 'getAll').resolves({ status: SUCCESSFUL, data: allProductsFromModel });
    const req = { params: {}, body: {} };
    const res = {
      status: sinon.stub().returnsThis(),
      json: sinon.stub(),
    };
    await productsController.getAll(req, res);
    expect(res.status).to.have.been.calledWith(200);
    expect(res.json).to.have.been.calledWith(allProductsFromModel);
  });
  it('Buscando produto pelo id com sucesso', async function () {
    sinon.stub(productsService, 'getById').resolves({ status: SUCCESSFUL, data: allProductsFromModel[0] });
    const req = { params: { id: 1 }, body: {} };
    const res = {
      status: sinon.stub().returnsThis(),
      json: sinon.stub(),
    };
    await productsController.getById(req, res);
    expect(res.status).to.have.been.calledWith(200);
    expect(res.json).to.have.been.calledWith(allProductsFromModel[0]);
  });
  it('Buscando produto por id inexistente', async function () {
    const serviceResponse = { status: NOT_FOUND, data: { message: 'Product not found' } };
    sinon.stub(productsService, 'getById').resolves(serviceResponse);
    const req = { params: { id: 999 }, body: {} };
    const res = {
      status: sinon.stub().returnsThis(),
      json: sinon.stub(),
    };
    await productsController.getById(req, res);
    expect(res.status).to.have.been.calledWith(404);
    expect(res.json).to.have.been.calledWith(serviceResponse.data);
  });

  it('Inserindo produto com sucesso', async function () {
    sinon.stub(productsService, 'insert').resolves(createdDriver);

    const req = { params: { id: 5 }, body: { name: 'Microondas' } };
    const res = {
      status: sinon.stub().returnsThis(),
      json: sinon.stub(),
    };

    await productsController.insert(req, res);
    expect(res.status).to.have.been.calledWith(201);
    expect(res.json).to.have.been.calledWith(createdDriver.data);
  });
  describe('updateProduct', function () {
    it('deve atualizar um produto', async function () {
      sinon.stub(productsService, 'update').resolves({ status: SUCCESSFUL, data: { name: 'd', id: 3 } });
      const req = { params: { id: 3 }, body: { name: 'd' } };
      const res = {
        status: sinon.stub().returnsThis(),
        json: sinon.stub(),
      };
      await productsController.update(req, res);
      expect(res.status).to.have.been.calledWith(200);
      expect(res.json).to.have.been.calledWith({ name: 'd', id: 3 });
    });
  }); 
  describe('deleteProduct', function () {
    it('deve excluir um produto e retornar um código de status 200', async function () {
      const req = { params: { id: 1 } };
      const res = {
        status: Sinon.stub().returnsThis(),
        json: sinon.stub(),
      };
  
      await productsController.deleteProduct(req, res);
      expect(res.status).to.have.been.calledWith(204);
    });
  });
  
  afterEach(function () {
    sinon.restore();
  });
});
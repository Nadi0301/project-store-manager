const chai = require('chai');

const { expect } = chai;
const sinon = require('sinon');
const sinonChai = require('sinon-chai');
const { validateName, validateProductId } = require('../../src/middlewares/products.middleware');
const createProductSchema = require('../../src/middlewares/productSchema');
const { productModel } = require('../../src/models');

chai.use(sinonChai);

describe('realizando testes de middleware', function () { 
  afterEach(function () {
    sinon.restore();
  });
  it('Testa se o middleware de validação de nome aponta erro quando o campo nome não é enviado', async function () {
    const req = { body: { nam: 'Celular' } };
    const res = {
      status: sinon.stub().returnsThis(),
      json: sinon.stub(),
    };

    sinon.stub(createProductSchema, 'validate').returns({ error: { message: 'name is required' } });

    await validateName(req, res);

    expect(res.status).to.have.been.calledWith(400);
    expect(res.json).to.have.been.calledWith({ message: 'name is required' });
  });

  it('Testa se o middleware de validação de nome aponta erro quando o nome tem menos de 5 caracteres', async function () {
    const req = { body: { name: 'cel' } };
    const res = {
      status: sinon.stub().returnsThis(),
      json: sinon.stub(),
    };

    // sinon.stub(createProductSchema, 'validate').returns({ error: { message: 'name length must be at least 5 characters long' } });

    await validateName(req, res);

    expect(res.status).to.have.been.calledWith(422);
    expect(res.json).to.have.been.calledWith({ message: '"name" length must be at least 5 characters long' });
  });

  it('Testa se o middleware de validação de nome aceita nomes corretos', async function () {
    const req = { body: { name: 'Celular' } };
    const res = {
      status: sinon.stub().returnsThis(),
      json: sinon.stub(),
    };
    const next = sinon.stub().returns();

    validateName(req, res, next);

    expect(next).to.have.been.calledWith();
  });
  it('deve tratar erros e retornar um código de status 404', async function () {
    sinon.stub(productModel, 'getById').resolves(null);
    const req = { params: { id: 2 } };
    const res = {
      status: sinon.stub().returnsThis(),
      json: sinon.stub(),
    };
    await validateProductId(req, res);
    expect(res.status).to.have.been.calledWith(404);
    expect(res.json).to.have.been.calledWith({ message: 'Product not found' });
  });
});
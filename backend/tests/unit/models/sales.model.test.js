const sinon = require('sinon');
const sinonChai = require('sinon-chai');
const chai = require('chai');
const { expect } = require('chai');

chai.use(sinonChai);

const { saleModel } = require('../../../src/models');
const { allSalesFromDb, allSaledFromModel, saleFromDb, saleFromModel } = require('../../mocks/sales.mocks');
const connection = require('../../../src/models/connection');

describe('Realizando testes - SALE MODEL:', function () {
  it('Buscando todas as vendas com sucesso', async function () {
    sinon.stub(connection, 'execute').resolves(allSalesFromDb); 
    const result = await saleModel.getAll();
    expect(result).to.be.an('array');
    expect(result).to.be.deep.equal(allSaledFromModel);
  });
  it('Buscando venda pelo id com sucesso', async function () {
    sinon.stub(connection, 'execute').resolves(saleFromDb); 
    const Id = 1;
    const result = await saleModel.getById(Id);
    expect(result).to.be.an('array');
    expect(result).to.be.deep.equal(saleFromModel);
  });
  it('Buscando produto por id inexistente', async function () {
    sinon.stub(connection, 'execute').resolves([]); 
    const Id = 999;
    const result = await saleModel.getById(Id);
    // expect(result).to.be.an('array');
    expect(result).to.be.equal(undefined);
  });
  it('criando nova venda', async function () {
    sinon.stub(connection, 'execute')
      .onCall(0) 
      .resolves([{ insertId: 1 }])
      .onCall(1)
      .resolves([{ affectedRows: 1 }]);
    const sale = [{ productId: 1, quanty: 1 }];
    const result = await saleModel.insert(sale);
    expect(result).to.be.an('object');
    expect(result).to.be.deep.equal({ id: 1, itemsSold: sale });
  });
  afterEach(function () {
    sinon.restore();
  });
});
const DATA = '2021-09-09T04:54:29.000Z';

const allSalesFromDb = [[
  {
    saleId: 1,
    date: DATA,
    productId: 1,
    quantity: 2,
  },
  {
    saleId: 1,
    date: DATA,
    productId: 2,
    quantity: 2,
  },
  {
    saleId: 2,
    date: DATA,
    productId: 1,
    quantity: 2,
  },
]];

const allSaledFromModel = [
  {
    saleId: 1,
    date: DATA,
    productId: 1,
    quantity: 2,
  },
  {
    saleId: 1,
    date: DATA,
    productId: 2,
    quantity: 2,
  },
  {
    saleId: 2,
    date: DATA,
    productId: 1,
    quantity: 2,
  },
];

const saleFromDb = [[
  {
    saleId: 1,
    date: DATA,
    productId: 1,
    quantity: 2,
  },
  {
    saleId: 1,
    date: DATA,
    productId: 2,
    quantity: 2,
  },
]];

const saleFromModel = [
  {
    saleId: 1,
    date: DATA,
    productId: 1,
    quantity: 2,
  },
  {
    saleId: 1,
    date: DATA,
    productId: 2,
    quantity: 2,
  },
];

const salesByIdFromDb = [
  {
    saleId: 1,
    date: DATA,
    productId: 1,
    quantity: 2,
  },
  {
    saleId: 1,
    date: DATA,
    productId: 2,
    quantity: 2,
  },
];

const salesByIdFromModel = [
  {
    saleId: 1,
    date: DATA,
    productId: 1,
    quantity: 2,
  },
  {
    saleId: 1,
    date: DATA,
    productId: 2,
    quantity: 2,
  },
];
const postNewSales = {
  status: 'CREATED',
  data: [{
    productId: 2,
    quantity: 2,
  
  }],
};
module.exports = {
  allSalesFromDb,
  allSaledFromModel,
  salesByIdFromDb,
  salesByIdFromModel,
  postNewSales,
  saleFromModel,
  saleFromDb,
};


'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(_queryInterface) {
    // A coluna category_id já existe.
    // Foi criada pela migration anterior.
  },

  async down(_queryInterface) {
    // Não remover a coluna criada anteriormente.
  },
};

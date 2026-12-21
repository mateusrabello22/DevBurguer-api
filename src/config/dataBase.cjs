module.exports = {
  dialect: 'postgres',
  ...(process.env.DATABASE_URL
    ? {
        use_env_variable: 'DATABASE_URL',
        dialectOptions: {
          ssl: {
            require: true,
            rejectUnauthorized: false,
          },
        },
      }
    : {
        host: 'localhost',
        port: 5432,
        username: 'postgres',
        password: 'postgres',
        database: 'devburguer',
      }),
  define: {
    timestamps: true,
    underscored: true,
    underscoredAll: true,
  },
};
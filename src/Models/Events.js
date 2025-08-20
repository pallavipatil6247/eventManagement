/* eslint-disable no-undef */
module.exports = (sequelize, DataTypes) => {
  const Event = sequelize.define(
    'Event',
    {
      eventId: {
        autoIncrement: true,
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
      },
      title: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      date: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      createdBy: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'users',
          key: 'userId',
        },
      },
    },
    {
      sequelize,
      tableName: 'events',
      timestamps: true,
      indexes: [
        {
          name: 'PRIMARY',
          unique: true,
          using: 'BTREE',
          fields: [{ name: 'eventId' }],
        },
        {
          name: 'createdBy',
          using: 'BTREE',
          fields: [{ name: 'createdBy' }],
        },
      ],
    }
  );

  Event.associate = (models) => {
    Event.belongsTo(models.User, {
      foreignKey: 'createdBy',
      as: 'admin',
    });

    Event.hasMany(models.Registration, {
      foreignKey: 'eventId',
      as: 'registrations',
    });
  };

  return Event;
};

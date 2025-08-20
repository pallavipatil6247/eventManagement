/* eslint-disable no-undef */
module.exports = (sequelize, DataTypes) => {
  const Registration = sequelize.define(
    'Registration',
    {
      registrationId: {
        autoIncrement: true,
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'users',
          key: 'userId',
        },
      },
      eventId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'events',
          key: 'eventId',
        },
      },
      registeredAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      sequelize,
      tableName: 'registrations',
      timestamps: true,
      indexes: [
        {
          name: 'PRIMARY',
          unique: true,
          using: 'BTREE',
          fields: [{ name: 'registrationId' }],
        },
        {
          name: 'user_event_unique',
          unique: true,
          using: 'BTREE',
          fields: [{ name: 'userId' }, { name: 'eventId' }],
        },
      ],
    }
  );

  Registration.associate = (models) => {
    Registration.belongsTo(models.User, {
      foreignKey: 'userId',
      as: 'user',
    });

    Registration.belongsTo(models.Event, {
      foreignKey: 'eventId',
      as: 'event',
    });
  };

  return Registration;
};

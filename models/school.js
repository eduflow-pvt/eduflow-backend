'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class School extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  };
  School.init({
    uuid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4
    },
    name: DataTypes.STRING,
    email: {
      type: DataTypes.STRING,
      unique: true,
    },
    address: DataTypes.STRING,
    mobile: DataTypes.STRING,
    landLine: DataTypes.STRING,
    affiliationCode: DataTypes.STRING,
    board: DataTypes.STRING,
    logo: DataTypes.STRING,
    academicCalendarUrl: DataTypes.STRING,
    schoolCode: {
      type: DataTypes.STRING,
      unique: true
    }
  }, {
    sequelize,
    modelName: 'School',
  });
  School.associate = function ({ User, Circular, ClassSection, TimeTable, Gallery, Event, SchoolTicket, Test }) {
    // associations can be defined here
    School.hasMany(User, {
      foreignKey: 'schoolId', onDelete: 'cascade',
      hooks: true,
    });
    School.hasMany(Circular, {
      foreignKey: 'schoolId', onDelete: 'cascade',
      hooks: true,
    });
    School.hasMany(ClassSection, {
      foreignKey: 'schoolId', onDelete: 'cascade',
      hooks: true,
    });
    School.hasMany(TimeTable, {
      foreignKey: 'schoolId', onDelete: 'cascade',
      hooks: true,
    });
    School.hasMany(Gallery, {
      foreignKey: 'schoolId', onDelete: 'cascade',
      hooks: true,
    });
    School.hasMany(Event, {
      foreignKey: 'schoolId', onDelete: 'cascade',
      hooks: true,
    });
    School.hasMany(SchoolTicket, {
      foreignKey: 'schoolId', onDelete: 'cascade',
      hooks: true,
    });
    School.hasMany(Test, {
      foreignKey: 'schoolId', onDelete: 'cascade',
      hooks: true,
    });

  };
  return School;
};
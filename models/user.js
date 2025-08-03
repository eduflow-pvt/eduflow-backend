'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  };
  User.init({
    uuid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4
    },
    rollNo: {
      type: DataTypes.INTEGER
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    // class: {
    //   type: Sequelize.INT
    // },
    // section: {
    //   type: Sequelize.TEXT('tiny')
    // },
    name: {
      type: DataTypes.STRING
    },
    email: {
      type: DataTypes.STRING,
      unique: true
    },
    mobile: {
      type: DataTypes.STRING,
      unique: true
    },
    password: {
      type: DataTypes.STRING
    },
    fatherName: {
      type: DataTypes.STRING
    },
    motherName: {
      type: DataTypes.STRING
    },
    gender: {
      type: DataTypes.STRING
    },
    fatherOccupation: {
      type: DataTypes.STRING
    },
    fatherMobile: {
      type: DataTypes.STRING
    },
    alternateMobile: {
      type: DataTypes.STRING
    },
    admissionNo: {
      type: DataTypes.INTEGER,
    },
    dob: {
      type: DataTypes.DATE
    },
    registrationNo: {
      type: DataTypes.STRING
    },
    subject: {
      type: DataTypes.STRING
    },
    correspondenceAddress: {
      type: DataTypes.TEXT
    },
    permanentAddress: {
      type: DataTypes.TEXT
    },

    isHosteler: {
      type: DataTypes.BOOLEAN
    },
    //relationnal entities
    schoolId: DataTypes.INTEGER,
    roleId: DataTypes.INTEGER

  }, {
    sequelize,
    modelName: 'User',
  });
  User.associate = function ({ Role, School, Ticket, Leave, ClassSection, SchoolTicket,Mark,Chat }) {
    // associations can be defined here
    User.belongsTo(School, { foreignKey: 'schoolId' });
    User.belongsTo(Role, { foreignKey: 'roleId' });
    User.hasMany(Ticket, { foreignKey: 'userId' });
    User.hasMany(SchoolTicket, { foreignKey: 'schoolId' })
    User.hasMany(Leave, { foreignKey: 'userId' });
    User.hasMany(Mark, { foreignKey: 'userId' });
    User.hasMany(Chat, { foreignKey: 'userId' });
    User.belongsTo(ClassSection, { foreignKey: 'classSectionId' });

  };
  return User;
};
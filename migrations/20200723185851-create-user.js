'use strict';
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('Users', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
        unique: true
      },
      uuid: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4
      },
      isActive: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      },
      rollNo: {
        type: Sequelize.INTEGER
      },
      // class: {
      //   type: Sequelize.INT
      // },
      // section: {
      //   type: Sequelize.TEXT('tiny')
      // },
      name: {
        type: Sequelize.STRING
      },
      email: {
        type: Sequelize.STRING,
        unique: true
      },
      mobile: {
        type: Sequelize.STRING,
        unique: true
      },
      password: {
        type: Sequelize.STRING
      },
      fatherName: {
        type: Sequelize.STRING
      },
      motherName: {
        type: Sequelize.STRING
      },
      gender: {
        type: Sequelize.STRING
      },
      fatherOccupation: {
        type: Sequelize.STRING
      },
      fatherMobile: {
        type: Sequelize.STRING
      },
      alternateMobile: {
        type: Sequelize.STRING
      },
      admissionNo: {
        type: Sequelize.INTEGER
      },
      registrationNo: {
        type: Sequelize.STRING
      },
      subject: {
        type: Sequelize.STRING
      },
      correspondenceAddress: {
        type: Sequelize.TEXT
      },
      permanentAddress: {
        type: Sequelize.TEXT
      },
      dob: {
        type: Sequelize.DATE
      },
      isHosteler: {
        type: Sequelize.BOOLEAN
      },

      //foreign keys
      schoolId: {
        type: Sequelize.INTEGER,
        references: {
          model: 'Schools', // 'users' refers to table name
          key: 'id', // 'id' refers to column name in user table
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },

      roleId: {
        type: Sequelize.INTEGER,
        references: {
          model: 'Roles', // 'users' refers to table name
          key: 'id', // 'id' refers to column name in user table
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      classSectionId: {
        type: Sequelize.INTEGER,
        references: {
          model: 'ClassSections', // 'users' refers to table name
          key: 'id', // 'id' refers to column name in user table
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },

      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('Users');
  }
};
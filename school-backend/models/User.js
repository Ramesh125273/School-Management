
const {DataTypes} = require("sequelize");
const { sequelize } = require("../config/database");

const User = sequelize.define("User", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
      
    name: {
        type: DataTypes.STRING(100),
        allowNull:false
    },

    email: {
        type: DataTypes.STRING(150),
        allowNull: false,
        unique: true,
        validate: {
            isEmail:true
        }
    },

    password: {
         type:DataTypes.STRING,
         allowNull: false  
    },

    role: {
        type: DataTypes.ENUM(
            "admin", "teacher", "student", "parent"
        ),
        defaultValue: "student",
        allowNull: false
    },

    status: {
        type: DataTypes.ENUM("active", "inactive"),
        defaultValue: "active"
    }
}, {
    tableName: "users",
    timestamps: true
});

module.exports = User;
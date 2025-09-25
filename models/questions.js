module.exports = (sequelize, DataTypes) => {
  const Question = sequelize.define('Question', {
    fromUserId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    fromFullName: {
      type: DataTypes.STRING,
      allowNull: false
    },
    fromEmail: {
      type: DataTypes.STRING,
      allowNull: false
    },
    toSpeakerId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    toSpeakerName: {
      type: DataTypes.STRING,
      allowNull: false
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    isAnswered: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    isVisible: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    eventId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Events',
        key: 'id'
      }
    },
    eventName: {
      type: DataTypes.STRING,
      allowNull: false,
    }
  }, {
    timestamps: true
  });

  Question.associate = function (models) {
    Question.belongsTo(models.Event, {
      foreignKey: 'eventId',
      as: 'event'
    });
    
    Question.belongsTo(models.User, {
      foreignKey: 'fromUserId',
      as: 'fromUser'
    });

    Question.belongsTo(models.Speaker, {
      foreignKey: 'toSpeakerId',
      as: 'toSpeaker'
    });
  };

  return Question;
};

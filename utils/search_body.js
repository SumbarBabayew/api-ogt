const { Op } = require("sequelize");

const capitalize = function (string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
};
function genKeywords(keyword) {
  return [
    `%${keyword}%`,
    `%${keyword.toLowerCase()}%`,
    `%${keyword.toUpperCase()}%`,
    `%${capitalize(keyword.toLowerCase())}%`,
  ];
}
exports.search_body = (fields, keyword) => {
  var result = {};
  fields.forEach(f => {
    result[f] = {
      [Op.like]: {
        [Op.any]: genKeywords(keyword),
      },
    };
  });
  return result;
};

exports.search_user = (keyword) => {
  let keywords = [
    `%${keyword}%`,
    `%${keyword.toLowerCase()}%`,
    `%${keyword.toUpperCase()}%`,
    `%${capitalize(keyword.toLowerCase())}%`,
  ];

  return {
    [Op.or]: [
      {
        firstName: {
          [Op.like]: {
            [Op.any]: keywords,
          },
        },
      },
      {
        lastName: {
          [Op.like]: {
            [Op.any]: keywords,
          },
        },
      },
      {
        position: {
          [Op.like]: {
            [Op.any]: keywords,
          },
        },
      },
      {
        email: {
          [Op.like]: {
            [Op.any]: keywords,
          },
        },
      },
    ],
  };
};


exports.search_speaker = (keyword) => {
  let keywords = [
    `%${keyword}%`,
    `%${keyword.toLowerCase()}%`,
    `%${keyword.toUpperCase()}%`,
    `%${capitalize(keyword.toLowerCase())}%`,
  ];

  return {
    [Op.or]: [
      {
        nameRu: {
          [Op.like]: {
            [Op.any]: keywords,
          },
        },
      },
      {
        nameEn: {
          [Op.like]: {
            [Op.any]: keywords,
          },
        },
      },
      {
        positionEn: {
          [Op.like]: {
            [Op.any]: keywords,
          },
        },
      },
    ],
  };
};


exports.search_company = (keyword, otherParams) => {
  let keywords = [
    `%${keyword}%`,
    `%${keyword.toLowerCase()}%`,
    `%${keyword.toUpperCase()}%`,
    `%${capitalize(keyword.toLowerCase())}%`,
  ];
  return {
    ...otherParams,
    [Op.or]: [
      {
        nameRu: {
          [Op.like]: {
            [Op.any]: keywords,
          },
        },
      },
      {
        nameEn: {
          [Op.like]: {
            [Op.any]: keywords,
          },
        },
      },
      {
        nameX: {
          [Op.like]: {
            [Op.any]: keywords,
          },
        },
      },
    ],
  };
};

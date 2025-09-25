"use strict";
const bcrypt = require("bcryptjs");
require('dotenv').config();
module.exports = {
  up: async (queryInterface, DataTypes) => {
    await queryInterface.bulkInsert(
      "Feedbacks",
      [
        {
          fullnameEn: "Ismadi Bin Ismail",
          fullnameRu: "Исмади Бин Исмаил",
          fullnameX: "Ismadi Bin Ismail",
          companyEn: "PETRONAS Carigali (Turkmenistan) Sdn Bhd",
          companyRu: "PETRONAS Carigali (Turkmenistan) Sdn Bhd",
          companyX: "“PETRONAS Çarigali (Türkmenistan) Sdn Bhd” kompaniýasynyň Baş ýerine ýetiriji Direktory",
          email: "",
          image: "./public/feedbacks/3912ec56-1b56-4f22-8fa2-e8e763bab020.webp",
          stars: 5,
          feedbackEn: "I truly believe that OGT2023 has met its objectives to offer and attract more investment opportunities for oil and gas sector in Turkmenistan. I can feel the positive climate and environment throughout the forum.",
          feedbackRu: "Я искренне верю, что OGT2023 достигла своих целей — предложить и привлечь больше инвестиционных возможностей для нефтегазового сектора Туркменистана. Я чувствую позитивный климат и атмосферу на форуме.",
          feedbackX: "OGT2023 Türkmenistanyň nebit-gaz pudagy üçin has köp maýa goýum mümkinçiliklerini hödürlemek we çekmek maksatlaryna ýetendigine tüýs ýürekden ynynýaryn. Forumda hoşniýetli howany we atmosferany duýýaryn",
          isVisible: true,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now")
        },
        {
          fullnameEn: "Oliver Eke",
          fullnameRu: "Оливер Ик",
          fullnameX: "Oliwer Ik",
          companyEn: "ISE Energy (UK)",
          companyRu: "ISE Energy (ВБ)",
          companyX: "ISE Energy (BB)",
          email: "",
          image: "./public/feedbacks/c29f8e67-663f-44ed-9786-5e0e1a57c87e.webp",
          stars: 5,
          feedbackEn: "OGT - Excellent for networking and new business opportunities in the Turkmen energy sector!",
          feedbackRu: "OGT – отличная платформа для установления контактов и возможностей для развития бизнеса в энергетическом секторе Туркменистана!",
          feedbackX: "OGT - Türkmenleriň energiýa pudagynda aragatnaşyk we täze iş mümkinçilikleri üçin ajaýyp!",
          isVisible: true,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now")
        },
        {
          fullnameEn: "Andrew Beadle",
          fullnameRu: "Эндрю Бидл",
          fullnameX: "Endrýu Bidl",
          companyEn: "Siemens Energy",
          companyRu: "Siemens Energy",
          companyX: "Siemens Energy",
          email: "",
          image: "./public/feedbacks/c167dbc9-f8b7-4624-a901-37008083552f.webp",
          stars: 5,
          feedbackEn: "The conference was very good and well organized as ever. The meetings we had with Turkmengas and Turkmenoil at the conference were very good.",
          feedbackRu: "Конференция была насыщенной и организованна на высоко профессиональном уровне. Встречи с «Туркменгазом» и «Туркмен нефтью» на конференции были продуктивными. ",
          feedbackX: "Maslahat öňküsi ýaly gaty gowy we ýokary derejede gurnaldy. Maslahatda “Turkmengas” we “Türkmennebit” bilen geçiren duşuşyklarymyz ýerlikli boldy. Mundan başga-da Aýroportdaky CIP hyzmatlary hem has gowy boldy diýsem ýalňyşmaryn.",
          isVisible: true,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now")
        },
        {
          fullnameEn: "Drew Powel",
          fullnameRu: "Дрю Пауэлл",
          fullnameX: "Drýu Powel",
          companyEn: "GaffneyCline",
          companyRu: "GaffneyCline",
          companyX: "GaffneyCline",
          email: "",
          image: "./public/feedbacks/ef01564c-41f0-480e-8aa3-0ad7c31e6b8c.webp",
          stars: 4,
          feedbackEn: "OGT is a great opportunity for all of us in the energy industry to discuss, share and collaborate.",
          feedbackRu: "OGT — прекрасная возможность для установления сотрудничества, обсуждения и предоставления информации для всех, кто работает в энергетической отрасли",
          feedbackX: "OGT, energiýa pudagynda hemmämiz üçin pikir alyşmak, paýlaşmak we hyzmatdaşlyk etmek üçin ajaýyp mümkinçilikdir.",
          isVisible: true,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now")
        },
        {
          fullnameEn: "Vladimir Valetka",
          fullnameRu: "Владимир Валетка",
          fullnameX: "Wladimir Waletka",
          companyEn: "UN",
          companyRu: "ООН",
          companyX: "Ykdysatçy, BMG –nyň Türkmenistanda hemişelik koordinatorynyň ofisi",
          email: "",
          image: "./public/feedbacks/0cef9071-fd7e-4474-b1c9-ada625e4e5c4.webp",
          stars: 5,
          feedbackEn: "The OGT events of Turkmen Forum balance experienced top-notch speakers and key government experts paving the way to the country’s energy transition. Extremely well designed and conducted, keep it up!",
          feedbackRu: "Мероприятия OGT в рамках Туркменского форума сочетают в себе опыт первоклассных докладчиков и ключевых государственных экспертов, прокладывающих путь к энергетическому переходу страны. Очень хорошо оформлено и проведено, так держать!",
          feedbackX: "“Türkmen forumyň çäklerinde OGT çäreleri, ýurduň energiýa geçişine ýol açýan ýokary derejeli spikerleriň we easy döwlet hünärmenleriň tejribesini jemleýär. Örän oňat bezelen we ýerine ýetirilen, şeýle dowam etdiriň!” ",
          isVisible: true,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now")
        },
        {
          fullnameEn: "Julian Bowden",
          fullnameRu: "Джулиан Боуден",
          fullnameX: "Julliýan Bowden",
          companyEn: "Oxford Institute For Energy Studies",
          companyRu: "Оксфордский институт энергетических исследований",
          companyX: "Oksford energiýa gözleg instituty",
          email: "",
          image: "./public/feedbacks/405ea37e-4553-4755-ac8b-f58ffe386fb9.webp",
          stars: 5,
          feedbackEn: "OGT conferences are the most important events in the energy sector of Turkmenistan where the latest news, trends and investment opportunities in the Turkmen energy sector are presented and discussed.",
          feedbackRu: "Мероприятия OGT являются важнейшими событиями в энергетическом секторе Туркменистана, на которых представлены последние новости, тенденции и инвестиционные возможности туркменского энергетического сектора.",
          feedbackX: "OGT konferensiýalary, Türkmenistanyň energiýa pudagynda iň soňky habarlar, ugurlar we maýa goýum mümkinçilikleri hödürlenýän we ara alnyp maslahatlaşylýan Türkmenistanyň energiýa pudagynda iň möhüm wakalardyr.",
          isVisible: true,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now")
        },
        {
          fullnameEn: "Medhat M.Kamal",
          fullnameRu: "Медхад М.Камаль",
          fullnameX: null,
          companyEn: "2023 SPE",
          companyRu: "2023 SPE",
          companyX: null,
          email: null,
          image: "./public/feedbacks/1ca6bd7b-87b5-40a4-9e21-f059242a3180.webp",
          stars: 5,
          feedbackEn: "The Conference sessions as well as the accompanying events create the necessary conditions for working as a group to discuss the methods of solving current issues. I look forward to attending future OGT events.",
          feedbackRu: "Заседания Конференции, а также сопутствующие мероприятия создают необходимые условия для работы в группе по обсуждению методов решения текущих вопросов. Я с нетерпением жду возможности посетить будущие мероприятия OGT.",
          feedbackX: null,
          isVisible: true,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now")
        }
      ],
      {}
    );
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete("Feedbacks", null, {});
  },
};
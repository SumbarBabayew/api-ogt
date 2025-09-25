"use strict";
require('dotenv').config();
module.exports = {
  up: async (queryInterface, DataTypes) => {
    await queryInterface.bulkInsert(
      "Hotels",
      [
        {
          nameEn: "Yyldyz hotel",
          nameRu: "Йылдыз отель",
          nameX: "\"Ýyldyz\" myhmanhanasy",
          aboutEn: `Yyldyz Hotel (20 km from the airport) is a luxurious fivestar hotel in Ashgabat, the capital of Turkmenistan. The building stands in the foothills of the Kopetdag Mountains. At 107 meters high, it is the highest hotel in Turkmenistan and represents a modern hospitality complex that offers a high-class and diversified range of services.`,
          aboutRu: `Отель Йылдыз (20 км от аэропорта) — роскошный пятизвездочный отель в Ашхабаде. Отель расположен в предгорьях Копетдага,является самым высоким отелем в Туркменистане высотой 107 метров и представляет собой современный гос тиничный комплекс, предлагающий высококлассный и разнообразный спектр услуг.`,
          aboutX: `“Ýyldyz” myhmanhanasy (howa menzilinden 20 km uzakda) - kaşaň Aşgabatdaky bäş ýyldyzly myhmanhana. Myhmanhana  Kopetdagyň eteginde ýerleşýär. Beýikligi 107 metr bolan Türkmenistanda häzirki zaman myhmanhana toplumy, ýokary derejeli we dürli görnüşli hyzmatlary hödürleýär.`,
          checkInTime: "12:00",
          checkOutTime: "12:00",
          image: "./public/hotels/hotels/add0c5cd-e6ae-44c6-b547-06c6905ca6d3.webp",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          nameEn: "Oguzkent hotel",
          nameRu: "Огузкент отель",
          nameX: "\"Oguzkent\" myhmanhanasy",
          aboutEn: `Oguzkent is a five-star hotel in Ashgabat, located on Bitarap Turkmenistan Avenue. The hotel is 20 minutes' drive from the airport. Next to the hotel are the Central Bank of Turkmenistan, a number of ministries, museums and theaters, shopping centers and bazaars within a radius of one kilometer. The hotel has 299 rooms, three restaurants with international cuisine, a bar, a two-story spa with indoor and outdoor pools, sauna, fitness room and tennis courts.`,
          aboutRu: `Огузкент — пятизвёздочный отель в Ашхабаде, расположен по проспекту Битарап Туркменистан, в 20 минутах езды от аэропорта. По соседству находятся Центральный банк Туркменистана, ряд министерств, музей и театры, в радиусе одного километра торговые центры и базары. В отеле расположены 299 номеров, три ресторана с международной кухней, бар, двухэтажный спа с крытым и открытыми бассейнами, сауной, фитнес-залом и теннисными кортами.`,
          aboutX: `Oguzkent Aşgabatdaky bäş ýyldyzly myhmanhana, Bitarap Türkmenistan şaýolunda ýerleşýär. Myhmanhana howa menzilinden 20 minutlyk aralykda. Myhmanhananyň golaýynda Türkmenistanyň Merkezi Banky, birnäçe ministrlikler, muzeýler we teatrlar, söwda merkezleri we bazarlar ýerleşýär. Myhmanhanada 299 otag, halkara aşhanasy bolan üç restoran, bar, ýapyk we açyk howuzly iki gatly spa, sauna, fitnes otagy we tennis kortlary bar.`,
          checkInTime: "12:00",
          checkOutTime: "12:00",
          image: "./public/hotels/hotels/86f81840-fa0e-41f6-9b0f-410b4e6576fd.webp",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          nameEn: "Archabil hotel",
          nameRu: "Арчабиль отель",
          nameX: "\"Arçabil\" myhmanhanasy",
          aboutEn: `Archabil Hotel is just near Kopetdag mountains' foothills so you can enjoy a magnificent view of Ashgabat city on one side and Kopetdag mountains on another. Worldclass restaurants offer Turkish, French, and Italian cuisine, a vegetarian menu, and a variety of Turkmen national dishes. This sixteen-story luxury building meets top international standards. It offers visitors a restaurant with a panoramic view, gym, swimming pool, sauna, salt room, and sports grounds.The hotel boasts an offer of world-class cuisine of Turkish, French, and Italian cuisine and a variety of Turkmen national dishes.`,
          aboutRu: `Отель Арчабиль (5 км от аэропорта) расположен у предгорья Копетдага, что позволяет посетителям отеля наслаждаться великолепным видом на город Ашхабад с одной стороны и горы с другой. Шестнадцатиэтажное роскошное здание полностью отвечает современным мировым требованиям. К услугам гостей отеля ресторан с панорамным видом, тренажерный зал, бассейн, сауна, соляная комната и спортивные площадки.`,
          aboutX: `Arçabil myhmanhanasy (howa menzilinden 5km uzaklykda) Köpetdagyň eteginde ýerleşýär. Myhmanhana Aşgabadyň we Köpetdagyň ajaýyp gözelliklerinden lezzet almaga mümkinçilik berýär. On alty gatly kaşaň bina doly häzirki zaman dünýä talaplaryna laýyk gelýär. Myhmanhanada panoramik görnüşli myhmanhana, sport zaly, basseýn, sauna we sport meýdançalary bar.`,
          checkInTime: "12:00",
          checkOutTime: "12:00",
          image: "./public/hotels/hotels/d03b6423-8e64-44e2-bb85-f661c5101e05.webp",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          nameEn: "Divan hotel",
          nameRu: "Диван отель",
          nameX: "\"Diwan\" myhmanhanasy",
          aboutEn: `Divan hotel is located in the center of the capital. The hotel provides a high level of comfort, a wide range of services, and a convenient location. The hotel building has 128 rooms, including VIPs and deluxe rooms. Cozy rooms have all you need for a comfortable stay.`,
          aboutRu: `Отель Диван расположен в центре столицы, обеспечивая высокий уровень комфорта благодаря качественному обслуживанию, широкому спектру услуг и удобному месторасположению. В здании отеля располагаются 128 номеров, в том числе VIP- персон и класса люкс. Уютные номера имеют всё необходимое для комфортного пребывания.`,
          aboutX: `“Diwan” myhmanhanasy paýtagtyň merkezinde ýerleşýär. Myhmanhana ýokary hilli saglyk hyzmatlaryny hödürleýär. Myhmanhanada 128 sany otag, sport zaly, spa otaglary we restoran bar.`,
          checkInTime: "12:00",
          checkOutTime: "12:00",
          image: "./public/hotels/hotels/133eb87a-abda-4531-ad51-38bbc6f6b585.webp",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
      ],
      {}
    );
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete("Hotels", null, {});
  },
};
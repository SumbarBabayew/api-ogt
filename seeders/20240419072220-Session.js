"use strict";
const bcrypt = require("bcryptjs");
require('dotenv').config();
module.exports = {
  up: async (queryInterface, DataTypes) => {
    await queryInterface.bulkInsert(
      "Sessions",
      [
        {
          nameEn: "OFFICIAL OPENING OF THE FORUM. Plenary session",
          nameRu: "ОФИЦИАЛЬНОЕ ОТКРЫТИЕ, ОБХОД ВЫСТАВКИ И ТОРГИ",
          nameX: "FORUMYŇ RESMI AÇYLYŞ DABARASY. Plenar mejlisi",
          topicEn: "ECONOMIC DEVELOPMENT OF TURKMENISTAN AND ITS INVESTMENT POTENTIAL",
          topicRu: "ЭКОНОМИЧЕСКОЕ РАЗВИТИЕ И ИНВЕСТИЦИОННЫЙ ПОТЕНЦИАЛ ТУРКМЕНИСТАНА",
          topicX: "TÜRKMENISTANYŇ YKDYSADY ÖSÜŞI WE MAÝA GOÝUM KUWWATY",
          aboutEn: `The session will discuss Turkmenistan's strategic advantages and
          investment opportunities, its role in the region's sustainable development, and
          strategies for attracting foreign investment. It will also present new investment
          opportunities for the country and new investment projects in various sectors
          of the economy, including infrastructure projects of international importance.`,
          aboutRu: `На сессии будут обсуждаться стратегические преимущества и инвестиционные возможности
          Туркменистана, его роль в устойчивом развитии региона и стратегии, направленные на привлечение
          иностранных инвестиций. Будут представлены новые инвестиционные возможности страны и новые
          инвестиционные проекты в различных секторах экономики, включая инфраструктурные проекты
          международного значения.`,
          aboutX: `Mejlisde Türkmenistanyň strategiki ähmiýetleri we maýa goýum
          mümkinçilikleri, sebitiň durnukly ösüşindäki orny we daşary ýurt maýa
          goýumlaryny çekmäge gönükdirilen strategiýalar ara alnyp maslahatlaşylar.
          Ýurt üçin täze maýa goýum mümkinçilikleri we ykdysadyýetiň dürli
          pudaklarynda täze maýa goýum taslamalary, şol sanda halkara ähmiýetli
          infrastruktura taslamalary hödürlener.`,
          time: "19.09.2024",
          orderNumber: 1,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          nameEn: "Session 1 (panel discussion)",
          nameRu: "Сессия 1 (панельная дискуссия)",
          nameX: "1-nji Panel Maslahaty",
          topicEn: "ROLE OF THE FUEL AND ENERGY SECTOR OF TURKMENISTAN IN THE REGIONAL ENERGY TRANSITION: MAIN TRENDS AND INVESTMENT OPPORTUNITIES. ENERGY SUSTAINABILITY.",
          topicRu: "РОЛЬ ТОПЛИВНО-ЭНЕРГЕТИЧЕСКОГО СЕКТОРА ТУРКМЕНИСТАНА В РЕГИОНАЛЬНОМ ЭНЕРГЕТИЧЕСКОМ ПЕРЕХОДЕ: ОСНОВНЫЕ ТРЕНДЫ И ИНВЕСТИЦИОННЫЕ ВОЗМОЖНОСТИ. ЭНЕРГЕТИЧЕСКАЯ УСТОЙЧИВОСТЬ.",
          topicX: "TÜRKMENISTANYŇ ÝANGYÇ–ENERGETIKA PUDAGYNYŇ SEBITLEÝIN ENERGETIKI GEÇIŞINDE ORNY: ESASY UGURLAR WE MAÝA GOÝUM MÜMKINÇILIKLERI. ENERGETIKI DURNYKLYLYK.",
          aboutEn: `The session will examine the latest trends in the global energy market, with a
          focus on the growing shift towards decarbonization, technological advances, and
          clean energy alternatives. Key discussions will highlight Turkmenistan's strategic
          role in the global energy market and the country's capabilities to strengthen its
          energy infrastructure, diversify export routes, and engage in mutually beneficial
          international cooperation.
          The session aims to identify areas in which Turkmenistan can use its vast
          energy resources, promoting sustainable development and strengthening
          its position in the global energy market. Extensive opportunities will be presented
          to attract foreign direct investment in various projects, including the
          development of hydrocarbon resources in offshore blocks of the Caspian Sea, the
          development of the next stages of industrial development of the giant Galkynysh
          field, and the implementation of the project for the construction of the
          Turkmenistan-Afghanistan-Pakistan-India (TAPI) gas pipeline. Issues of
          cooperation in the field of global energy security and sustainable
          development will also be discussed.`,
          aboutRu: `На сессии будут рассмотрены последние тенденции на мировом энергетическом рынке с
          акцентом на растущий сдвиг в сторону декарбонизации, технологических достижений и
          альтернативных источников чистой энергии. Основные дискуссии подчеркнут стратегическую
          роль Туркменистана на мировом энергетическом рынке, подчеркнув возможности страны по
          укреплению своей энергетической инфраструктуры, диверсификации экспортных маршрутов и
          участию во взаимовыгодном международном сотрудничестве. Сессия направлена на
          определение направлений, в которых Туркменистан может использовать свои огромные
          энергетические ресурсы, способствуя устойчивому развитию и укреплению своих позиций на
          глобальном энергетическом рынке. Будут представлены обширные возможности привлечения
          прямых иностранных инвестиций в различные проекты, включая освоение углеводородных
          ресурсов на морских блоках Каспийского моря, разработку очередных этапов промышленного
          освоения гигантского месторождения «Галкыныш», реализацию проекта строительства
          газопровода Туркменистан-Афганистан-Пакистан-Индия (ТАПИ). Будут также обсуждены
          вопросы сотрудничества в области глобальной энергетической безопасности и устойчивого
          развития.`,
          aboutX: `Maslahatda dekarbonizasiýa, tehnologiki üstünliklere we arassa energiýanyň alternatiw
          çeşmelerine barha artýan üýtgeşmä ünsi jemläp, dünýä energetiki bazaryndaky soňky
          tendensiýalary gözden geçiriler. Esasy maslahatlar, Türkmenistanyň dünýä energetika
          bazaryndaky strategiki ornuny görkezer, ýurduň energiýa infrastrukturasyny berkitmek, eksport
          ugurlaryny diwersifikasiýalaşdyrmak we özara bähbitli halkara hyzmatdaşlygy ýola goýmak
          mümkinçilikleri bellenip geçiler. Maslahatda, Türkmenistanyň ägirt uly energiýa çeşmelerinden
          peýdalanyp biljek ugurlaryny kesgitlemäge, durnukly ösüşi ösdürmäge we dünýä energiýa
          bazaryndaky ornuny berkitmäge gönükdirilendir. Dürli taslamalara, şol sanda Hazar deňziniň
          deňiz bloklarynda uglewodorod baýlyklaryny özleşdirmek, ägirt uly “Galkynyş” ýatagynyň senagat
          ösüşiniň indiki tapgyrlaryny ösdürmek, Türkmenistan-Owganystan-Pakistan-Hindistan (TAPI) gaz
          geçirijisiniň gurluşygy taslamanyň durmuşa geçirilmegi üçin göni daşary ýurt maýa goýumlaryny
          çekmek boýunça giň mümkinçilikler hödürlener. Şeýle hem bütindünýa energetiki howupsyzlygy
          we durnukly ösüş pudaklarynda hyzmatdaşlyk meseleleri hem ara alnyp maslahatlaşylar. `,
          time: "19.09.2024",
          orderNumber: 2,
          agendaId: 10,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          nameEn: "Session 2 (panel discussion)",
          nameRu: "Сессия 2 (панельная дискуссия)",
          nameX: "2-nji Panel Maslahaty",
          topicEn: "TRANSPORT CONNECTIVITY AND SUSTAINABILITY: INVESTMENT PROJECTS IN THE FIELD OF TRANSPORT AND COMMUNICATIONS",
          topicRu: "ТРАНСПОРТНАЯ СВЯЗАННОСТЬ И УСТОЙЧИВОСТЬ: ИНВЕСТИЦИОННЫЕ ПРОЕКТЫ В ОБЛАСТИ ТРАНСПОРТА И КОММУНИКАЦИЙ",
          topicX: "ULAG ARAGATNAŞYGY WE DURNYKLYLYK. ULAG WE ARAGATNAŞYK PUDAKLARYNDA MAÝA GOÝUM TASLAMALARY",
          aboutEn: `In the context of global economic transformation, sustainable transport systems,
          logistics connectivity, and the construction of reliable transport and communication
          infrastructure are particularly important. Turkmenistan welcomes investors and
          experts in the transport and communications sector and is ready to expand
          cooperation on the implementation of joint projects for the construction and
          modernization of maritime, rail, and air transportation infrastructure and the creation
          and operation of satellite communication systems.`,
          aboutRu: `В условиях глобальной трансформации экономики развитие устойчивых транспортных систем,
          логистической взаимосвязанности, построение надежной транспортно-коммуникационной
          инфраструктуры приобретают особое значение. Туркменистан приветствует инвесторов и экспертов
          в транспортно-коммуникационной сфере и готов к расширению сотрудничества по реализации
          совместных проектов по строительству и модернизации инфраструктуры морских, железнодорожных
          и авиационных перевозок, созданию и эксплуатации спутниковых систем связи.`,
          aboutX: `Bütindünýä ykdysady özgerişleriň şertlerinde durnukly ulag ulgamlarynyň ösüşi, logistika özara
          baglanşygy, we ygtybarly ulag we aragatnaşyk infrastrukturasynyň gurluşygy aýratyn möhüm orna
          eýe bolýar. Türkmenistan ulag we aragatnaşyk pudagyndaky maýadarlary we hünärmenleri
          garşylaýar we deňiz, demir ýol we howa transport infrastrukturasyny gurmak we
          döwrebaplaşdyrmak, hemra aragatnaşyk ulgamlaryny döretmek we işlemek boýunça bilelikdäki
          taslamalary durmuşa geçirmek boýunça hyzmatdaşlygy giňeltmäge taýýardygy bellenip geçiler.`,
          time: "20.09.2024",
          orderNumber: 3,
          agendaId: 15,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          nameEn: "Session 3 (panel discussion)",
          nameRu: "Сессия 3 (панельная дискуссия)",
          nameX: "3-nji Panel Maslahaty",
          topicEn: "DIVERSIFICATION OF THE ECONOMY OF TURKMENISTAN. TRAINING PROFESSIONAL WORKFORCE IN THE INNOVATIVELY DEVELOPING ECONOMY.",
          topicRu: "ДИВЕРСИФИКАЦИЯ ЭКОНОМИКИ ТУРКМЕНИСТАНА. ПОДГОТОВКА ПРОФЕССИОНАЛЬНЫХ КАДРОВ В УСЛОВИЯХ ИННОВАЦИОННОГО РАЗВИТИЯ СТРАНЫ.",
          topicX: "TÜRKMENISTANYŇ YKDYSADYÝETINIŇ DIWERSIFIKASYÝASY. ÝURDYŇ INNOWASION ÖSÜŞ ŞERTLERINDE ÝOKARY DEREJELI HÜNÄRMENLERI TAÝÝARLAMAK.",
          aboutEn: `State and national programmes aim to diversify several priority sectors of
          the economy. Successful diversification is achieved with a balanced portfolio of
          national assets-natural resources, human capital, and institutions. An asset
          diversification strategy makes the economy more productive, creating new jobs.
          Economies become more resilient by creating global value chains and expanding
          trade and trade and cooperation. This session will discuss issues of industry
          diversification and the transition from a focus on raw materials to the creation of
          industries for processing existing natural resources. It will also cover attracting
          investment in new infrastructure projects, with a special emphasis on
          construction, transport, information technology, and telecommunications.`,
          aboutRu: `Государственные и национальные программы нацелены на диверсификацию ряда приоритетных
          отраслей экономики. Успешная диверсификация достигается при сбалансированном портфеле
          национальных активов – это природные ресурсы, человеческий капитал и институты. Стратегия
          диверсификации активов позволяет экономику сделать более производительной, с созданием новых
          рабочих мест. Экономика становится более устойчивой за счет создания глобальных стоимостных
          цепочек и расширения торговли и торговых рынков сбыта. Вопросы диверсификации отраслей,
          перехода от сырьевой направленности к созданию отраслей переработки имеющихся природных
          ресурсов – важные темы обсуждения на данной сессии. Будут затронуты темы привлечения
          инвестиций в новые инфраструктурные проекты с особым акцентом на строительство, транспорт,
          информационные технологии и телекоммуникации. `,
          aboutX: `Döwlet we milli maksatnamalary ykdysadyýetiň ileri tutulýan pudaklaryny diwersifikasiýa etmäge
          gönükdirilendir. Üstünlikli diwersifikasiýa milli aktiwleriň ýagny tebigy baýlyklaryň, adam kapitalynyň
          we institutlaryň deňagramly portfeli bilen gazanylýar. Aktiwleriň diwersifikasiýasynyň ýörelgesi
          ykdysadyýeti has öndürijilikli bolmaga mümkinçilik berýär we täze iş orunlary döredýär.
          Ykdysadyýet, bütindünýä gymmatlyklar zynjyrlaryny döretmek we söwda nokatlaryny giňeltmek
          arkaly has durnukly bolýar. Pudaklaryň diwersifikasiýasy soragy, çig maly bar bolan tebigy
          baýlyklary gaýtadan işlemek üçin pudaklary döretmek ýaly soraglar bu maslahatyň möhüm
          mowzuklarynyň biridir. Täze infrastruktura taslamalaryna maýa goýumlaryny çekmek ugurlary, şol
          sanda gurluşyk, ulag, maglumat-tehnologiýasy we telekommunikasiýa ugurlaryna aýratyn üns
          berler`,
          time: "20.09.2024",
          orderNumber: 4,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          nameEn: "Session 4 (panel discussion)",
          nameRu: "Сессия 4 (панельная дискуссия)",
          nameX: "4-nji Panel Maslahaty",
          topicEn: "DIGITAL TRANSFORMATION FOR SUSTAINABLE DEVELOPMENT",
          topicRu: "ЦИФРОВАЯ ТРАНСФОРМАЦИЯ В ИНТЕРЕСАХ УСТОЙЧИВОГО РАЗВИТИЯ",
          topicX: "DURNUKLY ÖSÜŞ BÄHBITLERI ÜÇIN SANLY GEÇIŞ",
          aboutEn: `The trend of the time is digitalization. Dynamically developing economy can
          evolve through the introduction of digital technologies that open up new
          opportunities for economic development, policy implementation, and
          management of public services and, at the same time, have a high
          potential for improving the management of natural resources and contributing
          to the transition to a circular economy (closed loop), filling information gaps,
          increasing efficiency and new forms of economic activity, including changes in
          the structure of production and consumption. This requires special
          attention since digital technologies can be energy and resource-intensive and
          impact the environment and material costs. The session will address the
          impact of digitalization on improving investment opportunities.`,
          aboutRu: `Тренд времени – цифровизация, внедрение цифровых технологий, которые открывают новые
          возможности для экономического развития, реализации политики и управления
          государственными услугами и при этом обладают высоким потенциалом для улучшения
          управления природными ресурсами и способствуют переходу к циркулярной экономике
          (замкнутого цикла), восполняя информационные пробелы, повышая эффективность и делая
          возможными новые формы экономической деятельности, включая изменения в структуре
          производства и потребления. Этому необходимо уделять особое внимание, поскольку цифровые
          технологии могут быть энерго- и ресурсоемкими и влиять на экологию и материальные затраты.
          На сессии будут рассмотрены вопросы влияния цифровизации на улучшение инвестиционных
          возможностей.`,
          aboutX: `Türkmenistanyň howa şertleri dürli ekin we maldarçylyk önümlerini ösdürip ýetişdirmäge we
          öndürmage, şeýle hem taýýar önümleri gaýtadan işlemäge mümkinçilik berýär. Bu maslahatyň
          dowamynda azyk howpsuzlygy we eksport üçin önümçiligi artdyrmak meselelerini ara alyp
          maslahatlaşmak meýilleşdirilýär. Suwuň netijeli ulanylmagy, şeýle hem howa şertlerine çydamly
          we öndürijilikli suw üpjünçilik ulgamlaryny ornaşdyrylmagy ara alnyp maslahatlaşylar.`,
          time: "20.09.2024",
          orderNumber: 5,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          nameEn: "Session 5 (panel discussion)",
          nameRu: "Сессия 5 (панельная дискуссия)",
          nameX: "5-nji Panel Maslahaty",
          topicEn: "DEVELOPMENT OF SMART AGRICULTURE AND ITS PROCESSING INDUSTRIES WITH A FOCUS ON EFFICIENT WATER USAGE",
          topicRu: "РАЗВИТИЕ УМНОГО СЕЛЬСКОГО ХОЗЯЙСТВА И ОТРАСЛЕЙ ЕГО ПЕРЕРАБОТКИ, ЭФФЕКТИВНОЕ ИСПОЛЬЗОВАНИЕ ВОДЫ",
          topicX: "AKYLLY OBA HOJALYGY ÖSDÜRMEK WE ONUŇ GAÝTADAN IŞLEME PUDAKLARY, SUWY NETIJELI ULANMAK. ",
          aboutEn: `Turkmenistan's climatic conditions allow the cultivation of various crops and
          livestock and the processing of these products into finished goods. During this
          session, food security issues and increasing production for export
          are planned. The efficient use of water and the implementation of climateresilient and productive water supply systems will be important topics of discussion.`,
          aboutRu: `Климатические условия Туркменистана позволяют выращивать различные виды растениеводческой
          и животноводческой продукции, а также перерабатывать их в готовую продукцию. В рамках данной
          сессии планируется обсудить вопросы продовольственной безопасности и наращивания выпуска
          продукции на экспорт. Важной темой обсуждения станут вопросы эффективного использования
          воды, а также внедрения климатически устойчивых и продуктивных систем водоснабжения.`,
          aboutX: `Türkmenistanyň howa şertleri dürli ekin we maldarçylyk önümlerini ösdürip ýetişdirmäge we
          öndürmage, şeýle hem taýýar önümleri gaýtadan işlemäge mümkinçilik berýär. Bu maslahatyň
          dowamynda azyk howpsuzlygy we eksport üçin önümçiligi artdyrmak meselelerini ara alyp
          maslahatlaşmak meýilleşdirilýär. Suwuň netijeli ulanylmagy, şeýle hem howa şertlerine çydamly
          we öndürijilikli suw üpjünçilik ulgamlaryny ornaşdyrylmagy ara alnyp maslahatlaşylar.`,
          time: "20.09.2024",
          orderNumber: 6,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          nameEn: "Session 6 (panel discussion)",
          nameRu: "Сессия 6 (панельная дискуссия)",
          nameX: "6-njy Panel Maslahaty",
          topicEn: "DEVELOPMENT OF GREEN ECONOMY: A FACTOR FOR IMPROVING THE REGIONAL ECOLOGY",
          topicRu: "РАЗВИТИЕ ЗЕЛЕНОЙ ЭКОНОМИКИ - ФАКТОР УЛУЧШЕНИЯ ЭКОЛОГИИ РЕГИОНА ",
          topicX: "ÝAŞYL YKDYSADYÝETINIŇ ÖSÜŞI: SEBITLEÝIN DAŞKY GURŞAWY GOWULANDYRMAGYNYŇ FAKTORY",
          aboutEn: `The transition to sustainable energy and the implementation of low-carbon
          solutions, as well as the fight against climate change, biodiversity loss, and
          reducing environmental pressures, require a green transformation. This is primarily due to the
          complete restructuring of all value chains, taking into account the reduction of emissions
          into the atmosphere and the reduction of industry's impact on the environment.
          The session will discuss investing in the green economy and financing new
          technologies contributing to a clean environment.`,
          aboutRu: `Переход к устойчивой энергетике и внедрение низкоуглеродных решений, а также борьба с
          изменением климата, утратой биоразнообразия и снижения нагрузки на окружающую среду
          требуют «зеленую» трансформацию. Это связано прежде всего, с полной перестройкой всех
          цепочек создания добавленной стоимости, с учетом снижения выбросов в атмосферу,
          уменьшением влияния промышленности на окружающую среду.
          На сессии будут обсуждаться вопросы инвестирования в зеленую экономику, финансирования
          новых технологий, способствующих чистой экологии. `,
          aboutX: `Durnukly energetika geçiş we pes uglerodly çözgütleriň durmuşa geçirilmegi, şeýle hem
          howanyň üýtgemegine, biodürlüligiň ýitmezligine we daşky gurşawyna täsiriň azaltmagyna
          garşy göreşmek “ýaşyl” geçişi talap edýär. Bu, ilkinji nobatda, atmosfera bolan zyňyndylaryň
          azalmagyny, senagat pudagynyň gurşawa edýän täsirini azaltmagy göz öňünde tutup, ähli
          gymmatlyklar zynjyrynyň doly üýtgedilip gurulmagy bilen baglanyşyklydyr. Maslahatda ýaşyl
          ykdysadyýete maýa goýmak we arassa gurşawa goşant goşýan täze tehnologiýalary
          maliýeleşdirmek meseleleri ara alnyp maslahatlaşylar.`,
          time: "20.09.2024",
          orderNumber: 7,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        //$$$$$$$$$$$$$$$$$ OGT $$$$$$$$$$$$$$$$$
      ],
      {}
    );
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete("Sessions", null, {});
  },
};
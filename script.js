// Configuration
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbx46JoQbQl2n53j_Ka0D8Bd11C3pqxJHxUpdFkS5VfzotyLk3aNxbaH4yvYqIdz3TKQ9A/exec'; 

// ==========================================
// QUIZ 1: Ryff Scales (84 Questions)
// ==========================================

const questionsDataRyff = [
    { id: 1, text: "Большинство моих знакомых считает меня любящим и преданным человеком.", scale: "positive_relations", isReverse: false },
    { id: 2, text: "Иногда я меняю свое поведение или образ мышления, чтобы не выделяться.", scale: "autonomy", isReverse: true },
    { id: 3, text: "Как правило, я считаю себя в ответе за то, как я живу.", scale: "env_mastery", isReverse: false },
    { id: 4, text: "Меня не интересуют занятия, которые принесут результат в отдаленном будущем.", scale: "personal_growth", isReverse: true },
    { id: 5, text: "Мне приятно думать о том, что я совершил в прошлом и надеюсь совершить в будущем.", scale: "purpose_life", isReverse: false },
    { id: 6, text: "Когда я оглядываюсь назад, мне нравится, как сложилась моя жизнь.", scale: "self_acceptance", isReverse: false },
    { id: 7, text: "Поддержание близких отношений было связано для меня с трудностями и разочарованиями.", scale: "positive_relations", isReverse: true },
    { id: 8, text: "Я не боюсь высказывать свое мнение, даже если оно противоречит мнению большинства.", scale: "autonomy", isReverse: false },
    { id: 9, text: "Требования повседневной жизни часто угнетают меня.", scale: "env_mastery", isReverse: true },
    { id: 10, text: "В принципе, я считаю, что со временем узнаю о себе все больше и больше.", scale: "personal_growth", isReverse: false },
    { id: 11, text: "Я живу сегодняшним днем и не особо задумываюсь о будущем.", scale: "purpose_life", isReverse: true },
    { id: 12, text: "В целом я уверен в себе.", scale: "self_acceptance", isReverse: false },
    { id: 13, text: "Мне часто бывает одиноко из-за того, что у меня мало друзей, с кем я могу поделиться своими проблемами.", scale: "positive_relations", isReverse: true },
    { id: 14, text: "На мои решения обычно не влияет то, что делают другие.", scale: "autonomy", isReverse: false },
    { id: 15, text: "Я не очень вписываюсь в сообщество окружающих меня людей.", scale: "env_mastery", isReverse: true },
    { id: 16, text: "Я отношусь к тем людям, которым нравится пробовать все новое.", scale: "personal_growth", isReverse: false },
    { id: 17, text: "Я стараюсь сосредоточиться на настоящем, потому что будущее почти всегда приносит какие-то проблемы.", scale: "purpose_life", isReverse: true },
    { id: 18, text: "Мне кажется, что многие из моих знакомых преуспели в жизни больше, чем я.", scale: "self_acceptance", isReverse: true },
    { id: 19, text: "Я люблю задушевные беседы с родными или друзьями.", scale: "positive_relations", isReverse: false },
    { id: 20, text: "Меня беспокоит то, что думают обо мне другие.", scale: "autonomy", isReverse: true },
    { id: 21, text: "Я вполне справляюсь со своими  повседневными заботами.", scale: "env_mastery", isReverse: false },
    { id: 22, text: "Я не хочу пробовать новые виды деятельности – моя жизнь и так меня устраивает.", scale: "personal_growth", isReverse: true },
    { id: 23, text: "Моя жизнь имеет смысл", scale: "purpose_life", isReverse: false },
    { id: 24, text: "Если бы у меня была такая возможность, я бы многое в себе изменил.", scale: "self_acceptance", isReverse: true },
    { id: 25, text: "Мне кажется важным быть хорошим слушателем, когда близкие друзья делятся со мной своими проблемами.", scale: "positive_relations", isReverse: false },
    { id: 26, text: "Для меня важнее быть в согласии с самим собой, чем получать одобрение окружающих.", scale: "autonomy", isReverse: false },
    { id: 27, text: "Я часто чувствую, что мои обязанности угнетают меня.", scale: "env_mastery", isReverse: true },
    { id: 28, text: "Мне кажется, что новый опыт, способный изменить мои представления о себе и об окружающем мире, очень важен.", scale: "personal_growth", isReverse: false },
    { id: 29, text: "Мои повседневные дела часто кажутся мне банальными и незначительными.", scale: "purpose_life", isReverse: true },
    { id: 30, text: "В целом, я себе нравлюсь.", scale: "self_acceptance", isReverse: false },
    { id: 31, text: "У меня не так много знакомых, готовых выслушать меня, когда мне нужно выговориться.", scale: "positive_relations", isReverse: true },
    { id: 32, text: "На меня оказывают влияние сильные люди.", scale: "autonomy", isReverse: true },
    { id: 33, text: "Если бы я был несчастен в жизни, я предпринял бы эффективные меры, чтобы изменить ситуацию.", scale: "env_mastery", isReverse: false },
    { id: 34, text: "Если задуматься, то с годами я не стал намного лучше.", scale: "personal_growth", isReverse: true },
    { id: 35, text: "Я не очень хорошо осознаю, чего хочу достичь в жизни.", scale: "purpose_life", isReverse: true },
    { id: 36, text: "Я совершал ошибки, но: «всё, что не делается, всё к лучшему».", scale: "self_acceptance", isReverse: false },
    { id: 37, text: "Я считаю, что многое получаю от друзей.", scale: "positive_relations", isReverse: false },
    { id: 38, text: "Людям редко удается уговорить меня сделать то, чего я сам не хочу.", scale: "autonomy", isReverse: false },
    { id: 39, text: "Я неплохо справляюсь со своими финансовыми делами.", scale: "env_mastery", isReverse: false },
    { id: 40, text: "На мой взгляд, человек способен расти и развиваться в любом возрасте.", scale: "personal_growth", isReverse: false },
    { id: 41, text: "Когда-то я ставил перед собой цели, но теперь это кажется мне пустой тратой времени.", scale: "purpose_life", isReverse: true },
    { id: 42, text: "Во многом я разочарован своими достижениями в жизни.", scale: "self_acceptance", isReverse: true },
    { id: 43, text: "Мне кажется, что у большинства людей больше друзей, чем у меня.", scale: "positive_relations", isReverse: true },
    { id: 44, text: "Для меня важнее приспособиться к окружающим людям, чем в одиночку отстаивать свои принципы.", scale: "autonomy", isReverse: true },
    { id: 45, text: "Я расстраиваюсь, когда не успеваю сделать все, что намечено на день.", scale: "env_mastery", isReverse: true },
    { id: 46, text: "Со временем я стал лучше разбираться в жизни, и это сделало меня более сильным и компетентным.", scale: "personal_growth", isReverse: false },
    { id: 47, text: "Мне доставляет удовольствие составлять планы на будущее и воплощать их в жизнь.", scale: "purpose_life", isReverse: false },
    { id: 48, text: "Как правило, я горжусь тем, какой я, и какой образ жизни я веду.", scale: "self_acceptance", isReverse: false },
    { id: 49, text: "Окружающие считают меня отзывчивым человеком, у которого всегда найдется время для других.", scale: "positive_relations", isReverse: false },
    { id: 50, text: "Я уверен в своих суждениях, даже если они идут вразрез с общепринятым мнением.", scale: "autonomy", isReverse: false },
    { id: 51, text: "Я умею рассчитывать свое время так, чтобы все делать в срок.", scale: "env_mastery", isReverse: false },
    { id: 52, text: "У меня есть ощущение, что с годами я стал лучше.", scale: "personal_growth", isReverse: false },
    { id: 53, text: "Я активно стараюсь осуществлять планы, которые составляю для себя.", scale: "purpose_life", isReverse: false },
    { id: 54, text: "Я завидую образу жизни многих людей.", scale: "self_acceptance", isReverse: true },
    { id: 55, text: "У меня было мало теплых доверительных отношений с другими людьми.", scale: "positive_relations", isReverse: true },
    { id: 56, text: "Мне трудно высказывать свое мнение по спорным вопросам.", scale: "autonomy", isReverse: true },
    { id: 57, text: "Я занятой человек, но я получаю удовольствие от того, что справляюсь с делами.", scale: "env_mastery", isReverse: false },
    { id: 58, text: "Я не люблю оказываться в новых ситуациях, когда нужно менять привычный для меня способ поведения.", scale: "personal_growth", isReverse: true },
    { id: 59, text: "Я не отношусь к людям, которые скитаются по жизни безо всякой цели.", scale: "purpose_life", isReverse: false },
    { id: 60, text: "Возможно, я отношусь к себе хуже, чем большинство", scale: "self_acceptance", isReverse: true },
    { id: 61, text: "Когда дело доходит до дружбы, я часто чувствую себя сторонним наблюдателем.", scale: "positive_relations", isReverse: true },
    { id: 62, text: "Я часто меняю свою точку зрения, если друзья или родные не согласны с ней.", scale: "autonomy", isReverse: true },
    { id: 63, text: "Я не люблю строить планы на день, потому что никогда не успеваю сделать все запланированное.", scale: "env_mastery", isReverse: true },
    { id: 64, text: "Для меня жизнь – это непрерывный процесс познания и развития.", scale: "personal_growth", isReverse: false },
    { id: 65, text: "Мне иногда кажется, что я уже совершил в жизни все, что было можно.", scale: "purpose_life", isReverse: true },
    { id: 66, text: "Я часто просыпаюсь с мыслью о том, что жил неправильно.", scale: "self_acceptance", isReverse: true },
    { id: 67, text: "Я знаю, что могу доверять моим друзьям, а они знают, что могут доверять мне.", scale: "positive_relations", isReverse: false },
    { id: 68, text: "Я не из тех, кто поддается давлению общества в том, как себя вести и как мыслить.", scale: "autonomy", isReverse: false },
    { id: 69, text: "Мне удалось найти себе подходящее занятие и нужные мне отношения.", scale: "env_mastery", isReverse: false },
    { id: 70, text: "Мне нравится наблюдать, как с годами мои взгляды изменились и стали более зрелыми.", scale: "personal_growth", isReverse: false },
    { id: 71, text: "Цели, которые я ставил перед собой, чаще приносили мне радость, нежели разочарование.", scale: "purpose_life", isReverse: false },
    { id: 72, text: "В моем прошлом были взлеты и падения, но я не хотел бы ничего менять.", scale: "self_acceptance", isReverse: false },
    { id: 73, text: "Мне трудно полностью раскрыться в общении с людьми.", scale: "positive_relations", isReverse: true },
    { id: 74, text: "Меня беспокоит, как окружающие оценивают то, что я выбираю в жизни.", scale: "autonomy", isReverse: true },
    { id: 75, text: "Мне трудно обустроить свою жизнь так, как хотелось бы.", scale: "env_mastery", isReverse: true },
    { id: 76, text: "Я уже давно не пытаюсь изменить или улучшить свою жизнь.", scale: "personal_growth", isReverse: true },
    { id: 77, text: "Мне приятно думать о том, чего я достиг в жизни.", scale: "purpose_life", isReverse: false },
    { id: 78, text: "Когда я сравниваю себя со своими друзьями и знакомыми то понимаю, что я во многом лучше их.", scale: "self_acceptance", isReverse: false },
    { id: 79, text: "Мы с моими друзьями относимся с  сочувствием к проблемам друг друга.", scale: "positive_relations", isReverse: false },
    { id: 80, text: "Я сужу о себе исходя из того, что я считаю важным, а не из того, что считают важным другие.", scale: "autonomy", isReverse: false },
    { id: 81, text: "Мне удалось создать себе такое жилище и такой образ жизни, которые мне очень нравятся.", scale: "env_mastery", isReverse: false },
    { id: 82, text: "Старого пса не научить новым трюкам.", scale: "personal_growth", isReverse: true },
    { id: 83, text: "Я не уверен, что мне стоит чего-то ждать от жизни.", scale: "purpose_life", isReverse: true },
    { id: 84, text: "Каждый имеет недостатки, но у меня их больше чем у других.", scale: "self_acceptance", isReverse: true }
];

const optionsRyff = [
    { text: "Абсолютно не согласен", value: 1 },
    { text: "Не согласен", value: 2 },
    { text: "Скорее не согласен", value: 3 },
    { text: "Скорее согласен", value: 4 },
    { text: "Согласен", value: 5 },
    { text: "Абсолютно согласен", value: 6 }
];

questionsDataRyff.forEach(q => q.options = optionsRyff);

// ==========================================
// QUIZ 2: MHC-SF (14 Questions)
// ==========================================

const questionsDataMHC = [
    { id: 1, text: "Счастье", scale: "emotional" },
    { id: 2, text: "Интерес к жизни", scale: "emotional" },
    { id: 3, text: "Удовлетворение жизнью", scale: "emotional" },
    { id: 4, text: "Что вы можете сделать что-то важное для общества", scale: "social" },
    { id: 5, text: "Что вы являетесь частью общности (группы, коллектива, района и т. д.)", scale: "social" },
    { id: 6, text: "Что жить в нашем обществе хорошо (или становится лучше) для всех людей", scale: "social" },
    { id: 7, text: "Что люди по сути своей хорошие", scale: "social" },
    { id: 8, text: "Что наше общество живет по разумным для вас принципам", scale: "social" },
    { id: 9, text: "Что вы, по большей части, довольны самим собой", scale: "psychological" },
    { id: 10, text: "Что вы успешно справляетесь со своими повседневными обязанностями", scale: "psychological" },
    { id: 11, text: "Что ваши отношения с другими людьми полны тепла и доверия", scale: "psychological" },
    { id: 12, text: "Что вы пережили что-то, благодаря чему вы выросли над собой и стали лучше как человек", scale: "psychological" },
    { id: 13, text: "Что вы уверены в своем мнении и готовы выразить свои взгляды", scale: "psychological" },
    { id: 14, text: "Что ваша жизнь имеет определенное направление или смысл", scale: "psychological" }
];

const optionsMHC = [
    { text: "Никогда", value: 0 },
    { text: "Один или два раза", value: 1 },
    { text: "Примерно раз в неделю", value: 2 },
    { text: "Примерно два или три раза в неделю", value: 3 },
    { text: "Почти каждый день", value: 4 },
    { text: "Каждый день", value: 5 }
];

questionsDataMHC.forEach(q => q.options = optionsMHC);


// ==========================================
// QUIZ 3: BFI-2-S (30 Questions)
// ==========================================

const questionsDataBFI = [
    { id: 1, text: "Склонный быть молчаливым", scale: "extraversion", facet: "E1", isReverse: true },
    { id: 2, text: "Сопереживающий и добросердечный", scale: "agreeableness", facet: "A1", isReverse: false },
    { id: 3, text: "Склонный быть неорганизованным", scale: "conscientiousness", facet: "C1", isReverse: true },
    { id: 4, text: "Часто волнующийся, обо всем переживающий", scale: "neuroticism", facet: "N1", isReverse: false },
    { id: 5, text: "Увлеченный живописью, музыкой или литературой", scale: "openness", facet: "O2", isReverse: false },
    { id: 6, text: "Доминирующий, ведущий себя по-лидерски", scale: "extraversion", facet: "E2", isReverse: false },
    { id: 7, text: "Порой бывающий грубым с окружающими", scale: "agreeableness", facet: "A2", isReverse: true },
    { id: 8, text: "С трудом приступающий к работе", scale: "conscientiousness", facet: "C2", isReverse: true },
    { id: 9, text: "Склонный к печали, депрессии", scale: "neuroticism", facet: "N2", isReverse: false },
    { id: 10, text: "Мало интересующийся абстрактными идеями", scale: "openness", facet: "O1", isReverse: true },
    { id: 11, text: "Полный энергии", scale: "extraversion", facet: "E3", isReverse: false },
    { id: 12, text: "Склонный видеть в других людях только хорошее", scale: "agreeableness", facet: "A3", isReverse: false },
    { id: 13, text: "Надежный, на меня всегда можно рассчитывать", scale: "conscientiousness", facet: "C3", isReverse: false },
    { id: 14, text: "Эмоционально стабильный, которого нелегко вывести из себя", scale: "neuroticism", facet: "N3", isReverse: true },
    { id: 15, text: "Генерирующий новые идеи, оригинально мыслящий", scale: "openness", facet: "O3", isReverse: false },
    { id: 16, text: "Общительный, открытый", scale: "extraversion", facet: "E1", isReverse: false },
    { id: 17, text: "Может быть холодным и равнодушным", scale: "agreeableness", facet: "A1", isReverse: true },
    { id: 18, text: "Прилежный и аккуратный", scale: "conscientiousness", facet: "C1", isReverse: false },
    { id: 19, text: "Расслабленный, хорошо справляющийся со стрессом", scale: "neuroticism", facet: "N1", isReverse: true },
    { id: 20, text: "Мало интересующийся искусством", scale: "openness", facet: "O2", isReverse: true },
    { id: 21, text: "Предпочитающий, чтобы решения принимали другие", scale: "extraversion", facet: "E2", isReverse: true },
    { id: 22, text: "Относящийся к другим людям с уважением", scale: "agreeableness", facet: "A2", isReverse: false },
    { id: 23, text: "Настойчивый, доводящий дело до конца", scale: "conscientiousness", facet: "C2", isReverse: false },
    { id: 24, text: "Гармоничный и довольный жизнью", scale: "neuroticism", facet: "N3", isReverse: true },
    { id: 25, text: "Сложный, глубоко мыслящий", scale: "openness", facet: "O1", isReverse: false },
    { id: 26, text: "Пассивный, вялый", scale: "extraversion", facet: "E3", isReverse: true },
    { id: 27, text: "Склонный искать ошибки в поступках других людей", scale: "agreeableness", facet: "A3", isReverse: true },
    { id: 28, text: "Бывает легкомысленным", scale: "conscientiousness", facet: "C3", isReverse: true },
    { id: 29, text: "Эмоциональный, неуравновешенный", scale: "neuroticism", facet: "N2", isReverse: false },
    { id: 30, text: "Мыслящий шаблонно, стереотипно", scale: "openness", facet: "O3", isReverse: true }
];

const optionsBFI = [
    { text: "Совершенно не согласен", value: 1 },
    { text: "Немного не согласен", value: 2 },
    { text: "Нейтрально; нет мнения", value: 3 },
    { text: "Немного согласен", value: 4 },
    { text: "Совершенно согласен", value: 5 }
];

questionsDataBFI.forEach(q => q.options = optionsBFI);

// ==========================================
// QUIZ 4: Digital Wellbeing (20 Questions)
// ==========================================

const questionsDataDigital = [
    { id: 1, text: "Мне сложно представить свой обычный день без моего ЦУ.", scale: "management", isReverse: false },
    { id: 2, text: "Я использую мое ЦУ практически во всех своих делах.", scale: "management", isReverse: false },
    { id: 3, text: "Я понимаю, что рассчитываю на мои ЦУ и завишу от них.", scale: "management", isReverse: false },
    { id: 4, text: "Я управляю моим ЦУ, и оно не мешает мне жить полной жизнью.", scale: "management", isReverse: true },
    { id: 5, text: "Мой образ в социальных сетях так же важен, как и в реальной жизни.", scale: "sociality", isReverse: false },
    { id: 6, text: "Я ощущаю себя частью большого цифрового пространства.", scale: "sociality", isReverse: false },
    { id: 7, text: "Мне важно, чтобы моя страница в социальных сетях отражала мои особенности, интересы и достижения.", scale: "sociality", isReverse: false },
    { id: 8, text: "Я знаю, что не всю информацию в Интернете нужно принимать на веру, и она зачастую требует проверки.", scale: "experience", isReverse: false },
    { id: 9, text: "Я понимаю, что если человек будет интенсивно расширять свои цифровые возможности, то может стать нежизнеспособным без технологий.", scale: "experience", isReverse: false },
    { id: 10, text: "Я расстраиваюсь, если получаю мало лайков и комментариев на свою активность в социальных сетях.", scale: "sociality", isReverse: false },
    { id: 11, text: "Я использую мое ЦУ, чтобы отвлечься от неприятных мыслей и проблем.", scale: "management", isReverse: false },
    { id: 12, text: "Я контролирую свои личные границы и приватность в Интернете.", scale: "experience", isReverse: false },
    { id: 13, text: "Я осознаю, что развитие технологий кибератак – серьезная угроза для человечества в цифровом мире.", scale: "experience", isReverse: false },
    { id: 14, text: "Если я забываю мое ЦУ дома, то ощущаю дискомфорт и тревогу на протяжении дня.", scale: "management", isReverse: false },
    { id: 15, text: "Я формирую и контролирую мою репутацию посредством ЦУ.", scale: "sociality", isReverse: false },
    { id: 16, text: "Я внимательно отношусь к тому, что выкладываю о себе в Интернете.", scale: "experience", isReverse: false },
    { id: 17, text: "Я боюсь остаться без доступа к Интернету на моем ЦУ.", scale: "management", isReverse: false },
    { id: 18, text: "Я понимаю, что, пользуясь приложениями и ресурсами, я расплачиваюсь своими данными.", scale: "experience", isReverse: false },
    { id: 19, text: "Когда мое ЦУ у меня в руке или рядом со мной, я чувствую себя более уверенным.", scale: "management", isReverse: false },
    { id: 20, text: "Я понимаю, что алгоритмы социальных сетей и онлайн-ресурсов контролируют получаемую мной информацию.", scale: "experience", isReverse: false }
];

const optionsDigital = [
    { text: "Совершенно не согласен", value: 1 },
    { text: "Не согласен", value: 2 },
    { text: "Нечто среднее", value: 3 },
    { text: "Согласен", value: 4 },
    { text: "Полностью согласен", value: 5 }
];

questionsDataDigital.forEach(q => q.options = optionsDigital);

// ==========================================
// QUIZ 5: Mobile Phone Dependence (32 Questions)
// ==========================================

const questionsDataPhone = [
    { id: 1, text: "Я пользуюсь мобильным телефоном:", options: ["Никогда", "Редко", "Иногда", "Часто"], isFreq: true },
    { id: 2, text: "Я не представляю своей жизни без мобильного телефона.", scales: ["B"] },
    { id: 3, text: "Я нервничаю, когда долго не могу кому-то дозвониться.", scales: ["A"] },
    { id: 4, text: "Мобильный телефон – часть моего имиджа.", scales: ["I"] },
    { id: 5, text: "По-моему, с появлением мобильного телефона стационарные телефоны стали не нужны.", scales: ["C"] },
    { id: 6, text: "Мобильный телефон отнимает у меня больше времени, чем мне бы хотелось.", scales: ["B"] },
    { id: 7, text: "Мне значительно легче управлять обменом СМС-сообщениями, чем реальным разговором: например, можно не отвечать сразу, сначала подумать.", scales: ["C"] },
    { id: 8, text: "Мне не нравится всё время быть «в доступе» для других людей.", scales: ["D"] },
    { id: 9, text: "Для меня мобильный телефон удобен тем, что позволяет всегда «быть на связи».", scales: ["H", "G"] },
    { id: 10, text: "Мне неприятно, что я вынужден разговаривать по мобильному телефону даже если мне не хочется.", scales: ["D"] },
    { id: 11, text: "Мне часто проще написать СМС-сообщение, чем поговорить с человеком лично.", scales: ["C"] },
    { id: 12, text: "Я предпочитаю купить дорогой, но стильный мобильный телефон.", scales: ["I"] },
    { id: 13, text: "В мобильном телефоне должен быть удобный интерфейс.", scales: ["H"] },
    { id: 14, text: "Общаться по мобильному телефону мне проще и удобнее, чем лично.", scales: ["C"] },
    { id: 15, text: "Если человек, которому я звоню на мобильный, не снимает трубку, я начинаю беспокоиться или раздражаться.", scales: ["A"] },
    { id: 16, text: "Мне нравится, что при разговоре по мобильному телефону легче не выдать свои чувства.", scales: ["C"] },
    { id: 17, text: "Я ловлю себя на том, что ищу что-то в мобильном телефоне или что-то делаю на нем, даже не испытывая особого интереса.", scales: ["B"] },
    { id: 18, text: "Благодаря мобильному мне стало удобно и просто общаться с другими людьми.", scales: ["H"] },
    { id: 19, text: "Если я забыл телефон дома, мне некомфортно, я немного нервничаю.", scales: ["B"] },
    { id: 20, text: "Мне нравится, что с мобильным телефоном можно не планировать день заранее, а поменять всё в последний момент.", scales: ["F"] },
    { id: 21, text: "Самое важное в мобильном телефоне то, что я в любой момент могу дозвониться другим людям, а они – мне.", scales: ["A", "H", "G"] },
    { id: 22, text: "Когда мои близкие недоступны по мобильному, я думаю, не случилось ли с ними чего-нибудь.", scales: ["A"] },
    { id: 23, text: "Мобильный телефон незаменим для меня, когда предстоит долгое ожидание или просто нечего делать.", scales: ["B", "H"] },
    { id: 24, text: "Мне важно, что мобильный телефон позволяет мне легко отвлечься от неприятного разговора или события.", scales: ["B"] },
    { id: 25, text: "Когда я выбираю мобильный телефон, я стараюсь, чтобы он был простым в использовании и служил долго.", scales: ["E"] },
    { id: 26, text: "Я легко мог бы прожить без мобильного телефона.", scales: ["B"], isReverse: true },
    { id: 27, text: "Я стараюсь, чтобы мой мобильный был одной из современных моделей.", scales: ["I"] },
    { id: 28, text: "Мне важно, чтобы мобильный был удобным и надежным.", scales: ["E", "H"] },
    { id: 29, text: "С мобильным телефоном не нужны письма и телеграммы.", scales: ["C", "G"] },
    { id: 30, text: "Мобильный телефон позволяет мне контролировать сразу несколько дел.", scales: ["F", "G"] },
    { id: 31, text: "Мне не нравится, что принято перезванивать людям, которые звонили мне на мобильный.", scales: ["D"] },
    { id: 32, text: "Мне кажется, что я слишком часто пользуюсь мобильным телефоном.", scales: ["B"] }
];

const optionsPhone = [
    { text: "Не согласен", value: 1 },
    { text: "Скорее не согласен", value: 2 },
    { text: "Скорее согласен", value: 3 },
    { text: "Полностью согласен", value: 4 }
];

questionsDataPhone.forEach(q => {
    if (!q.isFreq) q.options = optionsPhone;
});

// ==========================================
// LOGIC
// ==========================================

const normsRyff = {
    male: {
        young: { positive_relations: { mean: 63, sd: 7.12 }, autonomy: { mean: 56, sd: 6.86 }, env_mastery: { mean: 57, sd: 6.27 }, personal_growth: { mean: 65, sd: 4.94 }, purpose_life: { mean: 63, sd: 5.16 }, self_acceptance: { mean: 59, sd: 6.99 }, total: { mean: 363, sd: 24.2 } },
        mature: { positive_relations: { mean: 54, sd: 6.52 }, autonomy: { mean: 57, sd: 7.73 }, env_mastery: { mean: 56, sd: 8.27 }, personal_growth: { mean: 58, sd: 7.80 }, purpose_life: { mean: 58, sd: 8.51 }, self_acceptance: { mean: 52, sd: 5.31 }, total: { mean: 336, sd: 33.94 } }
    },
    female: {
        young: { positive_relations: { mean: 65, sd: 8.28 }, autonomy: { mean: 58, sd: 7.31 }, env_mastery: { mean: 58, sd: 7.35 }, personal_growth: { mean: 65, sd: 6.04 }, purpose_life: { mean: 64, sd: 8.19 }, self_acceptance: { mean: 61, sd: 9.08 }, total: { mean: 370, sd: 34.68 } },
        mature: { positive_relations: { mean: 58, sd: 7.59 }, autonomy: { mean: 57, sd: 5.61 }, env_mastery: { mean: 59, sd: 8.32 }, personal_growth: { mean: 63, sd: 7.90 }, purpose_life: { mean: 59, sd: 6.99 }, self_acceptance: { mean: 57, sd: 6.14 }, total: { mean: 351, sd: 23.93 } }
    }
};

const scaleDescriptionsRyff = {
    positive_relations: { name: "Положительные отношения с другими", high: "Удовлетворительные, доверительные отношения с окружающими; забота о благополучии других; способность к эмпатии.", low: "Ограниченное количество доверительных отношений; сложно быть открытым, теплым; изоляция." },
    autonomy: { name: "Автономия", high: "Самостоятельность и независимость; способность противостоять социальному давлению.", low: "Зависимость от мнения окружающих; конформизм." },
    env_mastery: { name: "Управление окружением", high: "Компетентность в управлении средой; контроль над внешней деятельностью.", low: "Сложности в организации повседневной жизни; чувство бессилия." },
    personal_growth: { name: "Личностный рост", high: "Чувство непрерывного развития; открытость новому опыту.", low: "Чувство застоя; отсутствие самосовершенствования." },
    purpose_life: { name: "Цель в жизни", high: "Наличие целей и чувства направленности; ощущение осмысленности.", low: "Отсутствие смысла жизни; мало целей." },
    self_acceptance: { name: "Самопринятие", high: "Позитивное отношение к себе; принятие своих сторон.", low: "Недовольство собой; разочарование прошлым." },
    total: { name: "Общий индекс благополучия", high: "Высокий уровень", medium: "Средний уровень", low: "Низкий уровень" }
};

const scaleDescriptionsMHC = {
    emotional: { name: "Эмоциональное благополучие", max: 15 },
    social: { name: "Социальное благополучие", max: 25 },
    psychological: { name: "Психологическое благополучие", max: 30 },
    total: { name: "Общий показатель (Спектр)", max: 70 }
};

const scaleDescriptionsBFI = {
    extraversion: { name: "Экстраверсия", desc: "Общительность, энергичность, настойчивость." },
    agreeableness: { name: "Доброжелательность", desc: "Сочувствие, уважительность, доверие." },
    conscientiousness: { name: "Добросовестность", desc: "Организованность, продуктивность, ответственность." },
    neuroticism: { name: "Негативная эмоциональность", desc: "Тревожность, депрессивность, эмоциональная изменчивость." },
    openness: { name: "Открытость опыту", desc: "Любознательность, эстетичность, творческое воображение." }
};

const facetDescriptionsBFI = {
    E1: { name: "Общительность", scale: "extraversion" },
    E2: { name: "Настойчивость", scale: "extraversion" },
    E3: { name: "Энергичность", scale: "extraversion" },
    A1: { name: "Сочувствие", scale: "agreeableness" },
    A2: { name: "Уважительность", scale: "agreeableness" },
    A3: { name: "Доверие", scale: "agreeableness" },
    C1: { name: "Организованность", scale: "conscientiousness" },
    C2: { name: "Продуктивность", scale: "conscientiousness" },
    C3: { name: "Ответственность", scale: "conscientiousness" },
    N1: { name: "Тревожность", scale: "neuroticism" },
    N2: { name: "Депрессивность", scale: "neuroticism" },
    N3: { name: "Эмоц. изменчивость", scale: "neuroticism" },
    O1: { name: "Любознательность", scale: "openness" },
    O2: { name: "Эстетичность", scale: "openness" },
    O3: { name: "Творческое воображение", scale: "openness" }
};

const scaleDescriptionsDigital = {
    management: { name: "Управление цифровыми устройствами", desc: "Способность контролировать использование устройств." },
    experience: { name: "Переживание цифровой повседневности", desc: "Осознанность и безопасность в цифровой среде." },
    sociality: { name: "Цифровая социальность", desc: "Важность цифрового образа и социального взаимодействия онлайн." }
};

const scaleDescriptionsPhone = {
    A: { name: "Невозможность отказа", desc: "Неспособность игнорировать звонки, тревога при недоступности." },
    B: { name: "Субъективная зависимость", desc: "Ощущение зависимости, дискомфорт без телефона." },
    C: { name: "Расширение границ в общении", desc: "Предпочтение опосредованного общения." },
    D: { name: "Рефлексия нарушения границ", desc: "Осознание навязчивости общения." },
    E: { name: "Предпочтение - простота", desc: "Выбор надежности и простоты." },
    F: { name: "Предпочтение - возможности", desc: "Использование для гибкости и контроля." },
    G: { name: "Функциональность", desc: "Важность функций." },
    H: { name: "Удобство", desc: "Комфорт использования." },
    I: { name: "Создание имиджа", desc: "Телефон как атрибут статуса." }
};

let currentQuiz = 1;
let currentQuestionIndex = 0;
let userAnswers = [];
let demographics = { gender: 'female', age: 'young', ageExact: '' };
let isSavingResult = false;

const introSection = document.getElementById('intro');
const quizSection = document.getElementById('quiz');
const resultSection = document.getElementById('result');
const startBtn = document.getElementById('start-btn');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progressBar = document.getElementById('progress');
const resultContent = document.getElementById('result-content');
const genderInput = document.getElementById('gender');
const ageExactInput = document.getElementById('age-exact');

startBtn.addEventListener('click', startQuizRyff);

function startQuizRyff() {
    const genderVal = genderInput.value;
    const exactAgeVal = parseInt(ageExactInput?.value, 10);

    if (!genderVal) {
        alert('Пожалуйста, выберите пол.');
        return;
    }
    if (!Number.isFinite(exactAgeVal) || exactAgeVal < 12 || exactAgeVal > 100) {
        alert('Пожалуйста, введите возраст от 12 до 100 лет.');
        return;
    }

    demographics.gender = genderVal;
    demographics.ageExact = exactAgeVal;
    demographics.age = getAgeGroup(exactAgeVal); // bucket для норм

    isSavingResult = false; // сбрасываем защиту перед стартом
    currentQuiz = 1;
    startQuiz(questionsDataRyff);
}

function getAgeGroup(ageExact) {
    if (ageExact >= 20 && ageExact < 35) return 'young';
    if (ageExact >= 35 && ageExact <= 55) return 'mature';
    // Фолбэк: ближе к диапазону
    return ageExact < 20 ? 'young' : 'mature';
}

function startQuizMHC() {
    currentQuiz = 2;
    resultSection.classList.add('hidden');
    resultSection.classList.remove('active');
    startQuiz(questionsDataMHC);
}

function startQuizBFI() {
    currentQuiz = 3;
    resultSection.classList.add('hidden');
    resultSection.classList.remove('active');
    startQuiz(questionsDataBFI);
}

function startQuizDigital() {
    currentQuiz = 4;
    resultSection.classList.add('hidden');
    resultSection.classList.remove('active');
    startQuiz(questionsDataDigital);
}

function startQuizPhone() {
    currentQuiz = 5;
    resultSection.classList.add('hidden');
    resultSection.classList.remove('active');
    startQuiz(questionsDataPhone);
}

function startQuiz(questionsData) {
    introSection.classList.add('hidden');
    introSection.classList.remove('active');
    quizSection.classList.remove('hidden');
    quizSection.classList.add('active');
    currentQuestionIndex = 0;
    userAnswers = [];
    isSavingResult = false;
    showQuestion(currentQuestionIndex, questionsData);
}

function showQuestion(index, questionsData) {
    const question = questionsData[index];
    const progressPercent = ((index) / questionsData.length) * 100;
    progressBar.style.width = `${progressPercent}%`;
    
    let prefix = "";
    if (currentQuiz === 2) prefix = "За прошедший месяц, насколько часто вы чувствовали...<br>";
    if (currentQuiz === 3) prefix = "Я – человек, который...<br>";
    
    questionText.innerHTML = `${prefix}${index + 1}. ${question.text}`;
    optionsContainer.innerHTML = '';
    
    let options = question.options; 
    if (question.isFreq) { // Handle explicit options like Q1 in Phone quiz
        options = question.options.map((text, i) => ({ text: text, value: i + 1 }));
    }

    options.forEach(option => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = option.text;
        btn.onclick = () => handleAnswer(question, option.value, questionsData);
        optionsContainer.appendChild(btn);
    });
}

function handleAnswer(question, rawValue, questionsData) {
    let scoreValue = rawValue;
    if (currentQuiz === 1 && question.isReverse) scoreValue = 7 - rawValue; 
    if (currentQuiz === 3 && question.isReverse) scoreValue = 6 - rawValue;
    if (currentQuiz === 4 && question.isReverse) scoreValue = 6 - rawValue; // Digital Wellbeing: 1-5 scale
    if (currentQuiz === 5 && question.isReverse) scoreValue = 5 - rawValue; // 1-4 scale, reverse 1->4, 4->1

    userAnswers.push({
        questionId: question.id,
        scale: question.scale || (question.scales ? question.scales.join(',') : ''), // For multi-scale support
        scales: question.scales, // Preserve array
        facet: question.facet, // For BFI facets
        rawValue: rawValue,
        scoreValue: scoreValue,
        text: question.text
    });
    
    if (currentQuestionIndex < questionsData.length - 1) {
        currentQuestionIndex++;
        showQuestion(currentQuestionIndex, questionsData);
    } else {
        finishQuiz();
    }
}

function finishQuiz() {
    if (isSavingResult) return; // защита от двойного сохранения
    isSavingResult = true;
    progressBar.style.width = '100%';
    if (currentQuiz === 1) finishQuizRyff();
    else if (currentQuiz === 2) finishQuizMHC();
    else if (currentQuiz === 3) finishQuizBFI();
    else if (currentQuiz === 4) finishQuizDigital();
    else finishQuizPhone();
}

function finishQuizRyff() {
    const scores = calculateScoresRyff();
    const interpretations = generateInterpretationsRyff(scores);
    displayResultsRyff(scores, interpretations);
    saveToGoogle('ryff', { scores, interpretations, demographics, answers: userAnswers });
}

function finishQuizMHC() {
    const scores = calculateScoresMHC();
    const interpretations = generateInterpretationsMHC(scores);
    displayResultsMHC(scores, interpretations);
    saveToGoogle('mhc', { scores, interpretations, demographics, answers: userAnswers });
}

function finishQuizBFI() {
    const scores = calculateScoresBFI();
    const interpretations = generateInterpretationsBFI(scores);
    displayResultsBFI(scores, interpretations);
    saveToGoogle('bfi', { scores, interpretations, demographics, answers: userAnswers });
}

function finishQuizDigital() {
    const scores = calculateScoresDigital();
    const interpretations = generateInterpretationsDigital(scores);
    displayResultsDigital(scores, interpretations);
    saveToGoogle('digital', { scores, interpretations, demographics, answers: userAnswers });
}

function finishQuizPhone() {
    const scores = calculateScoresPhone();
    const interpretations = generateInterpretationsPhone(scores);
    displayResultsPhone(scores, interpretations);
    saveToGoogle('phone', { scores, interpretations, demographics, answers: userAnswers });
}

// Logic Functions
function calculateScoresRyff() {
    const scores = { positive_relations: 0, autonomy: 0, env_mastery: 0, personal_growth: 0, purpose_life: 0, self_acceptance: 0, total: 0 };
    userAnswers.forEach(ans => {
        if (scores[ans.scale] !== undefined) scores[ans.scale] += ans.scoreValue;
        scores.total += ans.scoreValue;
    });
    return scores;
}

function generateInterpretationsRyff(scores) {
    const normGroup = normsRyff[demographics.gender][demographics.age];
    const interpretations = {};
    for (const [key, score] of Object.entries(scores)) {
        if (key === 'total') continue;
        const scaleNorm = normGroup[key];
        if (score > scaleNorm.mean + scaleNorm.sd) interpretations[key] = scaleDescriptionsRyff[key].high;
        else if (score < scaleNorm.mean - scaleNorm.sd) interpretations[key] = scaleDescriptionsRyff[key].low;
        else interpretations[key] = "Средний уровень.";
    }
    // Используем нормы для общего индекса с учетом демографии
    const totalNorm = normGroup.total;
    if (scores.total > totalNorm.mean + totalNorm.sd) interpretations.total = "Высокий уровень";
    else if (scores.total < totalNorm.mean - totalNorm.sd) interpretations.total = "Низкий уровень";
    else interpretations.total = "Средний уровень";
    return interpretations;
}

function displayResultsRyff(scores, interpretations) {
    quizSection.classList.add('hidden');
    resultSection.classList.remove('hidden');
    resultSection.classList.add('active');
    
    const normGroup = normsRyff[demographics.gender][demographics.age];
    const genderLabel = demographics.gender === 'male' ? 'мужчины' : 'женщины';
    const ageLabel = demographics.age === 'young' ? '20-35 лет' : '35-55 лет';
    
    let html = `<h3>Результаты Шкалы Психологического Благополучия Рифф</h3>`;
    html += `<p style="text-align: center; color: #666;">Нормы: ${genderLabel}, ${ageLabel}</p>`;
    
    // Основной результат - общий индекс
    html += `<div class="scale-result total" style="border: 2px solid #4CAF50; padding: 20px; margin: 20px 0;">
        <div class="scale-title">Психологическое благополучие</div>
        <div class="scale-score" style="font-size: 1.5em; font-weight: bold;">${scores.total} из 504</div>
        <div class="scale-interpretation">[${interpretations.total}]</div>
    </div>`;
    
    // Подшкалы
    for (const [key, score] of Object.entries(scores)) {
        if (key === 'total') continue;
        const norm = normGroup[key];
        html += `<div class="scale-result">
            <div class="scale-title">${scaleDescriptionsRyff[key].name}</div>
            <div class="scale-score">Балл: ${score} (диапазон: 14-84)</div>
            <div class="scale-interpretation">${interpretations[key]}</div>
            <div style="font-size: 0.85em; color: #666; margin-top: 5px;">
                Среднее: ${Math.round(norm.mean - norm.sd)}–${Math.round(norm.mean + norm.sd)} (M=${norm.mean}, SD=${norm.sd.toFixed(2)})
            </div>
        </div>`;
    }
    
    // Таблица с расчетами
    html += `<div style="margin-top: 30px;">
        <h4>Расчеты</h4>
        <table style="width: 100%; border-collapse: collapse; font-size: 0.9em;">
            <tr style="background: #f0f0f0; font-weight: bold;">
                <th style="padding: 8px; border: 1px solid #ddd;">Шкала</th>
                <th style="padding: 8px; border: 1px solid #ddd;">Сырой балл</th>
                <th style="padding: 8px; border: 1px solid #ddd;">M</th>
                <th style="padding: 8px; border: 1px solid #ddd;">SD</th>
                <th style="padding: 8px; border: 1px solid #ddd;">Среднее</th>
            </tr>`;
    
    for (const [key, score] of Object.entries(scores)) {
        if (key === 'total') continue;
        const norm = normGroup[key];
        html += `<tr>
            <td style="padding: 8px; border: 1px solid #ddd;">${scaleDescriptionsRyff[key].name}</td>
            <td style="padding: 8px; border: 1px solid #ddd; text-align: center;">${score}</td>
            <td style="padding: 8px; border: 1px solid #ddd; text-align: center;">${norm.mean}</td>
            <td style="padding: 8px; border: 1px solid #ddd; text-align: center;">${norm.sd.toFixed(2)}</td>
            <td style="padding: 8px; border: 1px solid #ddd; text-align: center;">${Math.round(norm.mean - norm.sd)}–${Math.round(norm.mean + norm.sd)}</td>
        </tr>`;
    }
    
    const totalNorm = normGroup.total;
    html += `<tr style="font-weight: bold; background: #f9f9f9;">
        <td style="padding: 8px; border: 1px solid #ddd;">Общее</td>
        <td style="padding: 8px; border: 1px solid #ddd; text-align: center;">${scores.total}</td>
        <td style="padding: 8px; border: 1px solid #ddd; text-align: center;">${totalNorm.mean}</td>
        <td style="padding: 8px; border: 1px solid #ddd; text-align: center;">${totalNorm.sd.toFixed(2)}</td>
        <td style="padding: 8px; border: 1px solid #ddd; text-align: center;">${Math.round(totalNorm.mean - totalNorm.sd)}–${Math.round(totalNorm.mean + totalNorm.sd)}</td>
    </tr>`;
    html += `</table></div>`;
    
    html += `<div style="text-align: center; margin-top: 30px;"><p>Первый этап завершен. Перейдите ко второму опроснику.</p><button id="next-quiz-btn" class="primary-btn">Начать тест "Спектр"</button></div>`;
    resultContent.innerHTML = html;
    document.getElementById('next-quiz-btn').onclick = startQuizMHC;
}

function calculateScoresMHC() {
    const scores = { emotional: 0, social: 0, psychological: 0, total: 0 };
    userAnswers.forEach(ans => {
        if (scores[ans.scale] !== undefined) scores[ans.scale] += ans.scoreValue;
        scores.total += ans.scoreValue;
    });
    return scores;
}

function generateInterpretationsMHC(scores) {
    const interpretations = {};
    const total = scores.total;
    
    // Диагностика по методике Keyes (на основе оригинальных критериев)
    // Процветание: общий балл >= 49 (70% от макс)
    // Умеренное здоровье: 35-48 (50-68% от макс)
    // Ниже среднего: 24-34 (34-49% от макс)
    // Увядание: < 24 (< 34% от макс)
    if (total >= 49) interpretations.total = "Высокий уровень (Процветание)";
    else if (total >= 35) interpretations.total = "Средний уровень (Умеренное психическое здоровье)";
    else if (total >= 24) interpretations.total = "Несколько ниже среднего уровня";
    else interpretations.total = "Низкий уровень (Увядание)";
    
    // Интерпретация по подшкалам
    interpretations.emotional = scores.emotional >= 10 ? "Высокий" : (scores.emotional <= 5 ? "Низкий" : "Средний");
    interpretations.social = scores.social >= 17 ? "Высокий" : (scores.social <= 10 ? "Низкий" : "Средний");
    interpretations.psychological = scores.psychological >= 20 ? "Высокий" : (scores.psychological <= 12 ? "Низкий" : "Средний");
    return interpretations;
}

function displayResultsMHC(scores, interpretations) {
    quizSection.classList.add('hidden');
    resultSection.classList.remove('hidden');
    resultSection.classList.add('active');
    let html = `<h3>Результаты Теста "Спектр" (МНС)</h3>`;
    const scales = ['emotional', 'social', 'psychological', 'total'];
    scales.forEach(key => {
        html += `<div class="scale-result"><div class="scale-title">${scaleDescriptionsMHC[key].name}</div><div class="scale-score">Балл: ${scores[key]} (из ${scaleDescriptionsMHC[key].max})</div><div class="scale-interpretation">${interpretations[key]}</div></div>`;
    });
    html += `<div style="text-align: center; margin-top: 30px;"><p>Второй этап завершен. Перейдите к заключительному опроснику.</p><button id="next-quiz-bfi-btn" class="primary-btn">Начать тест BFI-2</button></div>`;
    resultContent.innerHTML = html;
    document.getElementById('next-quiz-bfi-btn').onclick = startQuizBFI;
}

function calculateScoresBFI() {
    const sums = { extraversion: 0, agreeableness: 0, conscientiousness: 0, neuroticism: 0, openness: 0 };
    const facets = { E1: 0, E2: 0, E3: 0, A1: 0, A2: 0, A3: 0, C1: 0, C2: 0, C3: 0, N1: 0, N2: 0, N3: 0, O1: 0, O2: 0, O3: 0 };
    
    userAnswers.forEach(ans => {
        // Найдем соответствующий вопрос для получения facet
        const question = questionsDataBFI.find(q => q.id === ans.questionId);
        if (question && question.facet) {
            facets[question.facet] = (facets[question.facet] || 0) + ans.scoreValue;
        }
        if (sums[ans.scale] !== undefined) sums[ans.scale] += ans.scoreValue;
    });
    
    return { domains: sums, facets: facets };
}

function generateInterpretationsBFI(scores) {
    const interpretations = { domains: {}, facets: {} };
    
    // Интерпретация доменов (основных шкал)
    // BFI-2-S: 6 вопросов на шкалу, диапазон 6-30
    for (const [key, score] of Object.entries(scores.domains)) {
        // Нормализация (6,30) -> (0,100) для процентов
        const percent = Math.round(((score - 6) / (30 - 6)) * 100);
        interpretations.domains[key] = {
            score: score,
            percent: percent,
            level: percent >= 70 ? "Высокая выраженность" : (percent >= 40 ? "Средняя выраженность" : "Низкая выраженность")
        };
    }
    
    // Интерпретация подшкал (facets)
    // 2 вопроса на подшкалу, диапазон 2-10
    for (const [key, score] of Object.entries(scores.facets)) {
        // Нормализация (2,10) -> (0,100) для процентов
        const percent = Math.round(((score - 2) / (10 - 2)) * 100);
        interpretations.facets[key] = {
            score: score,
            percent: percent
        };
    }
    
    return interpretations;
}

function displayResultsBFI(scores, interpretations) {
    quizSection.classList.add('hidden');
    resultSection.classList.remove('hidden');
    resultSection.classList.add('active');
    let html = `<h3>Результаты Личностного Опросника (BFI-2-S)</h3>`;
    
    // Отображение доменов (основных черт)
    for (const [key, data] of Object.entries(interpretations.domains)) {
        const desc = scaleDescriptionsBFI[key];
        html += `<div class="scale-result">
            <div class="scale-title">${desc.name} - ${data.percent}%</div>
            <div class="scale-score">Балл: ${data.score} (из 30)</div>
            <div class="scale-interpretation"><strong>${data.level}</strong></div>`;
        
        // Добавляем подшкалы для этого домена
        html += `<div style="margin-left: 20px; margin-top: 10px; font-size: 0.9em;">`;
        for (const [facetKey, facetData] of Object.entries(interpretations.facets)) {
            if (facetDescriptionsBFI[facetKey].scale === key) {
                html += `<div style="margin: 5px 0;">
                    <strong>${facetDescriptionsBFI[facetKey].name}:</strong> ${facetData.score}/10 (${facetData.percent}%)
                </div>`;
            }
        }
        html += `</div></div>`;
    }
    
    html += `<div style="text-align: center; margin-top: 30px;"><p>Третий этап завершен. Перейдите к следующему опроснику.</p><button id="next-quiz-digital-btn" class="primary-btn">Начать тест "Цифровое Благополучие"</button></div>`;
    resultContent.innerHTML = html;
    document.getElementById('next-quiz-digital-btn').onclick = startQuizDigital;
}

function calculateScoresDigital() {
    const scores = { management: 0, experience: 0, sociality: 0 };
    userAnswers.forEach(ans => {
        if (scores[ans.scale] !== undefined) scores[ans.scale] += ans.scoreValue;
    });
    return scores;
}

function generateInterpretationsDigital(scores) {
    const interpretations = {};
    // Management: 8 вопросов (8-40), где высокий балл = хороший контроль над устройствами
    // После учета обратного вопроса 4, высокий балл = низкая зависимость + хороший контроль
    if (scores.management <= 18) interpretations.management = "Низкий уровень управления (высокая зависимость)";
    else if (scores.management <= 29) interpretations.management = "Средний уровень управления";
    else interpretations.management = "Высокий уровень управления (низкая зависимость)";
    
    // Experience: 7 вопросов (7-35), осознанность и безопасность
    if (scores.experience <= 18) interpretations.experience = "Низкий уровень осознанности";
    else if (scores.experience <= 26) interpretations.experience = "Средний уровень осознанности";
    else interpretations.experience = "Высокий уровень осознанности";
    
    // Sociality: 5 вопросов (5-25), важность цифрового образа
    if (scores.sociality <= 11) interpretations.sociality = "Низкая вовлеченность в цифровую социальность";
    else if (scores.sociality <= 18) interpretations.sociality = "Средняя вовлеченность в цифровую социальность";
    else interpretations.sociality = "Высокая вовлеченность в цифровую социальность";
    return interpretations;
}

function displayResultsDigital(scores, interpretations) {
    quizSection.classList.add('hidden');
    resultSection.classList.remove('hidden');
    resultSection.classList.add('active');
    let html = `<h3>Результаты "Цифрового Благополучия"</h3>`;
    
    // Максимумы для каждой шкалы
    const maxScores = { management: 40, experience: 35, sociality: 25 };
    
    for (const [key, score] of Object.entries(scores)) {
        const desc = scaleDescriptionsDigital[key];
        const max = maxScores[key];
        html += `<div class="scale-result">
            <div class="scale-title">${desc.name}</div>
            <div class="scale-score">Балл: ${score} (из ${max})</div>
            <div class="scale-interpretation">${interpretations[key]}<br><small>${desc.desc}</small></div>
        </div>`;
    }
    
    html += `<div style="margin-top: 30px; padding: 15px; background: #f0f0f0; border-radius: 8px;">
        <h4>Содержательная интерпретация</h4>
        <p><strong>Управление цифровыми устройствами:</strong> ${interpretations.management}</p>
        <p><strong>Переживание цифровой повседневности:</strong> ${interpretations.experience}</p>
        <p><strong>Цифровая социальность:</strong> ${interpretations.sociality}</p>
    </div>`;
    
    html += `<div style="text-align: center; margin-top: 30px;"><p>Четвертый этап завершен. Перейдите к финальному опроснику.</p><button id="next-quiz-phone-btn" class="primary-btn">Начать тест "Мобильная связь"</button></div>`;
    resultContent.innerHTML = html;
    document.getElementById('next-quiz-phone-btn').onclick = startQuizPhone;
}

function calculateScoresPhone() {
    const scores = { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0, G: 0, H: 0, I: 0 };
    userAnswers.forEach(ans => {
        if (ans.questionId === 1) return; // Skip Q1 frequency question
        if (ans.scales) {
            ans.scales.forEach(scale => {
                if (scores[scale] !== undefined) scores[scale] += ans.scoreValue;
            });
        }
    });
    return scores;
}

function generateInterpretationsPhone(scores) {
    const interpretations = {};
    // Оригинальные нормы из методики (M ± SD)
    // На основе исследования авторов адаптации (n=575, Беларусь)
    const norms = {
        A: { mean: 8.62, sd: 2.49, min: 6, max: 11 },   // Невозможность отказа
        B: { mean: 6.21, sd: 2.36, min: 4, max: 9 },    // Субъективная зависимость
        C: { mean: 8.44, sd: 2.32, min: 6, max: 11 },   // Расширение границ в общении
        D: { mean: 7.35, sd: 2.32, min: 5, max: 10 },   // Рефлексия нарушения границ
        E: { mean: 5.78, sd: 2.11, min: 4, max: 8 },    // Предпочтение - простота
        F: { mean: 6.91, sd: 2.26, min: 5, max: 9 },    // Предпочтение - возможности
        G: { mean: 9.30, sd: 1.80, min: 7, max: 11 },   // Функциональность
        H: { mean: 8.92, sd: 1.51, min: 7, max: 10 },   // Удобство
        I: { mean: 6.38, sd: 2.54, min: 4, max: 9 }     // Создание имиджа
    };
    for (const [key, score] of Object.entries(scores)) {
        if (score > norms[key].max) interpretations[key] = "Высокий уровень";
        else if (score < norms[key].min) interpretations[key] = "Низкий уровень";
        else interpretations[key] = "Средний уровень";
    }
    return interpretations;
}

function displayResultsPhone(scores, interpretations) {
    quizSection.classList.add('hidden');
    resultSection.classList.remove('hidden');
    resultSection.classList.add('active');
    
    // Нормы для справки
    const norms = {
        A: { mean: 8.62, sd: 2.49, min: 6, max: 11 },
        B: { mean: 6.21, sd: 2.36, min: 4, max: 9 },
        C: { mean: 8.44, sd: 2.32, min: 6, max: 11 },
        D: { mean: 7.35, sd: 2.32, min: 5, max: 10 },
        E: { mean: 5.78, sd: 2.11, min: 4, max: 8 },
        F: { mean: 6.91, sd: 2.26, min: 5, max: 9 },
        G: { mean: 9.30, sd: 1.80, min: 7, max: 11 },
        H: { mean: 8.92, sd: 1.51, min: 7, max: 10 },
        I: { mean: 6.38, sd: 2.54, min: 4, max: 9 }
    };
    
    let html = `<h3>Результаты "Психологическая зависимость от мобильного телефона"</h3>`;
    html += `<p style="text-align: center; color: #666; font-size: 0.9em;">Нормы авторов методики (n=575, Беларусь)</p>`;
    
    // Результаты по шкалам
    for (const [key, score] of Object.entries(scores)) {
        const desc = scaleDescriptionsPhone[key];
        const norm = norms[key];
        if (!desc) continue;
        html += `<div class="scale-result">
            <div class="scale-title">${desc.name}</div>
            <div class="scale-score">Балл: ${score}</div>
            <div class="scale-interpretation">${interpretations[key]}<br><small>${desc.desc}</small></div>
            <div style="font-size: 0.85em; color: #666; margin-top: 5px;">
                Среднее: ${norm.min}–${norm.max} (M=${norm.mean}, SD=${norm.sd})
            </div>
        </div>`;
    }
    
    // Таблица с расчетами
    html += `<div style="margin-top: 30px;">
        <h4>Расчеты</h4>
        <table style="width: 100%; border-collapse: collapse; font-size: 0.9em;">
            <tr style="background: #f0f0f0; font-weight: bold;">
                <th style="padding: 8px; border: 1px solid #ddd;">Шкала</th>
                <th style="padding: 8px; border: 1px solid #ddd;">Сырой балл</th>
                <th style="padding: 8px; border: 1px solid #ddd;">M</th>
                <th style="padding: 8px; border: 1px solid #ddd;">SD</th>
                <th style="padding: 8px; border: 1px solid #ddd;">Среднее</th>
            </tr>`;
    
    for (const [key, score] of Object.entries(scores)) {
        const desc = scaleDescriptionsPhone[key];
        const norm = norms[key];
        if (!desc) continue;
        html += `<tr>
            <td style="padding: 8px; border: 1px solid #ddd;">${desc.name}</td>
            <td style="padding: 8px; border: 1px solid #ddd; text-align: center;">${score}</td>
            <td style="padding: 8px; border: 1px solid #ddd; text-align: center;">${norm.mean}</td>
            <td style="padding: 8px; border: 1px solid #ddd; text-align: center;">${norm.sd}</td>
            <td style="padding: 8px; border: 1px solid #ddd; text-align: center;">${norm.min}–${norm.max}</td>
        </tr>`;
    }
    html += `</table></div>`;
    
    html += `<div style="text-align: center; margin-top: 30px;"><p>Поздравляем! Вы прошли все 5 опросников.</p><button onclick="location.reload()" class="primary-btn">На главную</button></div>`;
    resultContent.innerHTML = html;
}

function saveToGoogle(type, data) {
    if (GOOGLE_SCRIPT_URL === 'INSERT_YOUR_GOOGLE_SCRIPT_URL_HERE') {
        console.warn("Google Script URL not set");
        return;
    }
    const payload = { type: type, ...data };
    fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    }).then(() => console.log("Saved " + type)).catch(e => console.error(e));
}

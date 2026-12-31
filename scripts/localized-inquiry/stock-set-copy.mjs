// Exact matches for the stock sets mirrored from the English template.
// Keep the local page form, official SKU and color references. Other pages
// continue using the existing site dictionaries and inquiry flows.
const sets = new Map([
  ["/products/premium-3-piece-yoga-set/","TZ3562-10"],
  ["/products/knee-length-capri-leggings-workout-set/","TZ7655-7"],
  ["/products/racerback-tennis-skirt-set/","TZ2134-2"],
  ["/products/three-quarter-sleeve-capri-workout-set/","TZ8455-12"],
  ["/products/tz2578-15/","TZ2578-15"],
  ["/products/tz3005-2/","TZ3005-2"],
  ["/products/ld2681-set/","LD2681-Set"],
  ['/products/wide-leg-workout-set/', 'TZ3588-3'],
  ['/products/capri-workout-set/', 'TZ4549-6'],
  ['/products/tz2557-6/', 'TZ2557-6'],
]);

// English, Dutch, Brazilian Portuguese, Russian
const copy = [
  [
    "Wholesale Sports Bra & Wide-Leg Pants Set | TZ3588-3 | FITCLO",
    "Sportbeha en wijde sportbroek voor de groothandel | TZ3588-3",
    "Conjunto de top e calça pantalona no atacado | TZ3588-3",
    "Спортивный бра и широкие брюки оптом | TZ3588-3",
  ],
  [
    "TZ3588-3 pairs a V-neck sports bra with full-length wide-leg pants. The contrast trim around the neckline and underband matches the twin stripes down each leg.",
    "TZ3588-3 combineert een sportbeha met V-hals en een lange, wijde broek. De biezen langs de hals en onderband passen bij de dubbele zijstrepen.",
    "O TZ3588-3 combina um top com decote em V e uma pantalona comprida. O acabamento do decote e da faixa inferior combina com as duas listras laterais da calça.",
    "В комплекте TZ3588-3 спортивный бра с V-образным вырезом и длинные широкие брюки. Окантовка бра сочетается с двойными лампасами.",
  ],
  [
    "Unbranded MOQ",
    "Minimum zonder logo",
    "Mínimo sem marca",
    "Минимум без логотипа",
  ],
  [
    "1 unbranded set",
    "1 set zonder logo",
    "1 conjunto sem marca",
    "1 комплект без логотипа",
  ],
  [
    "How wide is the leg?",
    "Hoe wijd valt de broek?",
    "Qual é a largura da calça?",
    "Как сидят брюки?",
  ],
  [
    "The pants fall loosely from the thigh to the hem. The two stripes run down the outside of each leg, so you can see how the fabric hangs over a shoe. For a closer fit through the knee, compare the",
    "De broek valt los vanaf het bovenbeen. De dubbele zijstrepen laten zien hoe de broek over de schoen valt. Voor een aansluitende knie is er ook de",
    "A calça tem caimento solto desde a coxa. As duas listras ajudam a ver como a barra cai sobre o calçado. Para um ajuste mais justo no joelho, compare com o",
    "Брюки свободны уже на уровне бедра. По двум лампасам видно, как ткань ложится на обувь. Если нужна более плотная посадка в колене, сравните с",
  ],
  [
    "halter and flare leggings set",
    "set met haltertop en flared legging",
    "conjunto de regata frente única e legging flare",
    "комплектом с топом и легинсами клёш",
  ],
  [
    "For a first sample, send the intended size and your target inseam. Check where the hem falls with the shoes your customers wear, then compare the bra binding with the pant stripes in daylight.",
    "Geef de maat en gewenste binnenbeenlengte door. Pas het proefmodel met de juiste schoenen en vergelijk de biezen en zijstrepen bij daglicht.",
    "Informe o tamanho e a medida interna da perna. Prove a amostra com o calçado previsto e compare as listras e os acabamentos à luz do dia.",
    "Укажите размер и желаемую длину по шаговому шву. Примерьте образец с обувью и сравните окантовку и лампасы при дневном свете.",
  ],
  [
    "Fabric, sizes and ordering options for style TZ3588-3.",
    "Stof, maten en bestelopties voor TZ3588-3.",
    "Tecido, tamanhos e opções de pedido do TZ3588-3.",
    "Ткань, размеры и условия заказа TZ3588-3.",
  ],
  [
    "1 unbranded set, sample and shipping quoted separately",
    "1 set zonder logo. Proefmodel en verzending worden apart berekend.",
    "1 conjunto sem marca. Amostra e frete cotados separadamente.",
    "1 комплект без логотипа. Образец и доставку рассчитаем отдельно.",
  ],
  [
    "Contrast binding and twin side stripes",
    "Contrasterende biezen en dubbele zijstrepen",
    "Acabamento contrastante e duas listras laterais",
    "Контрастная окантовка и двойные лампасы",
  ],
  [
    "Logo, labels and packaging quoted by method",
    "Logo, labels en verpakking per techniek geoffreerd",
    "Logotipo, etiquetas e embalagem conforme a técnica",
    "Логотип, этикетки и упаковка по отдельному расчёту",
  ],
  [
    "Size mix",
    "Maatverdeling",
    "Grade de tamanhos",
    "Размерный ряд",
  ],
  [
    "Mix available sizes within this style",
    "Combineer beschikbare maten van dit model",
    "Combine os tamanhos disponíveis deste modelo",
    "Можно сочетать доступные размеры этой модели",
  ],
  [
    "Color mix",
    "Kleurverdeling",
    "Combinação de cores",
    "Сочетание цветов",
  ],
  [
    "Subject to stock confirmation",
    "Na controle van de voorraad",
    "Sujeito à confirmação de estoque",
    "После проверки наличия",
  ],
  [
    "Fabric weight",
    "Stofgewicht",
    "Gramatura",
    "Плотность ткани",
  ],
  [
    "Quoted by destination and quantity",
    "Afhankelijk van bestemming en aantal",
    "Cotação conforme o destino e a quantidade",
    "Расчёт по адресу и объёму заказа",
  ],
  [
    "Twin stripes trace both outer legs from the hip to the hem. Compare their spacing and alignment on each side of your sample.",
    "De twee strepen lopen van heup tot zoom. Controleer aan beide kanten de afstand en uitlijning op het proefmodel.",
    "As listras vão do quadril à barra. Confira o espaçamento e o alinhamento dos dois lados da amostra.",
    "Лампасы идут от бедра до низа брюк. Сравните расстояние между полосами с обеих сторон образца.",
  ],
  [
    "For an unbranded order",
    "Zonder eigen logo",
    "Pedido sem marca",
    "Заказ без логотипа",
  ],
  [
    "Order 20 unbranded sets of one style across available colors and sizes. We check stock before confirming dispatch. Transit time depends on the destination.",
    "Combineer beschikbare kleuren en maten vanaf 20 sets van één model. We controleren de voorraad voor we de verzenddatum bevestigen. De vervoerstijd hangt af van de bestemming.",
    "A partir de 20 conjuntos sem marca do mesmo modelo, combine cores e tamanhos disponíveis. Confirmamos o estoque antes de informar a data de envio. O trânsito depende do destino.",
    "От 20 комплектов одной модели без логотипа можно сочетать доступные цвета и размеры. Дату отправки подтвердим после проверки наличия. Срок перевозки зависит от адреса.",
  ],
  [
    "For branded stock",
    "Met eigen merk",
    "Pedido com sua marca",
    "Под вашим брендом",
  ],
  [
    "Send your artwork and placement for a logo, label or packaging quote. Minimums, cost and lead time depend on the method.",
    "Stuur het ontwerp en de plaatsing van logo, label of verpakking. Minimum, kosten en doorlooptijd hangen af van de techniek.",
    "Envie a arte e a posição do logotipo, etiqueta ou embalagem. Mínimo, custo e prazo dependem da técnica.",
    "Пришлите макет и место нанесения. Тираж, стоимость и сроки для логотипа, этикетки или упаковки зависят от технологии.",
  ],
  [
    "For a new pattern, fit or fabric, send a design brief. We quote OEM sampling, production minimums and timelines separately.",
    "Stuur een ontwerp voor een ander patroon, een andere pasvorm of stof. Voor OEM berekenen we proefmodel, minimum en doorlooptijd apart.",
    "Para mudar a modelagem, o caimento ou o tecido, envie as especificações. Cotamos amostra, mínimo e prazo de produção OEM à parte.",
    "Для изменения лекал, посадки или ткани пришлите техническое задание. Образец, минимальную партию и сроки OEM рассчитаем отдельно.",
  ],
  [
    "Which pieces are included in TZ3588-3?",
    "Wat zit er in TZ3588-3?",
    "Quais peças fazem parte do TZ3588-3?",
    "Что входит в TZ3588-3?",
  ],
  [
    "One V-neck sports bra and one pair of full-length wide-leg pants make a set. The cropped pants, shorts and longer top in the series photo are separate styles.",
    "Eén sportbeha met V-hals en één lange, wijde broek. De kortere broek, short en langere top op de seriefoto zijn andere modellen.",
    "Um top com decote em V e uma pantalona comprida. A calça curta, o short e a regata da foto da coleção são outros modelos.",
    "Спортивный бра с V-образным вырезом и длинные широкие брюки. Укороченные брюки, шорты и удлинённый топ на общем фото продаются отдельно.",
  ],
  [
    "What fabric does this wide-leg workout set use?",
    "Welke stof heeft deze set?",
    "Qual é o tecido do conjunto?",
    "Какая ткань у комплекта?",
  ],
  [
    "The fabric is 78% nylon and 22% spandex, also called polyamide and elastane. The listed fabric weight is 220 gsm. Check the drape and the feel of the underband on a sample.",
    "De stof is 78% polyamide en 22% elastaan, 220 g/m². Beoordeel de valling en de onderband van de beha op een proefmodel.",
    "A composição é 78% poliamida e 22% elastano, com gramatura de 220 g/m². Confira o caimento e o ajuste da faixa do top na amostra.",
    "78% полиамида и 22% эластана, 220 г/м². На образце проверьте, как ложится ткань и сидит нижняя лента бра.",
  ],
  [
    "Can I mix Moss Green and Black in a 20-set order?",
    "Mag ik Moss Green en Black combineren in 20 sets?",
    "Posso combinar Moss Green e Black em 20 conjuntos?",
    "Можно ли сочетать Moss Green и Black в партии из 20 комплектов?",
  ],
  [
    "Yes. The unbranded minimum is 20 sets of TZ3588-3 in total. For example, request 12 Moss Green and 8 Black, with a size split for each. FITCLO checks availability before confirming the mix.",
    "Ja. Vraag bijvoorbeeld 12 sets Moss Green en 8 Black aan met de maten per kleur. Het minimum zonder logo geldt voor TZ3588-3 als geheel. We controleren de voorraad.",
    "Sim. O mínimo sem marca é de 20 conjuntos TZ3588-3 no total. Por exemplo, peça 12 Moss Green e 8 Black e indique os tamanhos por cor para conferirmos o estoque.",
    "Да. Минимум без логотипа — 20 комплектов TZ3588-3 суммарно. Например, укажите 12 Moss Green и 8 Black с разбивкой по размерам. Мы проверим наличие.",
  ],
  [
    "Can I request just one set to check the fit?",
    "Kan ik één set passen voor ik meer bestel?",
    "Posso pedir um conjunto para provar?",
    "Можно заказать один комплект на примерку?",
  ],
  [
    "Yes. Request one unbranded sample set in your preferred color and size. Include the destination and postal code so we can confirm sample cost and freight separately.",
    "Ja. Kies één proefset zonder logo en vermeld kleur, maat, land en postcode. We offreren het proefmodel en de verzending apart.",
    "Sim. Informe a cor, o tamanho, o país e o código postal para cotarmos um conjunto sem marca e o frete separadamente.",
    "Да. Укажите цвет, размер, страну и индекс. Рассчитаем образец без логотипа и доставку отдельно.",
  ],
  [
    "How do I compare prices for 20 and 50 sets?",
    "Hoe vergelijk ik de prijzen bij 20 en 50 sets?",
    "Como comparar os preços para 20 e 50 conjuntos?",
    "Как сравнить цены на 20 и 50 комплектов?",
  ],
  [
    "Choose the wholesale quote and add 50 under quantity breaks. You will be asking for a unit price at each quantity for the same set. The quantities are alternatives and do not add up to a 70-set order.",
    "Vraag in het bericht om twee aparte prijzen per set, voor 20 en voor 50 sets. We tellen de aantallen niet bij elkaar op.",
    "Peça na mensagem o preço unitário para dois volumes separados, 20 e 50 conjuntos. As quantidades não se somam.",
    "В сообщении запросите две цены за комплект для партий 20 и 50 штук. Объёмы не складываются.",
  ],
  [
    "Where should I place a private label logo?",
    "Waar kan mijn logo komen?",
    "Onde posso colocar minha marca?",
    "Где разместить логотип?",
  ],
  [
    "Send your artwork and a photo marking the preferred position on the bra or pants. Allow room for the contrast bands. We will check the application method and quote its minimum, cost and lead time.",
    "Markeer de positie op een foto van de beha of broek. Houd de biezen vrij en stuur het ontwerp mee voor een offerte per techniek.",
    "Marque a posição no top ou na calça sem cobrir as faixas. Envie a arte para calcularmos mínimo, custo e prazo por técnica.",
    "Отметьте место на фотографии бра или брюк, оставив отступ от окантовки. По макету уточним технологию, тираж, стоимость и срок.",
  ],
  [
    "When can a wholesale order ship?",
    "Wanneer kan de bestelling worden verzonden?",
    "Quando o pedido pode ser enviado?",
    "Когда возможна отправка оптового заказа?",
  ],
  [
    "We check each color and size before giving a dispatch date. Tell us the destination and required arrival date so we can estimate transit separately. Branded orders need their own production schedule.",
    "We controleren de voorraad per kleur en maat. Geef bestemming en gewenste datum door voor een aparte inschatting van de vervoerstijd. Merkwerk heeft een eigen planning.",
    "Verificamos cada cor e tamanho. Informe o destino e a data desejada para estimarmos o trânsito separadamente. A personalização tem prazo próprio.",
    "Сначала проверим наличие по цветам и размерам. Для расчёта перевозки укажите адрес и желаемую дату получения. Сроки нанесения логотипа уточним отдельно.",
  ],
  [
    "Your inquiry will include V-Neck Sports Bra & Wide-Leg Pants Set, TZ3588-3 and this page URL.",
    "Uw aanvraag bevat de modelnaam, TZ3588-3 en deze pagina.",
    "A consulta inclui o nome do modelo, TZ3588-3 e o link desta página.",
    "В запрос войдут название модели, артикул TZ3588-3 и ссылка на страницу.",
  ],
  [
    "Wholesale Capri Workout Set | Layered Tank & Leggings TZ4549-6",
    "Capri en gelaagde sporttop voor de groothandel | TZ4549-6",
    "Conjunto de regata e legging capri no atacado | TZ4549-6",
    "Топ и легинсы-капри оптом | TZ4549-6",
  ],
  [
    "Layered Tank & Capri Workout Set",
    "Set met gelaagde sporttop en capri",
    "Conjunto de regata com efeito sobreposto e capri",
    "Комплект из топа и легинсов-капри",
  ],
  [
    "TZ4549-6 includes a layered-look tank and fold-over capri leggings that end just below the knee. The unbranded minimum is 20 complete sets across available colors and sizes.",
    "TZ4549-6 bestaat uit een gelaagde sporttop en caprilegging met omslagband tot net onder de knie. Combineer beschikbare maten en kleuren vanaf 20 sets zonder logo.",
    "O TZ4549-6 inclui regata com efeito sobreposto e legging capri com cós dobrável, logo abaixo do joelho. O mínimo sem marca é de 20 conjuntos, com cores e tamanhos disponíveis variados.",
    "TZ4549-6 состоит из топа с эффектом многослойности и капри с отворотом чуть ниже колена. Минимум без логотипа — 20 комплектов в доступных цветах и размерах.",
  ],
  [
    "Layered-look tank + capri leggings",
    "Gelaagde sporttop en caprilegging",
    "Regata com efeito sobreposto e legging capri",
    "Топ с эффектом многослойности и капри",
  ],
  [
    "Can I mix colors in my first order?",
    "Mag ik al bij de eerste bestelling kleuren combineren?",
    "Posso misturar cores já no primeiro pedido?",
    "Можно ли сочетать цвета в первом заказе?",
  ],
  [
    "Yes. For example, you could request 8 Coffee Brown, 6 Ivory and 6 Navy sets. Include the S–XL breakdown for each color so we can check all 20 sets together. The minimum applies to the whole style, not each color.",
    "Ja. Vraag bijvoorbeeld 8 Coffee Brown, 6 Ivory en 6 Navy aan. Vermeld de verdeling van S tot XL per kleur. We controleren de 20 sets samen.",
    "Sim. Por exemplo, 8 Coffee Brown, 6 Ivory e 6 Navy. Informe a grade de S a XL por cor para verificarmos os 20 conjuntos do mesmo modelo.",
    "Да. Например, 8 Coffee Brown, 6 Ivory и 6 Navy. Укажите размеры S–XL для каждого цвета, чтобы проверить наличие всех 20 комплектов.",
  ],
  [
    "The photos show both stripes and polka dots. Send the photo of the trim you want with your inquiry. We will confirm the neckline and waistband combination for that color before you order. For a longer cut, see the",
    "De foto’s tonen strepen en stippen. Stuur de gewenste uitvoering mee zodat we hals en tailleband samen kunnen controleren. Bekijk voor een langere broek de",
    "As fotos mostram listras e poás. Envie a foto desejada para confirmarmos a combinação do decote e do cós. Se preferir uma calça mais longa, veja o",
    "На снимках есть полоска и горох. Пришлите нужное фото для проверки отделки выреза и пояса. Если нужны длинные брюки, посмотрите",
  ],
  [
    "full-length wide-leg set",
    "set met lange, wijde broek",
    "conjunto com pantalona comprida",
    "комплект с широкими брюками",
  ],
  [
    "Fabric, sizes and ordering options for style TZ4549-6.",
    "Stof, maten en bestelopties voor TZ4549-6.",
    "Tecido, tamanhos e opções de pedido do TZ4549-6.",
    "Ткань, размеры и условия заказа TZ4549-6.",
  ],
  [
    "Contrast halter neckline and fold-over waist",
    "Contrasterende halterhals en omslagband",
    "Decote frente única contrastante e cós dobrável",
    "Контрастная бретель через шею и пояс с отворотом",
  ],
  [
    "Separate quote for fabric or pattern changes",
    "Andere stof of ander patroon op aparte offerte",
    "Alterações de tecido ou modelagem sob cotação separada",
    "Изменения ткани или лекал по отдельному расчёту",
  ],
  [
    "Below-knee capri length",
    "Tot net onder de knie",
    "Logo abaixo do joelho",
    "Чуть ниже колена",
  ],
  [
    "Does TZ4549-6 include a separate sports bra?",
    "Zit er een aparte sportbeha bij TZ4549-6?",
    "O TZ4549-6 inclui um top esportivo separado?",
    "Есть ли в TZ4549-6 отдельный спортивный бра?",
  ],
  [
    "This two-piece set includes one layered-look tank and one pair of capri leggings. The contrast halter detail is part of the look. A separate bra is not included.",
    "De set bevat één top met gelaagd halterdetail en één caprilegging. Er zit geen losse beha bij.",
    "São duas peças, uma regata com efeito sobreposto e uma legging capri. O detalhe frente única não inclui um top avulso.",
    "В комплекте топ с эффектом второго слоя и легинсы-капри. Отдельного спортивного бра нет.",
  ],
  [
    "Is the 20-set minimum per color or per style?",
    "Geldt het minimum van 20 sets per kleur of per model?",
    "O mínimo de 20 conjuntos vale por cor ou por modelo?",
    "Минимум 20 комплектов относится к цвету или модели?",
  ],
  [
    "The minimum for unbranded stock is 20 sets of TZ4549-6 across available colors and sizes. List each color, size and quantity so we can confirm the full mix.",
    "Voor TZ4549-6 zonder logo geldt 20 sets per model. Geef per kleur en maat het aantal door voor de voorraadcontrole.",
    "São 20 conjuntos TZ4549-6 sem marca no total. Informe as quantidades por cor e tamanho para verificarmos a disponibilidade.",
    "Всего 20 комплектов TZ4549-6 без логотипа. Укажите количество по цветам и размерам для проверки наличия.",
  ],
  [
    "How do I specify the waistband print?",
    "Hoe kies ik de print op de tailleband?",
    "Como escolher a estampa do cós?",
    "Как выбрать рисунок пояса?",
  ],
  [
    "Send the color name and a reference photo showing the stripe or polka-dot trim. Ask us to confirm the exact neckline and waistband pairing in your chosen size.",
    "Stuur de kleurnaam en een foto van de strepen of stippen. We controleren de combinatie van hals en tailleband in uw maat.",
    "Envie o nome da cor e uma foto das listras ou dos poás. Confirmaremos o decote e o cós no tamanho escolhido.",
    "Пришлите название цвета и фото с полоской или горохом. Мы проверим отделку выреза и пояса в вашем размере.",
  ],
  [
    "What should I check on a capri sample?",
    "Waar let ik op bij een proefset?",
    "O que conferir na amostra da capri?",
    "Что проверить на образце капри?",
  ],
  [
    "Request one unbranded set. Fold the waistband to the height you want and bend the knee to check where the cuff sits. For Ivory, also check coverage under your studio lighting. We quote the sample and shipping separately.",
    "Sla de tailleband om en buig de knie om de zoom te beoordelen. Controleer bij Ivory ook de dekking bij studiolicht. We offreren één set zonder logo en de verzending apart.",
    "Dobre o cós e flexione o joelho para conferir a barra. Na cor Ivory, avalie a cobertura sob a luz do estúdio. Cotamos um conjunto sem marca e o frete à parte.",
    "Подверните пояс и согните колено, чтобы проверить длину капри. Для Ivory оцените плотность ткани при студийном освещении. Образец и доставку рассчитаем отдельно.",
  ],
  [
    "How can I get a wholesale price for this set?",
    "Hoe krijg ik een groothandelsprijs?",
    "Como pedir o preço de atacado?",
    "Как получить оптовую цену?",
  ],
  [
    "Send your planned quantity, color and size split, and destination. Add other quantities under Compare quantity breaks to request separate unit prices. The quote covers the tank and leggings together.",
    "Vermeld het aantal, de kleur- en maatverdeling en bestemming. Vraag per alternatief aantal een aparte prijs voor de complete set.",
    "Informe quantidade, cores, tamanhos e destino. Peça uma cotação separada por volume para o conjunto completo.",
    "Укажите объём, цвета, размеры и адрес. Запросите отдельную цену за полный комплект для каждого варианта партии.",
  ],
  [
    "Can you add a logo to the folded waistband?",
    "Kan er een logo op de omgeslagen band?",
    "É possível aplicar a marca no cós dobrado?",
    "Можно ли нанести логотип на отворот пояса?",
  ],
  [
    "Mark the position on a photo with the waistband folded as you intend to wear it. We will check the artwork against the print and quote the minimum, cost and timing for the selected method.",
    "Markeer de positie op een foto van de omgeslagen band. We controleren de print en geven minimum, prijs en doorlooptijd per techniek.",
    "Marque a posição numa foto do cós dobrado. Avaliamos a arte sobre a estampa e informamos mínimo, custo e prazo por técnica.",
    "Отметьте место на фото подвёрнутого пояса. Проверим сочетание с рисунком и рассчитаем тираж, стоимость и срок по технологии нанесения.",
  ],
  [
    "How do I check the shipping schedule?",
    "Hoe vraag ik de verzendplanning op?",
    "Como consultar o prazo de envio?",
    "Как уточнить сроки отправки?",
  ],
  [
    "Include the destination postal code and target delivery date. We confirm the dispatch window after checking stock, then estimate shipping time for that destination.",
    "Geef postcode en gewenste ontvangstdatum door. Na de voorraadcontrole schatten we de verzenddatum en vervoerstijd apart in.",
    "Informe o código postal e a data desejada. Após conferir o estoque, estimamos o prazo de despacho e o de transporte separadamente.",
    "Укажите индекс и желаемую дату получения. После проверки наличия уточним дату отправки и отдельно срок перевозки.",
  ],
  [
    "Your inquiry will include Layered Tank & Capri Workout Set, TZ4549-6 and this page URL.",
    "Uw aanvraag bevat de modelnaam, TZ4549-6 en deze pagina.",
    "A consulta inclui o nome do modelo, TZ4549-6 e o link desta página.",
    "В запрос войдут название модели, артикул TZ4549-6 и ссылка на страницу.",
  ],
  [
    "Wholesale Halter Tank & Flare Leggings Set | TZ2557-6 | FITCLO",
    "Haltertop en flared legging voor de groothandel | TZ2557-6",
    "Conjunto de regata frente única e legging flare | TZ2557-6",
    "Майка и легинсы клёш оптом | TZ2557-6",
  ],
  [
    "TZ2557-6 pairs an open-back halter tank with high-waist flare leggings. The seamless knit fits close through the thigh and knee before opening into a wide hem.",
    "TZ2557-6 combineert een haltertop met open rug en een flared legging met hoge taille. De naadloze tricot sluit aan tot de knie en loopt daarna uit.",
    "O TZ2557-6 combina regata frente única de costas abertas e legging flare de cintura alta. A malha sem costura acompanha a coxa e o joelho antes de abrir na barra.",
    "В TZ2557-6 майка с открытой спиной сочетается с легинсами с высокой посадкой. Бесшовный трикотаж облегает бедро и расширяется ниже колена.",
  ],
  [
    "Halter tank + high-waist flare leggings",
    "Haltertop en flared legging met hoge taille",
    "Regata frente única e legging flare de cintura alta",
    "Майка с бретелью через шею и легинсы клёш с высокой посадкой",
  ],
  [
    "Flare or wide leg?",
    "Uitlopend of helemaal wijd?",
    "Flare ou pantalona?",
    "Клёш или широкие брюки?",
  ],
  [
    "Choose TZ2557-6 for a fitted thigh with a pronounced flare below the knee. The halter neckline leaves the upper back open. The split waistband and center-back shaping are easiest to see in the Delicate Red photos.",
    "TZ2557-6 sluit aan op het bovenbeen en loopt uit onder de knie. De halter laat de bovenrug vrij. De foto’s in Delicate Red laten de tailleband en achternaad zien.",
    "O TZ2557-6 se ajusta à coxa e abre abaixo do joelho. A regata deixa as costas abertas. Veja o detalhe do cós e a costura central traseira nas fotos em Delicate Red.",
    "TZ2557-6 облегает бедро и расширяется ниже колена. Верх спины открыт. Детали пояса и центральный задний шов хорошо видны в цвете Delicate Red.",
  ],
  [
    "For a studio sample, check the neckline as you reach forward and the hem length in bare feet. If your customers prefer room through the thigh, compare the",
    "Buig voorover om de hals te controleren en beoordeel de lengte op blote voeten. Voor meer ruimte aan het bovenbeen kunt u ook kijken naar de",
    "Incline o tronco para conferir o decote e avalie a barra sem calçados. Se quiser mais espaço na coxa, compare com a",
    "Проверьте вырез в наклоне, а длину штанин без обуви. Для более свободной посадки в бедре сравните с",
  ],
  [
    "wide-leg pants in TZ3588-3",
    "wijde broek van TZ3588-3",
    "pantalona do TZ3588-3",
    "широкими брюками TZ3588-3",
  ],
  [
    "Low back, split waistband and flared hem",
    "Lage rug, gedeelde tailleband en uitlopende zoom",
    "Costas abertas, cós com abertura e barra flare",
    "Открытая спина, разрез на поясе и клёш",
  ],
  [
    "Compare the front and back views, color chart and knit close-ups.",
    "Vergelijk voor- en achterkant, kleurenkaart en details van het breisel.",
    "Compare frente, costas, cartela de cores e detalhes da malha.",
    "Сравните вид спереди и сзади, цвета и фактуру трикотажа.",
  ],
  [
    "The neckline curves up to the neck, leaving the shoulders and upper back open.",
    "De halterhals laat de schouders en bovenrug vrij.",
    "A frente única deixa os ombros e a parte superior das costas à mostra.",
    "Бретель огибает шею, открывая плечи и верх спины.",
  ],
  [
    "The split at the top of the waistband is visible in the front view. Check the waistband height when you sit and bend.",
    "De voorkant toont de opening boven in de band. Beoordeel de taillehoogte bij zitten en buigen.",
    "A foto frontal mostra a abertura no alto do cós. Confira a altura ao sentar e se inclinar.",
    "На виде спереди заметен разрез в верхней части пояса. Проверьте высоту пояса сидя и при наклоне.",
  ],
  [
    "01 - READY STOCK WHOLESALE",
    "01 · UIT VOORRAAD",
    "01 · ATACADO À PRONTA ENTREGA",
    "01 · ОПТОМ СО СКЛАДА",
  ],
  [
    "02 - STOCK STYLE + PRIVATE LABEL",
    "02 · EIGEN MERK",
    "02 · MARCA PRÓPRIA",
    "02 · ПОД ВАШИМ БРЕНДОМ",
  ],
  [
    "03 - FULL OEM DEVELOPMENT",
    "03 · OEM OP MAAT",
    "03 · DESENVOLVIMENTO OEM",
    "03 · РАЗРАБОТКА OEM",
  ],
  [
    "What is included in the TZ2557-6 set?",
    "Wat zit er in de set TZ2557-6?",
    "O que vem no conjunto TZ2557-6?",
    "Что входит в комплект TZ2557-6?",
  ],
  [
    "You receive a halter tank and high-waist flare leggings. The shorter bra and fitted leggings shown in the matching series are separate styles.",
    "Een haltertop en een flared legging met hoge taille. De korte beha en strakke legging uit de serie zijn andere modellen.",
    "Uma regata frente única e uma legging flare de cintura alta. O top curto e a legging justa da coleção são modelos separados.",
    "Майка с бретелью через шею и легинсы клёш с высокой посадкой. Короткий бра и облегающие легинсы на общем фото — другие модели.",
  ],
  [
    "How do these flare leggings differ from wide-leg pants?",
    "Wat is het verschil met een wijde broek?",
    "Qual é a diferença entre a flare e a pantalona?",
    "Чем клёш отличается от широких брюк?",
  ],
  [
    "The leggings follow the thigh and knee, then widen toward the floor. A wide-leg pant gives more room higher up the leg. Check the knee position and hem length together on the sample.",
    "Deze legging sluit aan tot de knie en loopt dan uit. Een wijde broek geeft al ruimte aan het bovenbeen. Controleer kniehoogte en zoom samen.",
    "A legging acompanha a perna até o joelho e abre até a barra. A pantalona já é solta na coxa. Confira a posição do joelho e a barra na amostra.",
    "Легинсы облегают ногу до колена и расширяются книзу. Широкие брюки свободнее уже в бедре. Проверьте положение колена и длину на образце.",
  ],
  [
    "Does seamless mean there are no seams anywhere?",
    "Heeft naadloos breisel toch naden?",
    "Uma peça sem costura pode ter alguma costura?",
    "Могут ли у бесшовного изделия быть швы?",
  ],
  [
    "Seamless describes the knitted fabric construction. The back view shows a center shaping seam on the leggings. The fabric is 90% nylon and 10% spandex, also known as polyamide and elastane.",
    "Naadloos verwijst naar de breitechniek. De legging heeft achter een vormnaad. Het breisel bestaat uit 90% polyamide en 10% elastaan.",
    "Sem costura descreve a técnica da malha. A legging tem uma costura central de modelagem nas costas. São 90% poliamida e 10% elastano.",
    "Бесшовной называют технологию вязания. На легинсах сзади есть формирующий шов. Состав — 90% полиамида и 10% эластана.",
  ],
  [
    "Can I combine different colors and sizes?",
    "Kan ik kleuren en maten combineren?",
    "Posso combinar cores e tamanhos?",
    "Можно сочетать цвета и размеры?",
  ],
  [
    "Yes. For unbranded stock, the minimum is 20 complete sets of TZ2557-6 in total. Send a breakdown by color and size from S to XL. We confirm availability for each combination.",
    "Ja, vanaf 20 sets TZ2557-6 zonder logo in totaal. Vermeld per kleur de aantallen van S tot XL. We controleren elke combinatie.",
    "Sim. O mínimo sem marca é de 20 conjuntos TZ2557-6 no total. Informe a grade de S a XL por cor para conferirmos cada combinação.",
    "Да, от 20 комплектов TZ2557-6 без логотипа в сумме. Укажите размеры S–XL по каждому цвету для проверки наличия.",
  ],
  [
    "Can I buy one sample before placing a bulk order?",
    "Kan ik eerst één proefmodel kopen?",
    "Posso comprar uma amostra antes do pedido maior?",
    "Можно сначала купить один образец?",
  ],
  [
    "Yes. Choose one unbranded sample set and specify a color, size and destination. We will quote the sample and shipping separately. For lighter shades, check coverage and stretch on the actual sample.",
    "Ja. Kies kleur en maat en geef de bestemming door. We offreren één set zonder logo en de verzending apart. Test bij lichte kleuren ook de dekking bij rek.",
    "Sim. Escolha a cor e o tamanho e envie o destino. Cotamos um conjunto sem marca e o frete à parte. Nas cores claras, confira a cobertura ao esticar.",
    "Да. Укажите цвет, размер и адрес. Образец без логотипа и доставку рассчитаем отдельно. У светлых цветов проверьте плотность при растяжении.",
  ],
  [
    "How do I compare wholesale quantities?",
    "Hoe vergelijk ik prijzen per aantal?",
    "Como comparar preços por volume?",
    "Как сравнить цены на разные объёмы?",
  ],
  [
    "Enter the quantity you expect to buy. Add any alternative quantities under Compare quantity breaks. We quote each quantity separately for the complete halter and flare set.",
    "Vermeld het geplande aantal en vraag in uw bericht om aparte prijzen voor andere aantallen. De prijs geldt voor een complete set.",
    "Indique a quantidade planejada e solicite na mensagem cotações por volume. Cada preço corresponde ao conjunto completo.",
    "Укажите основной объём и запросите отдельные цены за полный комплект для альтернативных объёмов.",
  ],
  [
    "Can I add a brand label or change the fabric?",
    "Kan ik een eigen label of andere stof kiezen?",
    "Posso incluir uma etiqueta ou trocar o tecido?",
    "Можно добавить свою этикетку или изменить ткань?",
  ],
  [
    "Send the artwork, placement and packaging brief for a private label quote. Minimums, costs and timing depend on the method. A fabric change needs a separate OEM quote and sample review.",
    "Stuur ontwerp, plaatsing en verpakkingseisen. Minimum, prijs en planning hangen af van de techniek. Andere stof vraagt om een aparte OEM-offerte en proefmodel.",
    "Envie arte, posição e detalhes da embalagem. Mínimo, custo e prazo dependem da técnica. Alterar o tecido exige cotação OEM e aprovação de amostra à parte.",
    "Пришлите макет, место нанесения и требования к упаковке. Тираж, цена и срок зависят от технологии. Для замены ткани нужны расчёт OEM и проверка образца.",
  ],
  [
    "When will the order arrive?",
    "Wanneer komt de bestelling aan?",
    "Quando o pedido chega?",
    "Когда придёт заказ?",
  ],
  [
    "Send the destination and postal code. We first check the selected colors and sizes, then confirm a dispatch window and estimate transit time separately.",
    "Geef bestemming en postcode door. Na de voorraadcontrole bevestigen we de verzendtermijn en schatten we de vervoerstijd apart in.",
    "Envie o destino e o código postal. Após conferir cores e tamanhos, confirmamos a previsão de envio e estimamos o transporte separadamente.",
    "Укажите адрес и индекс. Проверим цвета и размеры, уточним дату отправки и отдельно оценим срок перевозки.",
  ],
  [
    "Send your quantity, color and size plan. Fitclo will confirm the most suitable sourcing route for Seamless Halter Tank & Flare Leggings Set, SKU TZ2557-6.",
    "Stuur de gewenste aantallen per kleur en maat voor TZ2557-6.",
    "Envie as quantidades por cor e tamanho do TZ2557-6.",
    "Укажите количество по цветам и размерам для TZ2557-6.",
  ],
  [
    "Your inquiry will include Seamless Halter Tank & Flare Leggings Set, TZ2557-6 and this page URL.",
    "Uw aanvraag bevat de modelnaam, TZ2557-6 en deze pagina.",
    "A consulta inclui o nome do modelo, TZ2557-6 e o link desta página.",
    "В запрос войдут название модели, артикул TZ2557-6 и ссылка на страницу.",
  ],
  [
    "Source TZ3588-3, a contrast-trim sports bra and wide-leg pants set in four colors, S–XL. Mix 20 sets across available colors and sizes or request one sample.",
    "Sportbeha met V-hals en wijde broek TZ3588-3. Vier kleuren, S–XL. Combineer 20 sets uit voorraad of vraag één proefset aan.",
    "Top com decote em V e pantalona TZ3588-3 em quatro cores, S a XL. Combine 20 conjuntos disponíveis ou peça uma amostra.",
    "Спортивный бра и широкие брюки TZ3588-3 в четырёх цветах, S–XL. От 20 комплектов одной модели или один образец.",
  ],
  [
    "Order TZ4549-6 with a layered-look tank and fold-over capri leggings. Mix available colors and sizes from 20 unbranded sets per style. Ask for one sample set.",
    "Gelaagde sporttop en caprilegging TZ4549-6. Vanaf 20 sets zonder logo per model, met beschikbare maten en kleuren naar keuze. Eén proefset mogelijk.",
    "Regata e capri com cós dobrável TZ4549-6. A partir de 20 conjuntos sem marca por modelo. Combine cores e tamanhos disponíveis ou peça uma amostra.",
    "Топ и капри с отворотом TZ4549-6. От 20 комплектов без логотипа на модель. Можно сочетать доступные цвета и размеры или заказать один образец.",
  ],
  [
    "Explore TZ2557-6, a seamless open-back halter tank and high-waist flare leggings set in five colors, S–XL. Request a sample or a quote for 20 mixed sets.",
    "Haltertop met open rug en flared legging TZ2557-6 in vijf kleuren, S–XL. Vraag één proefset of een offerte voor 20 sets aan.",
    "Regata frente única e legging flare de cintura alta TZ2557-6 em cinco cores, S a XL. Peça uma amostra ou cotação para 20 conjuntos.",
    "Майка с открытой спиной и легинсы клёш TZ2557-6 в пяти цветах, S–XL. Запросите образец или цену на 20 комплектов.",
  ],
  [
    "20 sets per style",
    "20 sets per model",
    "20 conjuntos por modelo",
    "20 комплектов одной модели",
  ],
  [
    "Sample",
    "Proefmodel",
    "Amostra",
    "Образец",
  ],
  [
    "Ready Stock",
    "Uit voorraad",
    "Pronta entrega",
    "Со склада",
  ],
  [
    "Get a wholesale quote",
    "Groothandelsprijs aanvragen",
    "Pedir cotação de atacado",
    "Узнать оптовую цену",
  ],
  [
    "Request 1 sample set",
    "Eén proefset aanvragen",
    "Solicitar 1 conjunto de amostra",
    "Запросить 1 образец",
  ],
  [
    "Logo & label options",
    "Opties voor logo en label",
    "Logotipo e etiquetas",
    "Логотип и этикетки",
  ],
  [
    "Mix available colors and sizes within this style. We quote the sample and shipping separately.",
    "Combineer beschikbare kleuren en maten van dit model. Proefset en verzending worden apart berekend.",
    "Combine cores e tamanhos disponíveis deste modelo. Cotamos a amostra e o frete separadamente.",
    "Сочетайте доступные цвета и размеры одной модели. Образец и доставку рассчитаем отдельно.",
  ],
  [
    "V-Neck Sports Bra & Wide-Leg Pants Set",
    "Set met V-hals sportbeha en wijde broek",
    "Conjunto de top com decote em V e pantalona",
    "Спортивный бра и широкие брюки с лампасами",
  ],
  [
    "Seamless Halter Tank & Flare Leggings Set",
    "Naadloze haltertop en flared legging",
    "Conjunto de regata frente única sem costura e legging flare",
    "Бесшовная майка и легинсы клёш",
  ],
  [
    "V-neck sports bra + wide-leg pants",
    "Sportbeha met V-hals en wijde broek",
    "Top com decote em V e pantalona",
    "Спортивный бра с V-образным вырезом и широкие брюки",
  ],
];

const dictionaries = new Map(['nl', 'pt-br', 'ru'].map((locale, i) =>
  [locale, new Map(copy.map(row => [row[0], row[i + 1]]))]
));


// Follow-up copy is restricted to the newly reviewed styles.
const revised = new Set(["TZ3562-10","TZ7655-7","TZ2134-2","TZ8455-12","TZ2578-15","TZ3005-2","LD2681-Set"]);
const updates = [
  ["Can I mix colors and sizes in a wholesale order?","Kan ik in één bestelling kleuren en maten combineren?","Posso misturar cores e tamanhos no atacado?","Можно ли сочетать цвета и размеры в оптовой партии?"],
  ["Yes. The minimum is 20 complete unbranded sets of one style in total. List the sizes and quantities under each color. We confirm the available combinations before you order.","Ja. Het minimum is 20 volledige sets van één model zonder logo. Geef per kleur de maten en aantallen door. We controleren de voorraad voor u bestelt.","Sim. O mínimo é de 20 conjuntos completos sem marca do mesmo modelo no total. Envie os tamanhos e as quantidades por cor. Confirmamos as combinações disponíveis antes do pedido.","Да. Минимум — 20 полных комплектов одной модели без логотипа суммарно. Укажите размеры и количество по каждому цвету. Мы проверим наличие до заказа."],
  ["Can I order one sample set?","Kan ik één proefset bestellen?","Posso pedir um conjunto de amostra?","Можно заказать один образец комплекта?"],
  ["Yes. Request one unbranded set and include your preferred color, size and destination. We quote the sample cost and shipping separately.","Ja. Vraag één set zonder logo aan met kleur, maat en bestemming. De kosten voor de proefset en verzending worden apart berekend.","Sim. Peça um conjunto sem marca e informe cor, tamanho e destino. Cotamos o valor da amostra e o frete separadamente.","Да. Укажите цвет, размер и адрес для одного комплекта без логотипа. Стоимость образца и доставки рассчитаем отдельно."],
  ["How can I compare wholesale prices?","Hoe vergelijk ik groothandelsprijzen?","Como comparar preços no atacado?","Как сравнить оптовые цены?"],
  ["Tell us your planned order quantity and any alternatives. For example, ask for the price per complete set at 20 and at 50 sets. We quote the two quantities separately.","Geef uw geplande aantal en de alternatieven door. Vraag bijvoorbeeld de prijs per complete set bij 20 en bij 50 sets. We offreren de aantallen apart.","Informe o volume planejado e as alternativas. Peça, por exemplo, o preço por conjunto completo para 20 e para 50 conjuntos. Cotamos os volumes separadamente.","Укажите основной и альтернативный объёмы. Например, запросите цену за полный комплект при заказе 20 и 50 комплектов. Каждый объём рассчитаем отдельно."],
  ["Does the stock minimum apply to private label orders?","Geldt het voorraadminimum ook voor mijn eigen merk?","O mínimo de pronta entrega vale para marca própria?","Действует ли тот же минимум для заказа под своим брендом?"],
  ["The 20-set minimum covers unbranded stock. Send the artwork and placement for a logo, label or packaging quote. Minimums, fees and timing depend on the method. A different cut or fabric needs a separate OEM quote.","Het minimum van 20 sets geldt voor voorraad zonder logo. Stuur ontwerp en plaatsing voor logo, label of verpakking. Minimum, prijs en termijn hangen af van de techniek. Voor andere stof of snit geldt een aparte OEM-offerte.","O mínimo de 20 conjuntos vale para estoque sem marca. Envie arte e posição para cotar logotipo, etiquetas ou embalagem. Mínimo, custo e prazo variam conforme a técnica. Outro corte ou tecido requer cotação OEM à parte.","Минимум 20 комплектов относится к товару со склада без логотипа. Пришлите макет и место нанесения. Тираж, стоимость и сроки зависят от технологии. Изменения ткани или кроя требуют отдельного расчёта OEM."],
  ["When can you ship my order?","Wanneer kunt u de bestelling verzenden?","Quando meu pedido pode ser enviado?","Когда вы сможете отправить заказ?"],
  ["Send the destination, postal code and target date. We check the requested colors and sizes before confirming dispatch. Transit time is estimated separately for your destination.","Vermeld bestemming, postcode en gewenste datum. Na controle van kleuren en maten bevestigen we de verzenddatum. De vervoerstijd berekenen we apart.","Informe o destino, o código postal e a data desejada. Verificamos cores e tamanhos antes de confirmar o envio. O prazo de transporte é estimado separadamente.","Пришлите адрес, индекс и желаемую дату. После проверки цветов и размеров подтвердим срок отправки. Срок перевозки рассчитаем отдельно."],
  ["What to check on the sample","Controle van het proefmodel","O que conferir na amostra","Что проверить на образце"],
  ["Compare the layers with the jacket open and zipped.","Vergelijk de lagen met het jack open en dicht.","Compare as camadas com a jaqueta aberta e fechada.","Сравните посадку с открытой и закрытой молнией."],
  ["Check the neckline and armholes under the jacket before choosing a logo position.","Controleer de hals en de armsgaten onder het jack voor u de positie van het logo kiest.","Confira o decote e as cavas sob a jaqueta antes de escolher a posição do logotipo.","Проверьте вырез и проймы под курткой, прежде чем выбирать место для логотипа."],
  ["Follow the curved back seam into the side panels to check the alignment of the trim.","Volg de gebogen achternaad naar de zijpanden om de biezen te controleren.","Siga a costura curva traseira até as laterais para verificar o alinhamento do acabamento.","Проверьте, как отделка по фигурному шву сзади переходит на боковые вставки."],
  ["Raise your arms and check how the straps sit against the shoulder blades.","Hef uw armen en controleer de bandjes op de schouderbladen.","Levante os braços e confira como as alças se ajustam às costas.","Поднимите руки и проверьте положение бретелей у лопаток."],
  ["Check the hem against the knee on the size your customers wear most often.","Controleer de zoom bij de knie in de meest verkochte maat.","Confira a altura da barra no joelho no tamanho mais vendido.","Проверьте длину до колена на самом популярном размере."],
  ["Seamless knit","Naadloos breisel","Malha sem costura","Бесшовный трикотаж"],
  ["Check how the waistband returns to shape after a bend and how the knit looks under tension.","Controleer het herstel van de tailleband na een buiging en het breisel bij rek.","Confira a recuperação do cós após uma flexão e a aparência da malha esticada.","Проверьте, как пояс восстанавливает форму после наклона и как выглядит трикотаж при растяжении."],
  ["Curved back seam","Gebogen achternaad","Costura curva traseira","Фигурный шов сзади"],
  ["Check the back seam and waistband together when you sit or bend.","Controleer de achternaad en tailleband als u zit of buigt.","Confira a costura traseira e o cós ao sentar ou se inclinar.","Проверьте шов сзади и пояс в положении сидя и при наклоне."],
  ["Use the sample to check the neckline, waistband and hem finish before bulk ordering.","Controleer hals, tailleband en zoom op het proefmodel voor u bestelt.","Confira decote, cós e barra na amostra antes de fechar o pedido.","На образце проверьте вырез, пояс и обработку низа до заказа партии."],
  ["Compare the front and back views with the construction details.","Vergelijk de voor- en achterkant met de afwerkingsdetails.","Compare frente e costas com os detalhes de acabamento.","Сравните вид спереди и сзади с деталями отделки."],
  ["Check the fabric under the lighting and movement conditions your customers expect.","Test de stof bij de beoogde verlichting en beweging.","Avalie o tecido sob a iluminação e nos movimentos previstos.","Проверьте ткань в движении при привычном для покупателей освещении."],
  ["Sample checks","Proefmodel controleren","Verificação da amostra","Проверка образца"],
  ["Check coverage on a sample before making performance claims.","Controleer de dekking van de stof op het proefmodel.","Confira a cobertura do tecido na amostra.","Проверьте плотность ткани на образце."],
  ["Color and construction photos","Kleuren en afwerking","Cores e acabamento","Цвета и детали пошива"],
  ["Confirm stock for the selected color and size mix. Request measurements for each piece before ordering.","Controleer de voorraad per kleur en maat. Vraag de afmetingen van elk kledingstuk op voordat u bestelt.","Confirme o estoque por cor e tamanho. Peça as medidas de cada peça antes de comprar.","Проверьте наличие по цветам и размерам. До заказа запросите замеры каждой вещи."],
  ["Design notes","Ontwerpdetails","Detalhes do modelo","Особенности модели"],
  ["Tank straps","Bandjes van de top","Alças da regata","Бретели топа"],
  ["Capri waistband","Tailleband van de capri","Cós da capri","Пояс капри"],
  ["Jacket zipper","Ritssluiting van het jack","Zíper da jaqueta","Молния куртки"],
  ["Hood trim","Bies van de capuchon","Acabamento do capuz","Отделка капюшона"],
  ["Elastic waistband","Elastische tailleband","Cós elástico","Эластичный пояс"],
  ["Wide-leg hem","Zoom van de wijde broek","Barra da pantalona","Низ широких брюк"],
  ["Back straps","Rugbandjes","Tiras nas costas","Бретели сзади"],
  ["Front cutout","Uitsparing voor","Recorte frontal","Вырез спереди"],
  ["V-waist leggings","Legging met V-taille","Legging com cós em V","Легинсы с V-образным поясом"],
  ["Wholesale 3-Piece Yoga Set with Cropped Jacket | TZ3562-10","Driedelige yogaset met kort jack voor de groothandel | TZ3562-10","Conjunto de yoga com jaqueta curta no atacado | TZ3562-10","Комплект для йоги с укороченной курткой оптом | TZ3562-10"],
  ["Source TZ3562-10 with a cropped zip jacket, tank and full-length leggings. Mix available colors and sizes from 20 sets or request one unbranded sample.","TZ3562-10 met kort ritsjack, top en lange legging. Combineer beschikbare kleuren en maten vanaf 20 sets of vraag een proefset aan.","TZ3562-10 com jaqueta curta, regata e legging longa. Combine cores e tamanhos disponíveis a partir de 20 conjuntos ou peça uma amostra.","TZ3562-10 с короткой курткой, топом и длинными легинсами. От 20 комплектов с выбором доступных цветов и размеров или один образец."],
  ["TZ3562-10 combines a cropped zip jacket, a high-neck tank and full-length leggings. Fine contrast lines follow the jacket hem, tank neckline and curved back seam of the leggings.","TZ3562-10 combineert een kort ritsjack, een hooggesloten top en een lange legging. Smalle biezen volgen de zoom, de hals en de gebogen achternaad.","O TZ3562-10 combina jaqueta curta com zíper, regata de gola alta e legging longa. Filetes contrastantes acompanham a barra, o decote e a costura curva nas costas da legging.","В TZ3562-10 входят короткая куртка на молнии, закрытый топ и длинные легинсы. Контрастные линии подчёркивают низ куртки, вырез топа и фигурный шов легинсов сзади."],
  ["Cropped jacket, tank and leggings","Kort jack, top en legging","Jaqueta curta, regata e legging","Короткая куртка, топ и легинсы"],
  ["What counts as one set of TZ3562-10?","Wat telt als één set TZ3562-10?","O que conta como um conjunto TZ3562-10?","Что считается одним комплектом TZ3562-10?"],
  ["One jacket, one tank and one pair of leggings make a complete set. A 20-set order includes 20 of each garment. List your preferred sizes for each piece if the top and bottom need to fit differently.","Eén jack, één top en één legging vormen een set. Bij 20 sets krijgt u 20 van elk. Geef per kledingstuk de gewenste maat door als die verschilt.","Um conjunto inclui jaqueta, regata e legging. Em 20 conjuntos, são 20 de cada peça. Informe os tamanhos desejados por peça se precisar de ajustes diferentes.","В комплекте куртка, топ и легинсы. В партии из 20 комплектов по 20 изделий каждого вида. Если для верха и низа нужны разные размеры, укажите их по отдельности."],
  ["How should I check the two top layers?","Hoe controleer ik de twee bovenlagen?","Como avaliar as duas peças de cima?","Как проверить посадку двух верхних слоёв?"],
  ["Try the jacket over the tank, first open and then zipped. Raise both arms to check the overlap at the waist. Compare the tank and jacket colors in daylight before approving the sample.","Pas het jack open en dicht over de top. Hef uw armen om de overlap bij de taille te controleren. Vergelijk de kleuren bij daglicht.","Vista a jaqueta aberta e fechada sobre a regata. Levante os braços para avaliar a sobreposição na cintura e compare as cores à luz do dia.","Примерьте куртку поверх топа с открытой и закрытой молнией. Поднимите руки и проверьте длину на талии. Сравните цвета при дневном свете."],
  ["Wholesale Racerback Tank & Knee-Length Capri Set | TZ7655-7","Sporttop met racerback en knielange capri | TZ7655-7","Regata nadador e capri até o joelho no atacado | TZ7655-7","Майка-борцовка и капри до колена оптом | TZ7655-7"],
  ["Compare five colors of TZ7655-7, a seamless V-neck tank and knee-length leggings set in S–XL. Ask for one sample or a wholesale quote for 20 sets.","Bekijk vijf kleuren van TZ7655-7 met een naadloze V-halstop en capri, S–XL. Vraag een proefset of een prijs voor 20 sets aan.","Veja as cinco cores do TZ7655-7 com regata em V e legging até o joelho, S a XL. Peça uma amostra ou cotação para 20 conjuntos.","Пять цветов TZ7655-7 с майкой с V-образным вырезом и капри, S–XL. Закажите образец или запросите оптовую цену на 20 комплектов."],
  ["TZ7655-7 pairs a V-neck racerback tank with high-waist capri leggings. The hem sits around the knee. The back view shows the narrow racerback and the gathered center seam on the leggings.","TZ7655-7 combineert een V-halstop met racerback en een hoge capri tot de knie. Op de achterzijde ziet u de smalle racerback en de gerimpelde middennaad.","O TZ7655-7 combina regata nadador com decote em V e legging de cintura alta até o joelho. A vista traseira mostra as alças estreitas e o franzido central da legging.","TZ7655-7 сочетает майку-борцовку с V-образным вырезом и капри с высокой посадкой до колена. Сзади видны узкая спинка и сборка по центральному шву легинсов."],
  ["Racerback tank and knee-length capris","Racerbacktop en knielange capri","Regata nadador e capri até o joelho","Майка-борцовка и капри до колена"],
  ["Which length is included in TZ7655-7?","Welke lengte hoort bij TZ7655-7?","Qual comprimento faz parte do TZ7655-7?","Какая длина входит в TZ7655-7?"],
  ["The set includes the V-neck tank and knee-length leggings. The shorts and longer leggings in the series photo are separate options. Use TZ7655-7 in your request to specify the capri version.","Bij deze set horen de V-halstop en knielange legging. De short en langere legging zijn andere modellen. Vermeld TZ7655-7 voor de capri.","O conjunto inclui a regata em V e a legging até o joelho. O short e a legging longa da coleção são outros modelos. Indique TZ7655-7 para a capri.","В комплекте майка и капри до колена. Шорты и длинные легинсы на общем фото — другие модели. Для капри укажите TZ7655-7."],
  ["How do I check where the hem will sit?","Hoe bepaal ik waar de zoom valt?","Como verificar a altura da barra?","Как проверить длину капри?"],
  ["Ask for the inseam in your sample size. Measure from the crotch to the inside hem on a pair you already sell, then compare the two measurements. Try bending the knee to check the cuff position.","Vraag de binnenbeenlengte in de proefmaat. Meet bij een eigen legging van het kruis tot de zoom. Vergelijk de lengtes en buig de knie om de zoom te controleren.","Peça a medida interna da perna no tamanho da amostra. Meça do gancho à barra de uma peça que já vende. Compare e dobre o joelho para verificar onde a barra fica.","Запросите длину шагового шва для нужного размера. Сравните с замером своей модели от пахового шва до низа. Согните колено и проверьте положение края."],
  ["Wholesale Racerback Tank & Tennis Skort Set | TZ2134-2","Tennisset met racerbacktop en broekrok | TZ2134-2","Conjunto de regata nadador e saia-short de tênis | TZ2134-2","Майка-борцовка и теннисная юбка-шорты оптом | TZ2134-2"],
  ["TZ2134-2 pairs a contrast-trim racerback tank with a tennis skort with inner shorts. Compare five colors, S–XL. Request one sample or a 20-set quote.","Bekijk TZ2134-2 met racerbacktop en tennisrok met binnenshort. Vijf kleuren, S–XL. Vraag één proefset of een offerte voor 20 sets aan.","TZ2134-2 com regata nadador e saia de tênis com short interno. Cinco cores, S a XL. Peça uma amostra ou cotação para 20 conjuntos.","TZ2134-2 с майкой и теннисной юбкой со встроенными шортами. Пять цветов, S–XL. Запросите образец или цену на 20 комплектов."],
  ["TZ2134-2 includes a fitted racerback tank and a flared tennis skort with built-in shorts. Contrast binding traces the neckline and armholes, with a matching diagonal accent at the waist.","TZ2134-2 bestaat uit een aansluitende racerbacktop en een uitlopende tennisrok met binnenshort. Contrasterende biezen langs hals en armsgaten komen terug bij de taille.","O TZ2134-2 combina regata nadador ajustada e saia de tênis evasê com short interno. O viés do decote e das cavas combina com o detalhe diagonal na cintura.","В комплекте TZ2134-2 облегающая майка-борцовка и расклешённая теннисная юбка со встроенными шортами. Окантовка горловины и пройм сочетается с диагональной отделкой пояса."],
  ["Racerback tank and tennis skort","Racerbacktop en tennisrok met binnenshort","Regata nadador e saia-short de tênis","Майка-борцовка и теннисная юбка-шорты"],
  ["Is TZ2134-2 a tennis dress or a two-piece set?","Is TZ2134-2 een tennisjurk of een tweedelige set?","O TZ2134-2 é um vestido ou um conjunto de duas peças?","TZ2134-2 — платье или комплект из двух вещей?"],
  ["The tank and skort are separate garments. The shorts are part of the skort. A different sports bra shown in the series photo is sold separately.","De top en rok zijn twee losse kledingstukken. Het binnenshort hoort bij de rok. De sportbeha op de seriefoto is een ander artikel.","A regata e a saia são peças separadas. O short faz parte da saia. O top esportivo da foto da coleção é vendido à parte.","Майка и юбка — отдельные вещи. Шорты вшиты в юбку. Спортивный бра на общем фото в комплект не входит."],
  ["What should I check on a court sample?","Waar let ik op bij een proefset op de baan?","O que testar na amostra em quadra?","Что проверить при примерке на корте?"],
  ["Reach overhead to check the tank armholes, then take a side step to test the inner shorts. If ball storage matters, check the pocket opening and depth with a tennis ball on the sample.","Strek uw armen om de armsgaten te controleren en stap opzij om het binnenshort te testen. Controleer de zakopening en diepte met een tennisbal.","Levante os braços para avaliar as cavas e dê um passo lateral para testar o short interno. Confira a abertura e a profundidade do bolso com uma bola de tênis.","Поднимите руки и проверьте проймы. Сделайте шаг в сторону, чтобы оценить посадку шорт. Проверьте размер и глубину кармана теннисным мячом."],
  ["Wholesale 3/4 Sleeve Crop Top & Capri Leggings Set | TZ8455-12","Korte top met driekwartmouwen en capri | TZ8455-12","Conjunto de blusa cropped manga 3/4 e capri | TZ8455-12","Короткий топ с рукавом 3/4 и капри оптом | TZ8455-12"],
  ["TZ8455-12 combines a three-quarter sleeve crop top and brushed high-waist capris. Compare six colors and request one sample or a quote for 20 sets.","TZ8455-12 met korte top met driekwartmouwen en hoge capri van geruwde stof. Zes kleuren. Vraag één proefset of een prijs voor 20 sets aan.","TZ8455-12 com blusa cropped de manga 3/4 e capri de cintura alta em tecido escovado. Seis cores. Solicite uma amostra ou cotação de 20 conjuntos.","TZ8455-12 с укороченным топом с рукавом 3/4 и капри с высокой посадкой. Шесть цветов. Запросите образец или цену на 20 комплектов."],
  ["TZ8455-12 pairs a crew-neck crop top with high-waist capri leggings in brushed fabric. The sleeves extend past the elbow and the leggings finish below the knee.","TZ8455-12 combineert een korte top met ronde hals en een hoge capri van geruwde stof. De mouwen vallen over de elleboog en de pijpen tot onder de knie.","O TZ8455-12 combina blusa cropped de gola redonda e capri de cintura alta em tecido escovado. As mangas passam do cotovelo e a calça termina abaixo do joelho.","В комплекте TZ8455-12 короткий топ с круглым вырезом и капри с высокой посадкой из ткани с начёсом. Рукава закрывают локоть, штанины заканчиваются ниже колена."],
  ["Three-quarter sleeve top and capris","Top met driekwartmouwen en capri","Blusa manga 3/4 e capri","Топ с рукавом 3/4 и капри"],
  ["Which bottoms come with TZ8455-12?","Welke broek hoort bij TZ8455-12?","Qual calça acompanha o TZ8455-12?","Какой низ входит в TZ8455-12?"],
  ["The set includes fitted capri leggings. The shorts and wide-leg pants in the collection image are other styles. Specify TZ8455-12 when requesting a sample.","De set bevat een aansluitende capri. De short en wijde broek op de collectiefoto zijn andere modellen. Vermeld TZ8455-12 bij uw aanvraag.","O conjunto inclui a capri justa. O short e a pantalona da foto são outros modelos. Informe TZ8455-12 ao pedir a amostra.","В комплекте облегающие капри. Шорты и широкие брюки на фото коллекции — другие модели. Для образца укажите TZ8455-12."],
  ["How do I compare sleeve and leg length?","Hoe vergelijk ik mouwlengte en pijplengte?","Como comparar o comprimento da manga e da perna?","Как сравнить длину рукавов и штанин?"],
  ["Ask for sleeve length and inseam in the same size. On the sample, bend the elbow and knee and see where each hem rests. Check the gap between the top and waistband with arms raised.","Vraag mouwlengte en binnenbeenlengte in dezelfde maat. Buig elleboog en knie en kijk waar de zomen vallen. Controleer de afstand tussen top en tailleband met de armen omhoog.","Peça o comprimento da manga e a medida interna da perna no mesmo tamanho. Dobre o cotovelo e o joelho e veja onde as barras ficam. Levante os braços para conferir o espaço entre blusa e cós.","Запросите длину рукава и шагового шва для одного размера. Согните локоть и колено, проверьте положение краёв. Поднимите руки и оцените расстояние между топом и поясом."],
  ["Wholesale 3-Piece Capri Set with Zip Jacket | TZ2578-15","Driedelige capriset met ritsjack | TZ2578-15","Conjunto de três peças com capri e jaqueta | TZ2578-15","Тройка с капри и курткой на молнии оптом | TZ2578-15"],
  ["TZ2578-15 includes a cropped zip jacket, strappy tank and striped capris in S–XL. Compare four colors and request a sample or a quote for 20 complete sets.","TZ2578-15 met kort ritsjack, top en gestreepte capri, S–XL. Vergelijk vier kleuren en vraag een proefmodel of een offerte voor 20 sets aan.","TZ2578-15 com jaqueta cropped, regata de alças e capri listrada, S a XL. Quatro cores. Peça uma amostra ou cotação para 20 conjuntos.","TZ2578-15 с короткой курткой, топом и капри с лампасами, S–XL. Четыре цвета. Запросите образец или цену на 20 комплектов."],
  ["TZ2578-15 includes a cropped zip jacket, a strappy tank and below-knee capris. The tank has crossed straps at the back. Two contrasting stripes run down each leg.","TZ2578-15 bevat een kort ritsjack, een top met gekruiste bandjes op de rug en een capri tot onder de knie. Elke pijp heeft twee contrasterende strepen.","O TZ2578-15 inclui jaqueta cropped com zíper, regata de alças cruzadas nas costas e capri abaixo do joelho. Duas listras contrastantes acompanham cada perna.","В TZ2578-15 входят укороченная куртка на молнии, топ с перекрёстными бретелями на спине и капри ниже колена. По бокам идут двойные контрастные полосы."],
  ["Cropped jacket, tank and striped capris","Kort jack, top en capri met zijstrepen","Jaqueta curta, regata e capri com listras","Куртка, топ и капри с лампасами"],
  ["Does the 20-set minimum include all three pieces?","Omvatten de 20 sets alle drie de kledingstukken?","Os 20 conjuntos incluem as três peças?","В каждую из 20 троек входят все три вещи?"],
  ["Yes. One TZ2578-15 set includes one jacket, one tank and one pair of capris. At 20 sets, you receive 20 of each piece. Confirm the size breakdown for each garment before ordering.","Ja. Eén TZ2578-15 bestaat uit een jack, top en capri. Bij 20 sets ontvangt u van elk 20 stuks. Controleer de maten per kledingstuk voor u bestelt.","Sim. Cada TZ2578-15 inclui uma jaqueta, uma regata e uma capri. São 20 de cada peça. Confirme os tamanhos por peça antes de fechar o pedido.","Да. В TZ2578-15 входят куртка, топ и капри. В партии из 20 комплектов по 20 изделий каждого вида. Уточните размеры для каждой вещи до заказа."],
  ["How do I confirm the trim colors?","Hoe controleer ik de kleuren van de biezen?","Como confirmar as cores dos acabamentos?","Как уточнить цвета отделки?"],
  ["Choose a base color and ask for a photo of all three pieces together. Compare the binding on the tank with both side stripes on the capris, then check how the jacket sits over the straps.","Kies de basiskleur en vraag een foto van de drie stukken samen. Vergelijk de biezen van de top met beide strepen op de capri en pas het jack over de bandjes.","Escolha a cor de base e peça uma foto das três peças juntas. Compare o viés da regata com as listras da capri e veja como a jaqueta veste sobre as alças.","Выберите основной цвет и запросите фото всех трёх вещей вместе. Сравните окантовку топа с лампасами капри и проверьте, как куртка сидит поверх бретелей."],
  ["Wholesale Zip Hoodie & Wide-Leg Sweatpants Set | TZ3005-2","Hoodie met rits en wijde joggingbroek | TZ3005-2","Conjunto de moletom com capuz e pantalona | TZ3005-2","Толстовка на молнии и широкие брюки оптом | TZ3005-2"],
  ["Compare TZ3005-2 in five colors, S–XL. The cropped zip hoodie and wide-leg sweatpants use 83% cotton and 17% polyester. Ask for a sample or a 20-set quote.","TZ3005-2 in vijf kleuren, S–XL. Het korte vest en de wijde broek zijn van 83% katoen en 17% polyester. Vraag één proefset of een offerte voor 20 sets aan.","TZ3005-2 em cinco cores, S a XL. Jaqueta e calça ampla em 83% algodão e 17% poliéster. Peça uma amostra ou cotação para 20 conjuntos.","TZ3005-2 в пяти цветах, S–XL. Толстовка и широкие брюки из 83% хлопка и 17% полиэстера. Запросите образец или цену на 20 комплектов."],
  ["TZ3005-2 pairs a cropped zip hoodie with wide-leg sweatpants. Twin stripes run along the sleeves and pant legs. The inner top shown under the open hoodie is sold separately.","TZ3005-2 combineert een korte hoodie met rits en een wijde joggingbroek. Dubbele strepen lopen langs de mouwen en pijpen. De top onder het vest hoort er niet bij.","O TZ3005-2 combina jaqueta cropped com zíper e capuz e calça ampla. Há listras duplas nas mangas e pernas. O top usado por baixo é vendido à parte.","В комплекте TZ3005-2 укороченная толстовка с капюшоном на молнии и широкие брюки. На рукавах и штанинах двойные полосы. Топ под толстовкой продаётся отдельно."],
  ["Zip hoodie and wide-leg sweatpants","Hoodie met rits en wijde joggingbroek","Jaqueta com capuz e calça ampla","Толстовка с капюшоном и широкие брюки"],
  ["Do the hoodie and pants use the same fabric?","Hebben het vest en de broek dezelfde stof?","A jaqueta e a calça usam o mesmo tecido?","Одинаковая ли ткань у толстовки и брюк?"],
  ["Both garments use French terry with 83% cotton and 17% polyester. Compare the two pieces side by side in daylight to check the shade and contrast stripes on your sample.","Beide stukken zijn van French terry met 83% katoen en 17% polyester. Vergelijk de tint en strepen van het proefmodel bij daglicht.","As duas peças usam moletinho de 83% algodão e 17% poliéster. Compare as cores e as listras das amostras à luz do dia.","Оба изделия выполнены из петельчатого трикотажа, 83% хлопка и 17% полиэстера. Сравните оттенок и полосы при дневном свете."],
  ["How should I check the pant length?","Hoe controleer ik de broeklengte?","Como conferir o comprimento da calça?","Как проверить длину брюк?"],
  ["Measure from the top of the waistband to the hem along the outside seam. Compare that length with the sample worn over the intended shoes. Ask for the relaxed waist measurement as well.","Meet vanaf de bovenkant van de tailleband tot de zoom langs de buitennaad. Pas de broek met de gewenste schoenen. Vraag ook naar de taillemaat zonder rek.","Meça do topo do cós até a barra pela lateral. Prove a peça com o calçado desejado e peça também a medida do cós sem esticar.","Измерьте длину по внешнему шву от верха пояса до низа. Примерьте брюки с выбранной обувью. Запросите также ширину пояса без растяжения."],
  ["Wholesale Cutout Sports Bra & V-Waist Leggings | LD2681-Set","Sportbeha met uitsparing en legging met V-taille | LD2681-Set","Top com recorte e legging com cós em V | LD2681-Set","Бра с вырезом и легинсы с V-образным поясом | LD2681-Set"],
  ["LD2681-Set includes an open-back sports bra and V-waist leggings in three colors, S–XL. Request a sample or mix 20 sets across available colors and sizes.","LD2681-Set met open sportbeha en legging met V-taille in drie kleuren, S–XL. Vraag één proefset aan of combineer 20 sets uit de beschikbare kleuren en maten.","LD2681-Set com top de costas abertas e legging com cós em V. Três cores, S a XL. Peça uma amostra ou combine 20 conjuntos disponíveis.","LD2681-Set с бра с открытой спиной и легинсами с V-образным поясом. Три цвета, S–XL. Закажите образец или 20 комплектов в доступных цветах и размерах."],
  ["LD2681-Set combines a sports bra with a small front cutout and open back with full-length leggings. The layered waistband forms a shallow V at the front.","LD2681-Set combineert een sportbeha met een kleine uitsparing voor en open rug met een lange legging. De gelaagde tailleband vormt vooraan een ondiepe V.","O LD2681-Set combina top com pequeno recorte frontal e costas abertas com legging longa. O cós sobreposto forma um V suave na frente.","LD2681-Set включает спортивный бра с небольшим вырезом спереди и открытой спиной и длинные легинсы. Спереди многослойный пояс образует неглубокую букву V."],
  ["Cutout sports bra and V-waist leggings","Sportbeha met uitsparing en legging met V-taille","Top com recorte e legging com cós em V","Бра с вырезом и легинсы с V-образным поясом"],
  ["How is the back of the sports bra constructed?","Hoe ziet de rug van de sportbeha eruit?","Como é a parte de trás do top?","Как устроена спинка бра?"],
  ["The bra leaves the upper back open. A narrow horizontal strap sits above the wider lower band. Ask for an inside view to confirm padding and lining before ordering.","De bovenrug is open. Een smal horizontaal bandje zit boven de brede onderband. Vraag een foto van de binnenkant voor informatie over cups en voering.","As costas ficam abertas. Uma tira horizontal estreita passa acima da faixa larga. Peça uma foto interna para conferir bojo e forro antes do pedido.","Верх спины открыт. Над широким нижним поясом проходит тонкая горизонтальная бретель. Запросите фото изнутри, чтобы уточнить наличие чашек и подкладки."],
  ["What should I test on the V-waist sample?","Hoe controleer ik de V-taille?","Como testar o cós em V?","Как проверить V-образный пояс?"],
  ["Check that the V sits in the center when standing and after a squat. Try the bra during a forward reach to assess coverage. For Pale Yellow, check both pieces under your selling-floor lighting.","Controleer of de V na een kniebuiging in het midden blijft. Reik naar voren om de bedekking van de beha te beoordelen. Bekijk Pale Yellow onder winkellicht.","Confira se o V fica centralizado em pé e depois de um agachamento. Estenda os braços para avaliar a cobertura do top. Teste Pale Yellow sob a iluminação da loja.","Проверьте, остаётся ли V-образный пояс по центру после приседания. Оцените посадку бра при наклоне. Цвет Pale Yellow проверьте при освещении магазина."],
];
const revisedCopy = new Map(['nl', 'pt-br', 'ru'].map((locale, i) =>
  [locale, new Map([...dictionaries.get(locale), ...updates.map(row => [row[0], row[i + 1]])])]
));

// Size labels and color references keep their catalog spelling across languages.
const buyerFacts = [
  [
    "Color references",
    "Kleurvoorbeelden",
    "Referências de cor",
    "Цвета для сверки"
  ],
  [
    "20 pieces per style",
    "20 stuks per model",
    "20 peças por modelo",
    "20 штук одной модели"
  ],
  [
    "1 unbranded piece",
    "1 stuk zonder logo",
    "1 peça sem marca",
    "1 изделие без логотипа"
  ],
  [
    "20 sets per style",
    "20 sets per model",
    "20 conjuntos por modelo",
    "20 комплектов одной модели"
  ],
  [
    "Unbranded MOQ",
    "Minimum zonder logo",
    "Mínimo sem marca",
    "Минимум без логотипа"
  ],
  [
    "Sample",
    "Proefmodel",
    "Amostra",
    "Образец"
  ],
  [
    "Sizes",
    "Maten",
    "Tamanhos",
    "Размеры"
  ],
  [
    "Style code",
    "Modelcode",
    "Código do modelo",
    "Артикул"
  ],
  [
    "Fabric",
    "Stof",
    "Tecido",
    "Ткань"
  ],
  [
    "Buyer FAQ",
    "Vragen van inkopers",
    "Perguntas de compradores",
    "Вопросы покупателей"
  ],
  [
    "Can I mix colors and sizes?",
    "Kan ik kleuren en maten combineren?",
    "Posso misturar cores e tamanhos?",
    "Можно ли сочетать разные цвета и размеры?"
  ],
  [
    "Yes. The minimum is 20 complete sets of one style. Mix available colors and sizes across that total. We check the combinations before quoting.",
    "Ja. Het minimum is 20 complete sets van één model. U kunt beschikbare kleuren en maten combineren. We controleren uw verdeling vóór de offerte.",
    "Sim. O mínimo é de 20 conjuntos completos do mesmo modelo. Combine as cores e os tamanhos disponíveis. Conferimos a grade antes do orçamento.",
    "Да. Минимум — 20 полных комплектов одной модели. Можно сочетать доступные цвета и размеры. Перед расчётом цены мы проверим наличие."
  ],
  [
    "Yes. The minimum is 20 pieces of one style. Mix available colors and sizes across that total. We check the combinations before quoting.",
    "Ja. Het minimum is 20 stuks van één model. U kunt beschikbare kleuren en maten combineren. We controleren uw verdeling vóór de offerte.",
    "Sim. O mínimo é de 20 peças do mesmo modelo. Combine as cores e os tamanhos disponíveis. Conferimos a grade antes do orçamento.",
    "Да. Минимум — 20 изделий одной модели. Можно сочетать доступные цвета и размеры. Перед расчётом цены мы проверим наличие."
  ],
  [
    "How do I compare a sample with a bulk order?",
    "Hoe vergelijk ik een proefmodel met een grotere bestelling?",
    "Como comparar uma amostra com um pedido em quantidade?",
    "Как сравнить стоимость образца и партии?"
  ],
  [
    "Request one unbranded set and list the quantities you want quoted separately. Include the destination and postal code for a sample shipping quote.",
    "Vraag één set zonder logo aan en geef de aantallen op waarvoor u aparte prijzen wilt. Vermeld de bestemming en postcode voor de verzendkosten van het proefmodel.",
    "Peça um conjunto sem marca e informe as quantidades para orçamentos separados. Inclua o destino e o CEP para calcular o frete da amostra.",
    "Запросите один комплект без логотипа и перечислите объёмы партий для отдельного расчёта. Укажите пункт назначения и индекс для расчёта доставки образца."
  ],
  [
    "Request one unbranded piece and list the quantities you want quoted separately. Include the destination and postal code for a sample shipping quote.",
    "Vraag één stuk zonder logo aan en geef de aantallen op waarvoor u aparte prijzen wilt. Vermeld de bestemming en postcode voor de verzendkosten van het proefmodel.",
    "Peça uma peça sem marca e informe as quantidades para orçamentos separados. Inclua o destino e o CEP para calcular o frete da amostra.",
    "Запросите одно изделие без логотипа и перечислите объёмы партий для отдельного расчёта. Укажите пункт назначения и индекс для расчёта доставки образца."
  ],
  [
    "Does the stock minimum cover branding?",
    "Geldt het voorraadminimum ook voor eigen branding?",
    "O mínimo de pronta entrega vale para personalização?",
    "Действует ли этот минимум для нанесения логотипа?"
  ],
  [
    "Logo, label and packaging costs, minimums and lead times depend on the method. Send the artwork and placement for a separate quote.",
    "Kosten, minimale aantallen en levertijden voor logo’s, labels en verpakking hangen af van de techniek. Stuur uw ontwerp en de gewenste plaatsing voor een aparte offerte.",
    "Custos, mínimos e prazos de logotipo, etiquetas e embalagem dependem do método. Envie a arte e indique a posição para um orçamento separado.",
    "Стоимость, минимальная партия и сроки для логотипа, этикеток и упаковки зависят от технологии. Пришлите макет и укажите место нанесения для отдельного расчёта."
  ],
  [
    "Confirm the selected shade, garment measurements and fabric label on the sample. Stock and dispatch depend on the requested size and color mix.",
    "Controleer op het proefmodel de kleur, afmetingen en het samenstellingsetiket. Beschikbaarheid en verzending hangen af van de gekozen maten en kleuren.",
    "Confira a cor, as medidas e a etiqueta de composição na amostra. A disponibilidade e o envio dependem da grade de cores e tamanhos.",
    "Сверьте оттенок, мерки и состав на этикетке образца. Наличие и отправка зависят от выбранных цветов и размеров."
  ],
  [
    "Send your color and size breakdown for a stock check. We confirm dispatch separately from transit time.",
    "Stuur de verdeling per kleur en maat voor een voorraadcontrole. We bevestigen de verzenddatum apart van de transportduur.",
    "Envie a grade por cor e tamanho para conferirmos o estoque. Confirmamos o despacho separadamente do prazo de transporte.",
    "Пришлите разбивку по цветам и размерам для проверки наличия. Срок отправки и время в пути уточняются отдельно."
  ],
  [
    "A relaxed half-zip sweatshirt with a high collar, dropped shoulders and an adjustable drawcord at the hem.",
    "Een ruimvallende sweater met halve rits, hoge kraag, afhangende schouders en verstelbaar trekkoord in de zoom.",
    "Moletom de modelagem solta com meio zíper, gola alta, ombros caídos e cordão ajustável na barra.",
    "Свободная толстовка с короткой молнией, высоким воротником, спущенной линией плеча и утяжкой по низу."
  ],
  [
    "FWT3619 navy half-zip sweatshirt with a stand collar and dropped shoulders",
    "Donkerblauwe sweater FWT3619 met halve rits, opstaande kraag en afhangende schouders",
    "Moletom azul-marinho FWT3619 com meio zíper, gola alta e ombros caídos",
    "Тёмно-синяя толстовка FWT3619 с короткой молнией, воротником-стойкой и спущенной линией плеча"
  ]
];
// Reviewed product summaries and style-specific buyer questions, in the same locale order.
const styleNotes = [
  [
    "Compare the bright blue front and muted red back of 5296 low-rise seamless gym shorts. Check the ribbed waistband and request a sample for a rise and inseam check.",
    "Bekijk de blauwe voorkant en de gedempt rode achterkant van de naadloze sportshort 5296 met lage taille. Vraag een proefmodel aan om de tailleband en binnenbeenlengte te meten.",
    "Compare a frente azul e as costas em vermelho suave do short sem costura 5296 de cintura baixa. Peça uma amostra para medir o gancho e a entreperna.",
    "Сравните вид спереди в синем цвете и сзади в приглушённом красном у бесшовных шорт 5296 с низкой посадкой. Запросите образец для проверки посадки и длины по шаговому шву."
  ],
  [
    "How does 5296 differ from the 2301 biker shorts?",
    "Wat is het verschil tussen 5296 en de bikershort 2301?",
    "Qual é a diferença entre o short 5296 e a bermuda ciclista 2301?",
    "Чем шорты 5296 отличаются от велосипедок 2301?"
  ],
  [
    "5296 has a low rise and a short fitted leg. Style 2301 has a high waist. For a fair comparison, measure both samples in the same size from the crotch to the top of the front waistband.",
    "5296 heeft een lage taille en korte, aansluitende pijpen. Model 2301 heeft een hoge taille. Meet bij beide proefmodellen in dezelfde maat van het kruis tot de bovenkant van de tailleband aan de voorkant.",
    "O 5296 tem cintura baixa e pernas curtas e justas. O 2301 tem cintura alta. Compare amostras do mesmo tamanho medindo do gancho até a borda superior do cós na frente.",
    "У 5296 низкая посадка и короткие облегающие штанины, у 2301 высокая талия. Возьмите образцы одного размера и измерьте расстояние от пахового шва до верхнего края пояса спереди."
  ],
  [
    "high-waist biker shorts 2301",
    "bikershort 2301 met hoge taille",
    "bermuda ciclista 2301 de cintura alta",
    "велосипедки 2301 с высокой талией"
  ],
  [
    "Wholesale half-zip sweatshirt FWT3619 in 95% polyester and 5% elastane. Compare five colors in S–XL and request one unbranded sample before ordering 20 pieces.",
    "Sweater FWT3619 met halve rits, 95% polyester en 5% elastaan. Vergelijk vijf kleuren in S–XL en vraag een proefmodel zonder logo aan voor uw bestelling van 20 stuks.",
    "Moletom FWT3619 com meio zíper, 95% poliéster e 5% elastano. Compare cinco cores nos tamanhos S a XL e peça uma amostra sem logo antes de comprar 20 peças.",
    "Свитшот FWT3619 с короткой молнией, 95% полиэстера и 5% эластана. Сравните пять цветов и размеры S–XL, запросите образец без логотипа перед заказом от 20 штук."
  ],
  [
    "Does FWT3619 include the pants shown in navy?",
    "Hoort de donkerblauwe broek bij FWT3619?",
    "A calça azul-marinho da foto faz parte do modelo FWT3619?",
    "Входят ли тёмно-синие брюки на фото в заказ FWT3619?"
  ],
  [
    "No. FWT3619 is the sweatshirt alone. The 20-piece minimum counts sweatshirts. For a coordinated outfit, ask for a separate pants quote and compare both fabrics in daylight.",
    "Nee. FWT3619 is alleen de sweater. Het minimum is 20 sweaters. Vraag voor een bijpassende broek een aparte offerte en vergelijk de stoffen bij daglicht.",
    "Não. FWT3619 é apenas o moletom. O mínimo é de 20 blusas. Peça uma cotação separada da calça e compare os dois tecidos à luz do dia.",
    "Нет. FWT3619 — только свитшот. Минимальная партия составляет 20 свитшотов. Запросите отдельную цену на брюки и сравните ткани при дневном свете."
  ],
  [
    "The adjustable hem lets you compare a straight fit with a gathered silhouette on the same sample.",
    "Met het trekkoord in de zoom kunt u op hetzelfde proefmodel een rechte en een gerimpelde pasvorm vergelijken.",
    "O cordão permite comparar a barra solta e a barra franzida na mesma amostra.",
    "Утяжка по низу позволяет сравнить прямой и присборенный силуэты на одном образце."
  ],
  [
    "B3086 is a strappy polka-dot sports bra sold separately in S–XL. Compare four colorways and check which three are also offered with capri leggings.",
    "De sportbeha B3086 met stippen en smalle bandjes is los verkrijgbaar in S–XL. Vergelijk de vier kleuren en bekijk welke drie ook bij de caprilegging passen.",
    "O top de alças finas com estampa de poá B3086 é vendido avulso em S a XL. Compare as quatro cores e veja quais três também fazem parte do conjunto com legging capri.",
    "Спортивный топ B3086 в горошек на тонких бретелях продаётся отдельно в размерах S–XL. Сравните четыре расцветки и узнайте, какие три есть в комплекте с капри."
  ],
  [
    "Which B3086 print is listed only for the bra?",
    "Welke print staat alleen bij de losse sportbeha B3086?",
    "Qual estampa do B3086 aparece apenas no top avulso?",
    "Какая расцветка B3086 указана только для отдельного топа?"
  ],
  [
    "White with black dots is listed for the bra only. For the B3086+K7013 capri set, choose a brown, navy or black ground with white dots and confirm stock by size.",
    "Wit met zwarte stippen staat alleen bij de losse sportbeha. Kies voor de capriset B3086+K7013 bruin, donkerblauw of zwart met witte stippen en laat de voorraad per maat controleren.",
    "O branco com poás pretos consta apenas no top avulso. Para o conjunto B3086+K7013, escolha marrom, azul-marinho ou preto com poás brancos e confirme o estoque por tamanho.",
    "Белый вариант в чёрный горошек указан только для топа. Для комплекта B3086+K7013 выберите коричневый, тёмно-синий или чёрный фон в белый горошек и уточните наличие по размерам."
  ],
  [
    "Wholesale B3086+K7013 pairs a cross-back polka-dot bra with high-waist capri leggings. Compare three prints in S–XL and request a full two-piece sample.",
    "B3086+K7013 combineert een gestipte sportbeha met gekruiste bandjes en een hoge caprilegging. Vergelijk drie kleuren in S–XL en vraag een complete proefset aan.",
    "B3086+K7013 combina top de poá com alças cruzadas e legging capri de cintura alta. Compare três cores de S a XL e peça uma amostra com as duas peças.",
    "В комплект B3086+K7013 входят топ в горошек с перекрёстными бретелями и капри с высокой талией. Сравните три расцветки в размерах S–XL и запросите образец комплекта."
  ],
  [
    "What counts as one B3086+K7013 set?",
    "Wat telt als één set B3086+K7013?",
    "O que conta como um conjunto B3086+K7013?",
    "Что входит в один комплект B3086+K7013?"
  ],
  [
    "One set includes one B3086 sports bra and one pair of K7013 capri leggings. The 20-set minimum covers 20 bras and 20 pairs of capris. For bras alone, quote B3086 by the piece.",
    "Elke set bevat één B3086 sportbeha en één K7013 caprilegging. Het minimum van 20 sets bestaat uit 20 sportbeha’s en 20 caprileggings. Vraag voor alleen de sportbeha de stukprijs van B3086 aan.",
    "Cada conjunto inclui um top B3086 e uma legging capri K7013. O mínimo de 20 conjuntos equivale a 20 tops e 20 leggings. Para comprar só o top, peça o preço por peça do B3086.",
    "В комплекте один топ B3086 и одни капри K7013. Минимальная партия из 20 комплектов включает 20 топов и 20 пар капри. Для заказа только топов запросите цену за штуку по артикулу B3086."
  ],
  [
    "Wholesale sm2606-bra has a contrast V-neck and wide straps. Compare green and black in S–XL, review the fabric and order one bra to sample the fit.",
    "Sportbeha sm2606-bra met contrasterende V-hals en brede bandjes. Vergelijk groen en zwart in S–XL en vraag één proefmodel aan om de pasvorm te beoordelen.",
    "Top sm2606-bra com decote V contrastante e alças largas. Compare verde e preto de S a XL e peça uma amostra para conferir o ajuste.",
    "Спортивный топ sm2606-bra с контрастным V-образным вырезом и широкими бретелями. Сравните зелёный и чёрный в размерах S–XL и запросите образец для примерки."
  ],
  [
    "How should I check the contrast trim on sm2606-bra?",
    "Hoe controleer ik de contrasterende bies van sm2606-bra?",
    "Como conferir o acabamento contrastante do sm2606-bra?",
    "Как проверить контрастную окантовку sm2606-bra?"
  ],
  [
    "Compare the binding width on both sides of the V and around the armholes. Stretch the band gently, then check that the trim lies flat again. Request the bra by the piece.",
    "Vergelijk de breedte van de bies aan beide kanten van de V en rond de armsgaten. Rek de band voorzichtig uit en kijk of de bies weer vlak ligt. Vraag de sportbeha per stuk aan.",
    "Compare a largura do viés nos dois lados do V e nas cavas. Estique a faixa de leve e veja se o acabamento volta a ficar plano. Solicite o top por unidade.",
    "Сравните ширину окантовки по обеим сторонам выреза и вдоль пройм. Слегка растяните нижнюю ленту и проверьте, расправилась ли окантовка. Заказывайте топ поштучно."
  ],
  [
    "TZ5529-19 pairs a cropped halter tank with full-length wide-leg yoga pants. Compare six color references in XS–L and request one complete set for a fit check.",
    "TZ5529-19 combineert een korte haltertop met een lange, wijde yogabroek. Vergelijk zes kleuren in XS–L en vraag een complete set aan om de pasvorm te testen.",
    "O conjunto TZ5529-19 reúne um top frente única curto e uma calça de ioga ampla e longa. Compare seis cores de XS a L e peça um conjunto para provar.",
    "Комплект TZ5529-19 состоит из укороченного топа с бретелью через шею и длинных широких брюк для йоги. Сравните шесть цветов в размерах XS–L и запросите образец комплекта."
  ],
  [
    "What should I measure on a TZ5529-19 sample?",
    "Wat meet ik aan een proefset TZ5529-19?",
    "O que medir na amostra do conjunto TZ5529-19?",
    "Какие мерки снять с образца TZ5529-19?"
  ],
  [
    "Measure the top length from the neckline to the hem and the pants from the crotch to the hem. Try both pieces together to check where the waistband sits below the cropped top.",
    "Meet de top van de halslijn tot de zoom en de broek van het kruis tot de zoom. Pas beide delen samen om te zien waar de tailleband ten opzichte van de korte top valt.",
    "Meça o top do decote até a barra e a calça do gancho até a barra. Prove as duas peças juntas para conferir a posição do cós em relação ao top curto.",
    "Измерьте длину топа от выреза до нижнего края и длину брюк по внутреннему шву. Примерьте обе вещи вместе, чтобы проверить положение пояса относительно края топа."
  ],
  [
    "Relaxed half-zip sweatshirt with a stand collar and drawcord hem. 95% polyester, 5% elastane. Sweatshirt only.",
    "Ruime sweater met halve rits, opstaande kraag en trekkoord in de zoom. 95% polyester, 5% elastaan. Alleen de sweater.",
    "Moletom amplo com meio zíper, gola alta e cordão na barra. 95% poliéster, 5% elastano. Apenas a blusa.",
    "Свободный свитшот с короткой молнией, воротником-стойкой и утяжкой по низу. 95% полиэстера, 5% эластана. Только свитшот."
  ]
];
const reviewCopy = new Map(['nl','pt-br','ru'].map((locale,i) => [
  locale, new Map([...dictionaries.get(locale), ...[...buyerFacts, ...styleNotes].map(row => [row[0],row[i+1]])])
]));
const reviewPaths = new Map([
  [
    "/products/sm2606-bra/",
    "sm2606-bra"
  ],
  [
    "/products/tz5529-19/",
    "TZ5529-19"
  ],
  [
    "/products/ebx7028/",
    "EBX7028"
  ],
  [
    "/products/5296/",
    "5296"
  ],
  [
    "/products/2301/",
    "2301"
  ],
  [
    "/products/3370/",
    "3370"
  ],
  [
    "/products/b3086/",
    "B3086"
  ],
  [
    "/products/b3086-k7013/",
    "B3086+K7013"
  ],
  [
    "/products/ny6231-ck6090/",
    "NY6231+CK6090"
  ],
  [
    "/products/3366/",
    "3366"
  ],
  [
    "/products/3378/",
    "3378"
  ],
  [
    "/products/4073/",
    "4073"
  ],
  [
    "/products/4160/",
    "4160"
  ],
  [
    "/products/5496/",
    "5496"
  ],
  [
    "/products/a5796/",
    "A5796"
  ],
  [
    "/products/ck6258/",
    "CK6258"
  ],
  [
    "/products/ck6259/",
    "CK6259"
  ],
  [
    "/products/dwt7755/",
    "DWT7755"
  ],
  [
    "/products/fwt3619/",
    "FWT3619"
  ],
  [
    "/products/fwx2551/",
    "FWX2551"
  ],
  [
    "/products/ny6189-lbk6189/",
    "NY6189+LBK6189"
  ],
  [
    "/products/qs6b0101/",
    "QS6B0101"
  ],
  [
    "/products/tz2588-3/",
    "TZ2588-3"
  ],
  [
    "/products/tz2588-5/",
    "TZ2588-5"
  ],
  [
    "/products/tz2588-6/",
    "TZ2588-6"
  ],
  [
    "/products/tz2588-8/",
    "TZ2588-8"
  ],
  [
    "/products/tzdkyy488/",
    "TZDKYY488"
  ],
  [
    "/products/wxyy489/",
    "WXYY489"
  ],
  [
    "/products/xtny7025/",
    "XTNY7025"
  ],
  [
    "/products/y4100/",
    "Y4100"
  ],
  [
    "/products/yy126/",
    "YY126"
  ],
  [
    "/products/0636/",
    "0636"
  ],
  [
    "/products/wt6089-ny1401-yk1352/",
    "WT6089+NY1401+YK1352"
  ],
  [
    "/products/tz5558-11/",
    "TZ5558-11"
  ],
  [
    "/products/tz5560-2/",
    "TZ5560-2"
  ],
  [
    "/products/3708/",
    "3708"
  ],
  [
    "/products/tz2578-6/",
    "TZ2578-6"
  ],
  [
    "/products/tz2557-8/",
    "TZ2557-8"
  ],
  [
    "/products/tz4506-3/",
    "TZ4506-3"
  ],
  [
    "/products/tz4506-4/",
    "TZ4506-4"
  ],
  [
    "/products/tz4510-14/",
    "TZ4510-14"
  ],
  [
    "/products/tz4535-12/",
    "TZ4535-12"
  ],
  [
    "/products/tz5555-4/",
    "TZ5555-4"
  ],
  [
    "/products/tz5555-7/",
    "TZ5555-7"
  ],
  [
    "/products/tz9599-6/",
    "TZ9599-6"
  ],
  [
    "/products/tz9616-2/",
    "TZ9616-2"
  ],
  [
    "/products/yw572-kw441/",
    "YW572+KW441"
  ]
]);

// FWX2551 is a halter. Use the reviewed name on the two catalog surfaces
// that mirror its English card, including the alt text and accessible chat label.
const halterLabels = {
  nl: ['Halter-sportbeha met ronde hals', 'model', 'Chat met Fitclo over de halter-sportbeha met ronde hals'],
  'pt-br': ['Top esportivo frente única com decote redondo', 'modelo', 'Fale com a Fitclo sobre o top esportivo frente única com decote redondo'],
  ru: ['Спортивный топ с круглым вырезом и бретелью через шею', 'модель', 'Обсудить с Fitclo спортивный топ с круглым вырезом и бретелью через шею'],
};

export function stockSetCopy(locale, path, html) {
  const catalogNotes = path === '/products/' || path === '/products/jackets/';
  const catalogBra = path === '/products/' || path === '/products/sports-bras/';
  const i = ['nl','pt-br','ru'].indexOf(locale);
  if (i >= 0 && (catalogNotes || catalogBra)) {
    const copy = new Map();
    if (catalogNotes && html.includes('/images/products/reference/fwt3619/navy-front.webp')) {
      for (const row of styleNotes) copy.set(row[0], row[i+1]);
    }
    if (catalogBra && html.includes('data-wa-product-code="FWX2551"')) {
      const [name, model, chat] = halterLabels[locale];
      const source = 'Scoop-Neck Halter Sports Bra';
      copy.set(source, name);
      copy.set(source + ', style FWX2551', name + ', ' + model + ' FWX2551');
      copy.set('Chat with Fitclo about ' + source, chat);
    }
    if (copy.size) return copy;
  }
  const reviewed = reviewPaths.get(path);
  if (reviewed && html.includes('data-set-actions="' + reviewed + '"')) return reviewCopy.get(locale);
  const sku = sets.get(path);
  if (!sku || !html.includes('data-set-actions="' + sku + '"')) return;
  return (revised.has(sku) ? revisedCopy : dictionaries).get(locale);
}

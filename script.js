// 1. Base de Datos Maestra (Contiene TODO lo necesario para que funcione siempre)
const translations = {
    es: {
        ui: {
            title: "FLORES",
            subtitle: "las más vendidas de todo México",
            botanical_specimen: "Espécimen Botánico",
            origin_history: "Origen e Historia",
            symbolism: "Simbolismo",
            care_guide: "Guía de Cuidados Profesionales"
        },
        flowers: {
            rosa: {
                name: "Rosas",
                origin: "Fósiles de 35 mda. Originarias del hemisferio norte (China, Japón, Europa y Norteamérica). Cultivadas desde hace 5,000 años. En Grecia y Roma eran símbolos de lujo y medicina.", 
                meaning: "Rojo: Amor y respeto | Blanco: Pureza | Amarillo: Amistad | Rosa: Gratitud | Naranja: Entusiasmo | Azul: Misterio.", 
                care: "Luz: 6h sol directo. Riego: Profundo a la base (no mojar hojas). Suelo: Drenaje perfecto y abono potásico. Poda: Finales de invierno, corte a 45°.",
                img: "https://canjuanito.com/wp-content/uploads/2025/05/Cuidados-de-las-rosas.jpg"
            },
            crisantemo: {
                name: "Crisantemos",
                origin: "Nombre griego 'Flor de Oro'. De China (S. XV a.C.), una de las 'cuatro plantas nobles'. Sello Imperial de Japón desde el S. VIII d.C. y símbolo del trono.", 
                meaning: "Asia: longevidad y alegría. Europa: recuerdo de difuntos. Blanco: Verdad | Rojo: Pasión | Amarillo: Energía | Violeta/Rosa: Buenos deseos.", 
                care: "Luz: Mucha luz (evitar sol directo intenso). Temp: Prefieren climas frescos. Riego: Frecuente sin mojar hojas. Despunte: Cortar puntas para forma compacta.",
                img: "https://chilebio.cl/wp-content/uploads/2017/07/crisantemo-1100x619.png"
            },
            gerbera: {
                name: "Gerberas",
                origin: "Originarias de Sudáfrica (Transvaal), conocidas como 'Margaritas del Transvaal'. Descritas en 1889. Actualmente son la 5ª flor de corte más usada en el mundo.", 
                meaning: "Símbolo de alegría e inocencia. Naranja: Vitalidad | Amarillo: Éxito | Rojo: Amor juvenil | Rosa: Admiración | Blanco: Paz.", 
                care: "Luz: Mucha luz (evitar sol directo fuerte). Riego: ¡Vital! Nunca mojar el 'cuello' o centro de la planta. Temp: Entre 15°C y 25°C. Suelo: Muy ligero y con buen drenaje.",
                img: "https://media.admagazine.com/photos/65128e21e1619543cf40f4f2/master/pass/gerberas-significado-cuidados.jpg"
            },
            lilium: {
                name: "Liliums (Lilis)",
                origin: "Del hemisferio norte. Presentes en frescos de Creta (3,500 años). Según la mitología griega, nacieron de gotas de leche de la diosa Hera.", 
                meaning: "Símbolo de nobleza y pureza. Blanco: Virtud | Amarillo: Gratitud | Naranja: Creatividad | Rosa: Prosperidad | Rojo: Pasión.", 
                care: "Luz: 'Pies a la sombra, cabeza al sol'. Riego: Humedad constante sin encharcar. TÓXICO: Altamente peligrosas para gatos (insuficiencia renal).",
                img: "https://laflorbylaura.com/wp-content/uploads/2019/01/Lilies-1.jpg"
            },
            gladiola: {
                name: "Gladiolas",
                origin: "Del latín 'gladius' (espada) por sus hojas. De Sudáfrica, el Mediterráneo y Europa. En Roma se daban a los gladiadores victoriosos como símbolo de honor y victoria.", 
                meaning: "Fuerza de carácter e integridad. Rojo: Pasión | Rosa: Feminidad | Blanco: Respeto | Amarillo: Vitalidad | Morado: Gracia. Significa 'me has atravesado el corazón'.", 
                care: "Luz: Pleno sol (6-8h). Soporte: Requieren tutores por su altura (1.5m). Riego: Constante sin encharcar. Suelo: Drenaje perfecto. Poda: Cortar espiga marchita.",
                img: "https://m.media-amazon.com/images/I/61biNhibwhL.jpg"
            },
            clavel: {
                name: "Claveles",
                origin: "Llamados 'Flores de los Dioses' (Dianthus). Nativos del Mediterráneo, cultivados por más de 2,000 años. Es la flor nacional de España y símbolo de su folclore.", 
                meaning: "Fascinación y distinción. Rojo: Amor profundo | Rosa: Amor maternal (Día de las Madres) | Blanco: Pureza y suerte | Amarillo: Desdén | Rayados: Un 'no'.", 
                care: "Luz: Sol directo (6-8h) y buena ventilación. Riego: Moderado (2-3 veces/semana), evitar encharcar. Suelo: Drenaje perfecto y pH alcalino. Poda: Quitar flores marchitas.",
                img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNh5vjYFtrbW7Lk2dlnzVaT3472KTZw1NUBw&s"
            },
            nochebuena: {
                name: "Nochebuena",
                origin: "Mexicana (Cuetlaxóchitl). Usada por aztecas para tintes y medicina. Poinsett la llevó a EE. UU. en 1825 (Poinsettia). Monjes de Taxco iniciaron su uso navideño en el S. XVII.", 
                meaning: "Símbolo de paz y alegría. Rojo: Energía y vida | Estrella: Guía de Belén | Brácteas: Las hojas rojas atraen polinizadores (las flores son los centros amarillos).", 
                care: "Luz: Mucha luz indirecta. Riego: Directo a la tierra (no mojar hojas rojas) solo cuando esté seca. Temp: 15°C a 22°C. Poda: En febrero/marzo para que rebrote.",
                img: "https://tvazteca.brightspotcdn.com/dims4/default/b678dbe/2147483647/strip/true/crop/764x764+218+0/resize/720x720!/format/webp/quality/90/?url=http%3A%2F%2Ftv-azteca-brightspot.s3.amazonaws.com%2F4a%2F13%2F26efa93b41fbafd8402dcedbd201%2Fnochebuena-de-mexico-para-el-mundo.jpg"
            },
            cempasuchil: {
                name: "Cempasúchil",
                origin: "Náhuatl 'Cempohualxochitl' (20 pétalos). Sagrada para mexicas, representa al Sol. Domesticada hace 3,000 años. Hoy China e India son grandes productores industriales.", 
                meaning: "Puente entre mundos. Color: Luz solar que guía | Aroma: Dirección para las almas | Pétalos: Camino en las ofrendas. Representa la dualidad vida/muerte.", 
                care: "Luz: Pleno sol (mín. 6h). Riego: Moderado (3 veces/semana), evitar encharcamiento. Suelo: Drenaje rápido (tierra con arena). Limpieza: Retirar flores secas.",
                img: "https://www.gob.mx/cms/uploads/article/main_image/150783/Cempasuchil_1.jpeg"
            },
            tulipan: {
                name: "Tulipanes",
                origin: "De Asia Central (Kazajistán, Irán). Popularizados por el Imperio Otomano (nombre 'tülbend' por turbante). Protagonizaron la 'Tulipomanía' en Holanda (S. XVII).", 
                meaning: "Amor perfecto y renacimiento. Rojo: Amor verdadero | Amarillo: Felicidad | Blanco: Perdón | Púrpura: Realeza | Rosa: Cariño.", 
                care: "Frío: Bulbos necesitan frío (refrigerar 6-8 semanas). Luz: Sol o semisombra. Riego: Moderado a la base. Jarrón: Agua muy fría. Son fototrópicos.",
                img: "https://www.mexicodesconocido.com.mx/wp-content/uploads/2020/02/tulipanes-900x605.jpg"
            },
            girasol: {
                name: "Girasoles",
                origin: "De Norteamérica (México y oeste de EE. UU.). Domesticados hace 5,000 años, sagrados para aztecas e incas. Llevados a Europa en el S. XVI; en Rusia se descubrió su potencial aceitero.", 
                meaning: "Felicidad, lealtad y adoración. Heliotropismo: Fidelidad y constancia | Energía: Fuente de vida y optimismo | Longevidad: Salud y larga vida.", 
                care: "Luz: Mínimo 6-8h sol directo. Riego: Profundo y constante en crecimiento. Soporte: Tutores para variedades gigantes. Solo los jóvenes siguen al sol.",
                img: "https://images.unsplash.com/photo-1470509037663-253afd7f0f51?fm=jpg&q=80&w=400&h=400&fit=crop"
            },
            orquidea: {
                name: "Orquídeas",
                origin: "Familia de +25,000 especies. La mayoría son epífitas (crecen en árboles). El nombre viene del griego 'orchis'. La vainilla es el fruto de una orquídea mexicana.", 
                meaning: "Símbolo de lujo, seducción y belleza refinada. Morada: Realeza y justicia | Blanca: Elegancia | Rosa: Feminidad | Amarilla: Amistad | Azul: Armonía.", 
                care: "Sustrato: ¡Nunca tierra! Usar corteza de pino. Luz: Mucha luz filtrada (no sol directo). Riego: Inmersión (10-15 min) cuando las raíces se vean grises. Maceta: Transparente.",
                img: "https://www.purplant.es/wp-content/uploads/2023/12/tipos-de-orquideas.webp"
            },
            ave_paraiso: {
                name: "Ave del Paraíso",
                origin: "De Sudáfrica (Cabo y KwaZulu-Natal). Nombrada 'Strelitzia reginae' por la Reina Carlota de Inglaterra. Es la flor oficial de Los Ángeles, California.", 
                meaning: "Símbolo de libertad, magnificencia y éxito. Libertad: Espíritu libre | Magnificencia: Elegancia extravagante | Fidelidad: 9º aniversario de bodas.", 
                care: "Luz: ¡Sol, sol y más sol! (Pleno sol directo). Riego: Moderado, dejar secar la superficie. Temp: Muy sensible al frío (<10°C). Floración: Tarda 3-5 años en iniciar.",
                img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7Ugppru4heMm3KzjZsYvCw_OaoWb-ciWqpw&s"
            },
            nube: {
                name: "Nube (Gypsophila)",
                origin: "De Europa y Asia central. Su nombre 'Gypsophila' significa 'amante del yeso' por su gusto por suelos ricos en calcio. Fue símbolo de elegancia en la época victoriana.", 
                meaning: "Pureza y sinceridad. Amor Eterno: Clásica en bodas | Inocencia: Asociada a la infancia | Libertad: Ligereza del alma | Sinceridad: Intenciones honestas.", 
                care: "Luz: Pleno sol (evita tallos lánguidos). Suelo: PH alcalino (puedes añadir cal) y gran drenaje. Riego: Escaso, muy resistente a sequía. Tip: Ideal para secar boca abajo.",
                img: "https://freesias.com.mx/image/cache/catalog/semillas/sakata/nube/Gypsophila_Gypsy_White-Imp-A4-CROP-square-800x800.jpg"
            }
        }
    },
    en: {
        ui: {
            title: "FLOWERS",
            subtitle: "the best sellers in all of Mexico",
            botanical_specimen: "Botanical Specimen",
            origin_history: "Origin and History",
            symbolism: "Symbolism",
            care_guide: "Professional Care Guide"
        },
        flowers: {
            rosa: {
                name: "Roses",
                origin: "35 million year old fossils. Native to the northern hemisphere (China, Japan, Europe, and North America). Cultivated for 5,000 years. In Greece and Rome, they were symbols of luxury and medicine.",
                meaning: "Red: Love and respect | White: Purity | Yellow: Friendship | Pink: Gratitude | Orange: Enthusiasm | Blue: Mystery.",
                care: "Light: 6h direct sun. Watering: Deep at the base (do not wet leaves). Soil: Perfect drainage and potassium fertilizer. Pruning: Late winter, 45° cut.",
                img: "https://canjuanito.com/wp-content/uploads/2025/05/Cuidados-de-las-rosas.jpg"
            },
            crisantemo: {
                name: "Chrysanthemums",
                origin: "Greek name 'Golden Flower'. From China (15th century BC), one of the 'four noble plants'. Imperial Seal of Japan since the 8th century AD and symbol of the throne.",
                meaning: "Asia: longevity and joy. Europe: remembrance of the deceased. White: Truth | Red: Passion | Yellow: Energy | Violet/Pink: Good wishes.",
                care: "Light: Lots of light (avoid intense direct sun). Temp: Prefer cool climates. Watering: Frequent without wetting leaves. Topping: Cut tips for compact shape.",
                img: "https://chilebio.cl/wp-content/uploads/2017/07/crisantemo-1100x619.png"
            },
            gerbera: {
                name: "Gerberas",
                origin: "Native to South Africa (Transvaal), known as 'Transvaal Daisies'. Described in 1889. Currently the 5th most used cut flower in the world.",
                meaning: "Symbol of joy and innocence. Orange: Vitality | Yellow: Success | Red: Youthful love | Pink: Admiration | White: Peace.",
                care: "Light: Lots of light (avoid strong direct sun). Watering: Vital! Never wet the 'neck' or center of the plant. Temp: Between 15°C and 25°C. Soil: Very light and with good drainage.",
                img: "https://media.admagazine.com/photos/65128e21e1619543cf40f4f2/master/pass/gerberas-significado-cuidados.jpg"
            },
            lilium: {
                name: "Liliums (Lilies)",
                origin: "From the northern hemisphere. Present in Cretan frescoes (3,500 years ago). According to Greek mythology, they were born from drops of milk from the goddess Hera.",
                meaning: "Symbol of nobility and purity. White: Virtue | Yellow: Gratitude | Orange: Creativity | Pink: Prosperity | Red: Passion.",
                care: "Light: 'Feet in the shade, head in the sun'. Watering: Constant humidity without waterlogging. TOXIC: Highly dangerous for cats (kidney failure).",
                img: "https://laflorbylaura.com/wp-content/uploads/2019/01/Lilies-1.jpg"
            },
            gladiola: {
                name: "Gladioli",
                origin: "From Latin 'gladius' (sword) for its leaves. From South Africa, the Mediterranean, and Europe. In Rome, they were given to victorious gladiators as a symbol of honor and victory.",
                meaning: "Strength of character and integrity. Red: Passion | Pink: Femininity | White: Respect | Yellow: Vitality | Purple: Grace. Means 'you have pierced my heart'.",
                care: "Light: Full sun (6-8h). Support: Require stakes due to their height (1.5m). Watering: Constant without waterlogging. Soil: Perfect drainage. Pruning: Cut withered spikes.",
                img: "https://m.media-amazon.com/images/I/61biNhibwhL.jpg"
            },
            clavel: {
                name: "Carnations",
                origin: "Called 'Flowers of the Gods' (Dianthus). Native to the Mediterranean, cultivated for more than 2,000 years. It is the national flower of Spain and a symbol of its folklore.",
                meaning: "Fascinación and distinction. Red: Deep love | Pink: Maternal love (Mother's Day) | White: Purity and luck | Yellow: Disdain | Striped: A 'no'.",
                care: "Light: Direct sun (6-8h) and good ventilation. Watering: Moderate (2-3 times/week), avoid waterlogging. Soil: Perfect drainage and alkaline pH. Pruning: Remove withered flowers.",
                img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNh5vjYFtrbW7Lk2dlnzVaT3472KTZw1NUBw&s"
            },
            nochebuena: {
                name: "Poinsettia",
                origin: "Mexican (Cuetlaxóchitl). Used by Aztecs for dyes and medicine. Poinsett took it to the US in 1825. Taxco monks began its Christmas use in the 17th century.",
                meaning: "Symbol of peace and joy. Red: Energy and life | Star: Guide of Bethlehem | Bracts: The red leaves attract pollinators (the flowers are the yellow centers).",
                care: "Light: Lots of indirect light. Watering: Direct to the soil (do not wet red leaves) only when dry. Temp: 15°C to 22°C. Pruning: In February/March to regrow.",
                img: "https://tvazteca.brightspotcdn.com/dims4/default/b678dbe/2147483647/strip/true/crop/764x764+218+0/resize/720x720!/format/webp/quality/90/?url=http%3A%2F%2Ftv-azteca-brightspot.s3.amazonaws.com%2F4a%2F13%2F26efa93b41fbafd8402dcedbd201%2Fnochebuena-de-mexico-para-el-mundo.jpg"
            },
            cempasuchil: {
                name: "Marigold",
                origin: "Nahuatl 'Cempohualxochitl' (20 petals). Sacred to Mexicas, represents the Sun. Domesticated 3,000 years ago. Today China and India are major industrial producers.",
                meaning: "Bridge between worlds. Color: Sunlight that guides | Scent: Direction for souls | Petals: Path in offerings. Represents the life/death duality.",
                care: "Light: Full sun (min 6h). Watering: Moderate (3 times/week), avoid waterlogging. Soil: Fast drainage (soil with sand). Cleaning: Remove dry flowers.",
                img: "https://www.gob.mx/cms/uploads/article/main_image/150783/Cempasuchil_1.jpeg"
            },
            tulipan: {
                name: "Tulips",
                origin: "From Central Asia (Kazakhstan, Iran). Popularized by the Ottoman Empire (name 'tülbend' for turban). Starred in 'Tulip Mania' in Holland (17th century).",
                meaning: "Perfect love and rebirth. Red: True love | Yellow: Happiness | White: Forgiveness | Purple: Royalty | Pink: Affection.",
                care: "Cold: Bulbs need cold (refrigerate 6-8 weeks). Light: Sun or partial shade. Watering: Moderate at the base. Vase: Very cold water. They are phototropic.",
                img: "https://www.mexicodesconocido.com.mx/wp-content/uploads/2020/02/tulipanes-900x605.jpg"
            },
            girasol: {
                name: "Sunflowers",
                origin: "From North America (Mexico and Western US). Domesticated 5,000 years ago, sacred to Aztecs and Incas. Brought to Europa in the 16th century; its oil potential was discovered in Russia.",
                meaning: "Happiness, loyalty, and adoration. Heliotropism: Fidelity and constancy | Energy: Source of life and optimism | Longevidad: Health and long life.",
                care: "Light: Minimum 6-8h direct sun. Watering: Deep and constant in growth. Support: Stakes for giant varieties. Only young ones follow the sun.",
                img: "https://images.unsplash.com/photo-1470509037663-253afd7f0f51?fm=jpg&q=80&w=400&h=400&fit=crop"
            },
            orquidea: {
                name: "Orchids",
                origin: "Family of +25,000 species. Most are epiphytic (grow on trees). The name comes from the Greek 'orchis'. Vanilla is the fruit of a Mexican orchid.",
                meaning: "Symbol of luxury, seduction, and refined beauty. Purple: Royalty and justice | White: Elegance | Pink: Femininity | Yellow: Friendship | Blue: Harmony.",
                care: "Substrate: Never soil! Use pine bark. Light: Lots of filtered light (no direct sun). Watering: Immersion (10-15 min) when roots look gray. Pot: Transparent.",
                img: "https://www.purplant.es/wp-content/uploads/2023/12/tipos-de-orquideas.webp"
            },
            ave_paraiso: {
                name: "Bird of Paradise",
                origin: "From South Africa (Cape and KwaZulu-Natal). Named 'Strelitzia reginae' after Queen Charlotte of England. It is the official flower of Los Angeles, California.",
                meaning: "Symbol of freedom, magnificence, and success. Freedom: Free spirit | Magnificence: Extravagant elegance | Fidelity: 9th wedding anniversary.",
                care: "Light: Sun, sun, and more sun! (Full direct sun). Watering: Moderate, let the surface dry. Temp: Very sensitive to cold (<10°C). Flowering: Takes 3-5 years to start.",
                img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7Ugppru4heMm3KzjZsYvCw_OaoWb-ciWqpw&s"
            },
            nube: {
                name: "Baby's Breath (Gypsophila)",
                origin: "From Europe and Central Asia. Its name 'Gypsophila' means 'gypsum-loving' because of its liking for calcium-rich soils. It was a symbol of elegance in the Victorian era.",
                meaning: "Purity and sincerity. Eternal Love: Classic in weddings | Inocencia: Associated with childhood | Freedom: Lightness of soul | Sincerity: Honest intentions.",
                care: "Light: Full sun (avoid lanky stems). Soil: Alkaline pH (can add lime) and great drainage. Watering: Scant, very resistant to drought. Tip: Ideal for drying upside down.",
                img: "https://freesias.com.mx/image/cache/catalog/semillas/sakata/nube/Gypsophila_Gypsy_White-Imp-A4-CROP-square-800x800.jpg"
            }
        }
    },
    fr: {
        ui: {
            title: "FLEURS",
            subtitle: "les plus vendues dans tout le Mexique",
            botanical_specimen: "Spécimen Botanique",
            origin_history: "Origine et Histoire",
            symbolism: "Symbolisme",
            care_guide: "Guide de Soins Professionnels"
        },
        flowers: {
            rosa: {
                name: "Roses",
                origin: "Fossiles de 35 millions d'années. Originaires de l'hémisphère nord (Chine, Japon, Europe et Amérique du Nord). Cultivées depuis 5 000 ans. En Grèce et à Rome, elles étaient des symboles de luxe et de médecine.",
                meaning: "Rouge : Amour et respect | Blanc : Pureté | Jaune : Amitié | Rose : Gratitude | Orange : Enthousiasme | Bleu : Mystère.",
                care: "Lumière : 6h de soleil direct. Arrosage : Profond à la base (ne pas mouiller les feuilles). Sol : Drainage parfait et engrais potassique. Taille : Fin de l'hiver, coupe à 45°.",
                img: "https://canjuanito.com/wp-content/uploads/2025/05/Cuidados-de-las-rosas.jpg"
            },
            crisantemo: {
                name: "Chrysanthèmes",
                origin: "Nom grec 'Fleur d'Or'. De Chine (XVe siècle av. J.-C.), l'une des 'quatre plantes nobles'. Sceau impérial du Japon depuis le VIIIe siècle et symbole du trône.",
                meaning: "Asie : longévité et joie. Europe : souvenir des défunts. Blanc : Vérité | Rouge : Passion | Jaune : Énergie | Violet/Rose : Bons vœux.",
                care: "Lumière : Beaucoup de lumière (éviter le soleil direct intense). Temp : Préfèrent les climats frais. Arrosage : Fréquent sans mouiller les feuilles. Pinçage : Couper les pointes pour une forme compacte.",
                img: "https://chilebio.cl/wp-content/uploads/2017/07/crisantemo-1100x619.png"
            },
            gerbera: {
                name: "Gerberas",
                origin: "Originaires d'Afrique du Sud (Transvaal), connues sous le nom de 'Marguerites du Transvaal'. Décrites en 1889. Actuellement, c'est la 5e fleur coupée la plus utilisée au monde.",
                meaning: "Symbole de joie et d'innocence. Orange : Vitalité | Jaune : Succès | Rouge : Amour de jeunesse | Rose : Admiration | Blanc : Paix.",
                care: "Lumière : Beaucoup de lumière (éviter le soleil direct fort). Arrosage : Vital ! Ne jamais mouiller le 'col' ou le centre de la plante. Temp : Entre 15°C et 25°C. Sol : Très léger et bien drainé.",
                img: "https://media.admagazine.com/photos/65128e21e1619543cf40f4f2/master/pass/gerberas-significado-cuidados.jpg"
            },
            lilium: {
                name: "Lis (Liliums)",
                origin: "De l'hémisphère nord. Présents dans les fresques de Crète (3 500 ans). Selon la mythologie grecque, ils sont nés des gouttes de lait de la déesse Héra.",
                meaning: "Symbole de noblesse et de pureté. Blanc : Vertu | Jaune : Gratitude | Orange : Créativité | Rose : Prospérité | Rouge : Passion.",
                care: "Lumière : 'Pieds à l'ombre, tête au soleil'. Arrosage : Humidité constante sans détremper. TOXIQUE : Très dangereux pour les chats (insuffisance rénale).",
                img: "https://laflorbylaura.com/wp-content/uploads/2019/01/Lilies-1.jpg"
            },
            gladiola: {
                name: "Glaïeuls",
                origin: "Du latin 'gladius' (épée) pour ses feuilles. D'Afrique du Sud, de Méditerranée et d'Europe. À Rome, on les donnait aux gladiateurs victorieux comme symbole d'honneur et de victoire.",
                meaning: "Force de caractère et intégrité. Rouge : Passion | Rose : Féminité | Blanc : Respect | Jaune : Vitalité | Violet : Grâce. Signifie 'tu m'as transpercé le cœur'.",
                care: "Lumière : Plein soleil (6-8h). Support : Nécessitent des tuteurs à cause de leur hauteur (1,5m). Arrosage : Constant sans détremper. Sol : Drainage parfait. Taille : Couper l'épi fané.",
                img: "https://m.media-amazon.com/images/I/61biNhibwhL.jpg"
            },
            clavel: {
                name: "Œillets",
                origin: "Appelés 'Fleurs des Dieux' (Dianthus). Natifs de Méditerranée, cultivés depuis plus de 2 000 ans. C'est la fleur nationale de l'Espagne et le symbole de son folklore.",
                meaning: "Fascination et distinction. Rouge : Amour profond | Rose : Amour maternel (Fête des Mères) | Blanc : Pureté et chance | Jaune : Dédain | Striés : Un 'non'.",
                care: "Lumière : Soleil direct (6-8h) et bonne ventilation. Arrosage : Modéré (2-3 fois/semaine), éviter de détremper. Sol : Drainage parfait et pH alcalin. Taille : Enlever les fleurs fanées.",
                img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNh5vjYFtrbW7Lk2dlnzVaT3472KTZw1NUBw&s"
            },
            nochebuena: {
                name: "Poinsettia",
                origin: "Mexicaine (Cuetlaxóchitl). Utilisée par les Aztèques pour les teintures et la médecine. Poinsett l'a apportée aux États-Unis en 1825. Les moines de Taxco ont commencé son utilisation à Noël au XVIIe siècle.",
                meaning: "Symbole de paix et de joie. Rouge : Énergie et vie | Étoile : Guide de Bethléem | Bractées : Les feuilles rouges attirent les pollinisateurs (les fleurs sont les centres jaunes).",
                care: "Lumière : Beaucoup de lumière indirecte. Arrosage : Directement sur la terre (ne pas mouiller les feuilles rouges) seulement quand elle est sèche. Temp : 15°C à 22°C. Taille : En février/mars pour qu'elle reparte.",
                img: "https://tvazteca.brightspotcdn.com/dims4/default/b678dbe/2147483647/strip/true/crop/764x764+218+0/resize/720x720!/format/webp/quality/90/?url=http%3A%2F%2Ftv-azteca-brightspot.s3.amazonaws.com%2F4a%2F13%2F26efa93b41fbafd8402dcedbd201%2Fnochebuena-de-mexico-para-el-mundo.jpg"
            },
            cempasuchil: {
                name: "Souci (Cempasúchil)",
                origin: "Nahuatl 'Cempohualxochitl' (20 pétales). Sacrée pour les Mexicas, elle représente le Soleil. Domestiquée il y a 3 000 ans. Aujourd'hui, la Chine et l'Inde sont de grands producteurs industriels.",
                meaning: "Pont entre les mondes. Couleur : Lumière solaire qui guide | Arôme : Direction pour les âmes | Pétales : Chemin dans les offrandes. Représente la dualité vie/mort.",
                care: "Lumière : Plein soleil (min. 6h). Arrosage : Modéré (3 fois/semaine), éviter la stagnation d'eau. Sol : Drainage rapide (terre avec du sable). Nettoyage : Retirer les fleurs sèches.",
                img: "https://www.gob.mx/cms/uploads/article/main_image/150783/Cempasuchil_1.jpeg"
            },
            tulipan: {
                name: "Tulipes",
                origin: "D'Asie centrale (Kazakhstan, Iran). Popularisées par l'Empire ottoman (nom 'tülbend' pour turban). Elles ont été les vedettes de la 'Tulipomanie' aux Pays-Bas (XVIIe siècle).",
                meaning: "Amour parfait et renaissance. Rouge : Amour véritable | Jaune : Bonheur | Blanc : Pardon | Pourpre : Royauté | Rose : Affection.",
                care: "Froid : Les bulbes ont besoin de froid (réfrigérer 6-8 semaines). Lumière : Soleil ou mi-ombre. Arrosage : Modéré à la base. Vase : Eau très froide. Elles sont phototropiques.",
                img: "https://www.mexicodesconocido.com.mx/wp-content/uploads/2020/02/tulipanes-900x605.jpg"
            },
            girasol: {
                name: "Tournesols",
                origin: "D'Amérique du Nord (Mexique et ouest des États-Unis). Domestiqués il y a 5 000 ans, sacrés pour les Aztèques et les Incas. Apportés en Europe au XVIe siècle ; on a découvert leur potentiel huileux en Russie.",
                meaning: "Bonheur, loyauté et adoration. Héliotropisme : Fidélité et constance | Énergie : Source de vie et d'optimisme | Longévité : Santé et longue vie.",
                care: "Lumière : Minimum 6-8h de soleil direct. Arrosage : Profond et constant pendant la croissance. Support : Tuteurs pour les variétés géantes. Seuls les jeunes suivent le soleil.",
                img: "https://images.unsplash.com/photo-1470509037663-253afd7f0f51?fm=jpg&q=80&w=400&h=400&fit=crop"
            },
            orquidea: {
                name: "Orchidées",
                origin: "Famille de +25 000 espèces. La plupart sont épiphytes (poussent sur les arbres). Le nom vient du grec 'orchis'. La vanille est le fruit d'une orchidée mexicaine.",
                meaning: "Symbole de luxe, de séduction et de beauté raffinée. Violette : Royauté et justice | Blanche : Élégance | Rose : Féminité | Jaune : Amitié | Bleue : Harmonie.",
                care: "Substrat : Jamais de terre ! Utiliser de l'écorce de pin. Lumière : Beaucoup de lumière filtrée (pas de soleil direct). Arrosage : Immersion (10-15 min) quand les racines deviennent grises. Pot : Transparent.",
                img: "https://www.purplant.es/wp-content/uploads/2023/12/tipos-de-orquideas.webp"
            },
            ave_paraiso: {
                name: "Oiseau du Paradis",
                origin: "D'Afrique du Sud (Cap et KwaZulu-Natal). Nommée 'Strelitzia reginae' d'après la reine Charlotte d'Angleterre. C'est la fleur officielle de Los Angeles, Californie.",
                meaning: "Symbole de liberté, de magnificence et de succès. Liberté : Esprit libre | Magnificence : Élégance extravagante | Fidélité : 9e anniversaire de mariage.",
                care: "Lumière : Du soleil, du soleil et encore du soleil ! (Plein soleil direct). Arrosage : Modéré, laisser sécher la surface. Temp : Très sensible au froid (<10°C). Floraison : Prend 3 à 5 ans pour commencer.",
                img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7Ugppru4heMm3KzjZsYvCw_OaoWb-ciWqpw&s"
            },
            nube: {
                name: "Gypso (Gypsophila)",
                origin: "D'Europe et d'Asie centrale. Son nom 'Gypsophila' signifie 'aimant le gypse' pour son goût pour les sols riches en calcium. C'était un symbole d'élégance à l'époque victorienne.",
                meaning: "Pureté et sincérité. Amour Éternel : Classique dans les mariages | Innocence : Associée à l'enfance | Liberté : Légèreté de l'âme | Sincérité : Intentions honnêtes.",
                care: "Lumière : Plein soleil (évite les tiges frêles). Sol : pH alcalin (on peut ajouter de la chaux) et excellent drainage. Arrosage : Rare, très résistante à la sécheresse. Astuce : Idéale pour faire sécher la tête en bas.",
                img: "https://freesias.com.mx/image/cache/catalog/semillas/sakata/nube/Gypsophila_Gypsy_White-Imp-A4-CROP-square-800x800.jpg"
            }
        }
    }
};

let currentLang = localStorage.getItem('selectedLang') || 'es';

const gallery = document.getElementById('flowerGallery');
const detailsContainer = document.getElementById('flowerDetailsContainer');

function updateUI() {
    const data = translations[currentLang];
    
    // 1. Traducir títulos estáticos
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const keys = key.split('.');
        let translation = data;
        keys.forEach(k => translation = translation[k]);
        el.textContent = translation;
    });

    // 2. Renderizar Galería
    displayFlowers();
}

function displayFlowers(filter = "") {
    gallery.innerHTML = "";
    const flowers = translations[currentLang].flowers;
    
    Object.keys(flowers).forEach(id => {
        const flower = flowers[id];
        if (flower.name.toLowerCase().includes(filter.toLowerCase())) {
            const card = document.createElement('div');
            card.className = 'flower-card';
            card.innerHTML = `
                <div class="card-img-container">
                    <img src="${flower.img}" alt="${flower.name}" class="card-img">
                </div>
                <strong>${flower.name}</strong>
            `;
            card.onclick = () => showFlowerDetails(id);
            gallery.appendChild(card);
        }
    });
}

function showFlowerDetails(id) {
    const flower = translations[currentLang].flowers[id];
    const ui = translations[currentLang].ui;

    // Actualizar contenido del modal existente
    document.getElementById('modalImg').src = flower.img;
    document.getElementById('modalImg').alt = flower.name;
    document.getElementById('modalTitle').textContent = flower.name;
    document.getElementById('modalScientific').textContent = ui.botanical_specimen;
    document.getElementById('modalOriginLabel').textContent = ui.origin_history;
    document.getElementById('modalOrigin').textContent = flower.origin;
    document.getElementById('modalSymbolLabel').textContent = ui.symbolism;
    document.getElementById('modalSymbol').textContent = flower.meaning;
    document.getElementById('modalCareTitle').textContent = ui.care_guide;
    document.getElementById('modalCare').textContent = flower.care;

    // Mostrar modal con animaciones optimizadas
    detailsContainer.style.display = 'flex';
    requestAnimationFrame(() => {
        detailsContainer.classList.add('active');
    });
}

function closeDetails() {
    detailsContainer.classList.remove('active');
}

// Función global para cambiar idioma
window.changeLanguage = function(lang) {
    currentLang = lang;
    localStorage.setItem('selectedLang', lang);
    updateUI();
};

// Cerrar al hacer clic en el fondo oscuro
detailsContainer.onclick = closeDetails;

// InicializaciÃ³n
updateUI();


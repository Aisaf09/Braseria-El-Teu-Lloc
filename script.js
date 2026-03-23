document.addEventListener('DOMContentLoaded', () => {
    const langSelector = document.getElementById('lang-selector');
    
    const translations = {
        ca: {
            nav_inici: "Inici", nav_carta: "Carta", nav_galeria: "Galeria", nav_contacte: "Contacte", nav_reservar: "Reservar",
            hero_titol: "L'autèntic gust de la brasa", hero_subtitol: "Cuina mediterrània al cor de la Selva", hero_btn: "Reserva la teva taula",
            intro_titol: "Benvinguts a El Teu Lloc", intro_text: "Situat a la Plaça del Firal de Santa Coloma de Farners, oferim una experiència gastronòmica basada en el producte de proximitat i la brasa de llenya. Un espai acollidor on sentir-se com a casa.",
            btn_especialitat: "La nostra brasa", btn_restaurant: "El restaurant",
            menu_titol: "La Nostra Carta", cat_tapes: "Entrants / Tapes", cat_brasa: "Carns a la Brasa", cat_burgers: "Hamburgueses", cat_postres: "Postres Artesans",
            pl_braves: "Patates Braves", desc_braves: "La nostra salsa secreta", pl_calamars: "Calamars a la romana", desc_calamars: "Fets al moment", pl_croquetes: "Croquetes casolanes", desc_croquetes: "De rostit i pernil", pl_cesar: "Amanida Cèsar", desc_cesar: "Pollastre a la brasa i parmesà",
            pl_entrecot: "Entrecot de vedella", desc_entrecot: "Amb guarnició de temporada", pl_secret: "Secret Ibèric", desc_secret: "A baixa temperatura i marcat a la graella", pl_botifarra: "Botifarra de pagès", desc_botifarra: "Amb mongetes del ganxet", pl_xai: "Costelles de xai", desc_xai: "Tendres i saboroses",
            pl_h_premium: "Hamburguesa Premium", desc_h_premium: "Vedella, formatge de cabra, ceba caramel·litzada", pl_h_duroc: "Hamburguesa Duroc", desc_h_duroc: "Porc Duroc, bacó cruixent, cheddar fos",
            pl_crema: "Crema Catalana", desc_crema: "Cremada al moment", pl_cheesecake: "Pastís de Formatge", desc_cheesecake: "Estil Viña", pl_coulant: "Coulant de Xocolata", desc_coulant: "Amb gelat de vainilla",
            gal_titol: "La Nostra Galeria", gal_subtitol: "Descobreix els nostres plats i l'ambient.",
            con_titol: "On Som", con_dades: "Dades de Contacte", con_horaris: "Horaris",
            horari_setmana: "Dilluns - Diumenge: 12:30h - 16:00h", horari_finde: "Divendres i Dissabte: També de 20:00h - 23:00h", btn_trucar: "Trucar Ara", 
            res_titol: "Reserva la teva taula", res_subtitol: "Emplena el formulari i t'enviarem un missatge de confirmació via WhatsApp.", btn_whatsapp: "Enviar Reserva via WhatsApp",
            ph_nom: "Nom complet", ph_tel: "Telèfon", ph_email: "Correu electrònic", ph_msg: "Alguna petició especial?", opt_pers: "Nombre de persones...", opt_1: "1 Persona", opt_2: "2 Persones", opt_fam: "Família (3-4 Persones)", opt_grup: "Grup (5 o més)",
            footer_nom: "Braseria El Teu Lloc", footer_tel: "Telèfon: +34 602 31 70 80", footer_drets: "Tots els drets reservats.",
            
            seo_rest_titol: "On menjar a Santa Coloma de Farners?", seo_rest_p1: "Si estàs buscant un restaurant a Santa Coloma de Farners que combini tradició, qualitat i un ambient acollidor, la Braseria El Teu Lloc és la teva millor opció.", seo_rest_h2: "El teu racó a la Plaça del Firal", seo_rest_p2: "Ja siguis un veí de tota la vida o un turista visitant les termes i la natura de la comarca de la Selva, t'oferim una carta variada pensada per a tots els gustos.", seo_rest_p3: "Des de grups grans fins a sopars romàntics o en família, treballem amb productes de proximitat per garantir el millor sabor.", btn_reservar_ara: "Reserva la teva taula ara",
            seo_brasa_titol: "Especialistes en Carn a la Brasa", seo_brasa_p1: "A Braseria El Teu Lloc som uns apassionats de la bona carn. Si busques l'autèntic sabor de la carn a la brasa a Santa Coloma de Farners, has de provar la nostra graella.", seo_brasa_h2: "El secret està en la llenya i la qualitat", seo_brasa_p2: "Seleccionem els millors talls de vedella i porc de la regió. El nostre entrecot i el secret ibèric es cuinen a foc lent sobre les brases per aconseguir aquest toc fumat i cruixent per fora, però extremadament tendre per dins.", btn_veure_carta: "Veure la nostra carta de carns"
        },
        es: {
            nav_inici: "Inicio", nav_carta: "Carta", nav_galeria: "Galería", nav_contacte: "Contacto", nav_reservar: "Reservar",
            hero_titol: "El auténtico sabor de la brasa", hero_subtitol: "Cocina mediterránea en el corazón de la Selva", hero_btn: "Reserva tu mesa",
            intro_titol: "Bienvenidos a El Teu Lloc", intro_text: "Situado en la Plaza del Firal de Santa Coloma de Farners, ofrecemos una experiencia gastronómica basada en el producto de proximidad y la brasa de leña.",
            btn_especialitat: "Nuestra brasa", btn_restaurant: "El restaurante",
            menu_titol: "Nuestra Carta", cat_tapes: "Entrantes / Tapas", cat_brasa: "Carnes a la Brasa", cat_burgers: "Hamburguesas", cat_postres: "Postres Artesanos",
            pl_braves: "Patatas Bravas", desc_braves: "Nuestra salsa secreta", pl_calamars: "Calamares a la romana", desc_calamars: "Hechos al momento", pl_croquetes: "Croquetas caseras", desc_croquetes: "De asado y jamón", pl_cesar: "Ensalada César", desc_cesar: "Pollo a la brasa y parmesano",
            pl_entrecot: "Entrecot de ternera", desc_entrecot: "Con guarnición de temporada", pl_secret: "Secreto Ibérico", desc_secret: "A baja temperatura y marcado a la parrilla", pl_botifarra: "Butifarra de payés", desc_botifarra: "Con alubias del ganxet", pl_xai: "Costillas de cordero", desc_xai: "Tiernas y sabrosas",
            pl_h_premium: "Hamburguesa Premium", desc_h_premium: "Ternera, queso de cabra, cebolla caramelizada", pl_h_duroc: "Hamburguesa Duroc", desc_h_duroc: "Cerdo Duroc, bacon crujiente, cheddar fundido",
            pl_crema: "Crema Catalana", desc_crema: "Quemada al momento", pl_cheesecake: "Tarta de Queso", desc_cheesecake: "Estilo Viña", pl_coulant: "Coulant de Chocolate", desc_coulant: "Con helado de vainilla",
            gal_titol: "Nuestra Galería", gal_subtitol: "Descubre nuestros platos y el ambiente.",
            con_titol: "Dónde Estamos", con_dades: "Datos de Contacto", con_horaris: "Horarios",
            horari_setmana: "Lunes - Domingo: 12:30h - 16:00h", horari_finde: "Viernes y Sábado: También de 20:00h - 23:00h", btn_trucar: "Llamar Ahora", 
            res_titol: "Reserva tu mesa", res_subtitol: "Rellena el formulario y te confirmaremos vía WhatsApp.", btn_whatsapp: "Enviar Reserva vía WhatsApp",
            ph_nom: "Nombre completo", ph_tel: "Teléfono", ph_email: "Correo", ph_msg: "¿Alguna petición?", opt_pers: "Número de personas...", opt_1: "1 Persona", opt_2: "2 Personas", opt_fam: "Familia (3-4)", opt_grup: "Grupo (5+)",
            footer_nom: "Braseria El Teu Lloc", footer_tel: "Teléfono: +34 602 31 70 80", footer_drets: "Derechos reservados.",
            
            seo_rest_titol: "¿Dónde comer en Santa Coloma de Farners?", seo_rest_p1: "Si buscas un restaurante en Santa Coloma que combine tradición, calidad y un ambiente acogedor, Braseria El Teu Lloc es tu mejor opción.", seo_rest_h2: "Tu rincón en la Plaza del Firal", seo_rest_p2: "Ya seas vecino de toda la vida o un turista visitando las termas, te ofrecemos una carta variada para todos los gustos.", seo_rest_p3: "Desde grupos grandes hasta cenas románticas, trabajamos con productos de proximidad para garantizar el mejor sabor.", btn_reservar_ara: "Reserva tu mesa ahora",
            seo_brasa_titol: "Especialistas en Carne a la Brasa", seo_brasa_p1: "En Braseria El Teu Lloc somos unos apasionados de la buena carne. Si buscas el auténtico sabor de la carne a la brasa, tienes que probar nuestra parrilla.", seo_brasa_h2: "El secreto está en la leña y la calidad", seo_brasa_p2: "Seleccionamos los mejores cortes de ternera y cerdo. Nuestro entrecot y el secreto ibérico se cocinan a fuego lento para conseguir ese toque ahumado.", btn_veure_carta: "Ver nuestra carta de carnes"
        },
        en: {
            nav_inici: "Home", nav_carta: "Menu", nav_galeria: "Gallery", nav_contacte: "Contact", nav_reservar: "Book",
            hero_titol: "The authentic grill taste", hero_subtitol: "Mediterranean cuisine in the heart of La Selva", hero_btn: "Book your table",
            intro_titol: "Welcome to El Teu Lloc", intro_text: "Located in Santa Coloma de Farners, we offer a gastronomic experience based on local products and charcoal grill.",
            btn_especialitat: "Our grill", btn_restaurant: "The restaurant",
            menu_titol: "Our Menu", cat_tapes: "Starters / Tapas", cat_brasa: "Charcoal Grill", cat_burgers: "Burgers", cat_postres: "Homemade Desserts",
            pl_braves: "Patatas Bravas", desc_braves: "Our secret sauce", pl_calamars: "Roman-style Squid", desc_calamars: "Freshly made", pl_croquetes: "Homemade Croquettes", desc_croquetes: "Roasted meat and ham", pl_cesar: "Caesar Salad", desc_cesar: "Grilled chicken and parmesan",
            pl_entrecot: "Beef Entrecôte", desc_entrecot: "With seasonal garnish", pl_secret: "Iberian Secret", desc_secret: "Slow-cooked and grilled", pl_botifarra: "Catalan Sausage", desc_botifarra: "With local beans", pl_xai: "Lamb Chops", desc_xai: "Tender and tasty",
            pl_h_premium: "Premium Burger", desc_h_premium: "Beef, goat cheese, caramelized onion", pl_h_duroc: "Duroc Burger", desc_h_duroc: "Duroc pork, crispy bacon, melted cheddar",
            pl_crema: "Crema Catalana", desc_crema: "Traditional burnt custard", pl_cheesecake: "Cheesecake", desc_cheesecake: "Viña Style", pl_coulant: "Chocolate Coulant", desc_coulant: "With vanilla ice cream",
            gal_titol: "Our Gallery", gal_subtitol: "Discover our dishes and atmosphere.",
            con_titol: "Location", con_dades: "Contact Info", con_horaris: "Hours",
            horari_setmana: "Monday - Sunday: 12:30 - 16:00", horari_finde: "Friday & Saturday: 20:00 - 23:00", btn_trucar: "Call Now", 
            res_titol: "Book your table", res_subtitol: "Fill out the form and we will confirm via WhatsApp.", btn_whatsapp: "Send Booking via WhatsApp",
            ph_nom: "Full name", ph_tel: "Phone", ph_email: "Email", ph_msg: "Special requests?", opt_pers: "People...", opt_1: "1 Person", opt_2: "2 People", opt_fam: "Family (3-4)", opt_grup: "Group (5+)",
            footer_nom: "Braseria El Teu Lloc", footer_tel: "Phone: +34 602 31 70 80", footer_drets: "All rights reserved.",
            
            seo_rest_titol: "Where to eat in Santa Coloma?", seo_rest_p1: "If you are looking for a restaurant combining tradition, quality, and a cozy atmosphere, Braseria El Teu Lloc is your best choice.", seo_rest_h2: "Your spot in Plaza del Firal", seo_rest_p2: "Whether you're a local or a tourist, we offer a varied menu designed for all tastes.", seo_rest_p3: "From large groups to romantic dinners, we work with local products to ensure the best flavor.", btn_reservar_ara: "Book your table now",
            seo_brasa_titol: "Grilled Meat Specialists", seo_brasa_p1: "At Braseria El Teu Lloc we are passionate about good meat. If you want the authentic taste of charcoal-grilled meat, try our grill.", seo_brasa_h2: "The secret is the wood and quality", seo_brasa_p2: "We select the best cuts of beef and pork. Our entrecôte and Iberian pork are slow-cooked over coals to achieve that perfect smoky touch.", btn_veure_carta: "See our meat menu"
        },
        fr: {
            nav_inici: "Accueil", nav_carta: "Carte", nav_galeria: "Galerie", nav_contacte: "Contact", nav_reservar: "Réserver",
            hero_titol: "Le goût authentique du grill", hero_subtitol: "Cuisine méditerranéenne au cœur de La Selva", hero_btn: "Réserver une table",
            intro_titol: "Bienvenue à El Teu Lloc", intro_text: "Situé à Santa Coloma de Farners, nous proposons une cuisine basée sur les produits locaux et la braise.",
            btn_especialitat: "Notre grill", btn_restaurant: "Le restaurant",
            menu_titol: "Notre Carte", cat_tapes: "Entrées / Tapas", cat_brasa: "Viandes Grillées", cat_burgers: "Burgers", cat_postres: "Desserts Maison",
            pl_braves: "Patatas Bravas", desc_braves: "Notre sauce secrète", pl_calamars: "Calmars à la romaine", desc_calamars: "Faits minute", pl_croquetes: "Croquettes maison", desc_croquetes: "Viande rôtie et jambon", pl_cesar: "Salade César", desc_cesar: "Poulet grillé et parmesan",
            pl_entrecot: "Entrecôte de bœuf", desc_entrecot: "Garniture de saison", pl_secret: "Secret Ibérique", desc_secret: "Cuit à basse température et grillé", pl_botifarra: "Saucisse catalane", desc_botifarra: "Avec haricots", pl_xai: "Côtelettes d'agneau", desc_xai: "Tendres et savoureuses",
            pl_h_premium: "Burger Premium", desc_h_premium: "Bœuf, fromage de chèvre, oignons caramélisés", pl_h_duroc: "Burger Duroc", desc_h_duroc: "Porc Duroc, bacon croustillant, cheddar fondu",
            pl_crema: "Crème Catalane", desc_crema: "Brûlée à la minute", pl_cheesecake: "Gâteau au Fromage", desc_cheesecake: "Style Viña", pl_coulant: "Coulant au Chocolat", desc_coulant: "Avec glace vanille",
            gal_titol: "Notre Galerie", gal_subtitol: "Découvrez nos plats et l'ambiance.",
            con_titol: "Emplacement", con_dades: "Contact", con_horaris: "Horaires",
            horari_setmana: "Lundi - Dimanche : 12h30 - 16h00", horari_finde: "Vendredi & Samedi : 20h00 - 23h00", btn_trucar: "Appeler", 
            res_titol: "Réservez votre table", res_subtitol: "Remplissez le formulaire, confirmation par WhatsApp.", btn_whatsapp: "Réserver via WhatsApp",
            ph_nom: "Nom", ph_tel: "Téléphone", ph_email: "Email", ph_msg: "Demandes ?", opt_pers: "Personnes...", opt_1: "1 Personne", opt_2: "2 Personnes", opt_fam: "Famille (3-4)", opt_grup: "Groupe (5+)",
            footer_nom: "Braseria El Teu Lloc", footer_tel: "Tél : +34 602 31 70 80", footer_drets: "Tous droits réservés.",
            
            seo_rest_titol: "Où manger à Santa Coloma?", seo_rest_p1: "Si vous cherchez un restaurant alliant tradition, qualité et ambiance, la Braseria El Teu Lloc est votre meilleur choix.", seo_rest_h2: "Votre coin sur la Plaza del Firal", seo_rest_p2: "Que vous soyez d'ici ou un touriste, nous offrons une carte variée pour tous les goûts.", seo_rest_p3: "Des grands groupes aux dîners romantiques, nous travaillons avec des produits locaux.", btn_reservar_ara: "Réservez votre table",
            seo_brasa_titol: "Spécialistes de la viande grillée", seo_brasa_p1: "Nous sommes passionnés par la bonne viande. Si vous cherchez le goût authentique du grill, essayez notre restaurant.", seo_brasa_h2: "Le secret : le bois et la qualité", seo_brasa_p2: "Nous sélectionnons les meilleures coupes de bœuf et de porc cuites à feu doux pour un goût fumé parfait.", btn_veure_carta: "Voir notre carte"
        },
        pt: {
            nav_inici: "Início", nav_carta: "Cardápio", nav_galeria: "Galeria", nav_contacte: "Contato", nav_reservar: "Reservar",
            hero_titol: "O sabor autêntico da brasa", hero_subtitol: "Cozinha mediterrânea no coração da Selva", hero_btn: "Reserve sua mesa",
            intro_titol: "Bem-vindo ao El Teu Lloc", intro_text: "Situado em Santa Coloma de Farners, oferecemos uma experiência baseada em produtos locais e grelhados.",
            btn_especialitat: "Nossa brasa", btn_restaurant: "O restaurante",
            menu_titol: "Nosso Cardápio", cat_tapes: "Entradas / Tapas", cat_brasa: "Grelhados", cat_burgers: "Hambúrgueres", cat_postres: "Sobremesas",
            pl_braves: "Batatas Bravas", desc_braves: "Nosso molho secreto", pl_calamars: "Lulas à romana", desc_calamars: "Feitas na hora", pl_croquetes: "Croquetes caseiros", desc_croquetes: "Carne assada e presunto", pl_cesar: "Salada César", desc_cesar: "Frango grelhado e parmesão",
            pl_entrecot: "Entrecôte de vitela", desc_entrecot: "Guarnição da época", pl_secret: "Secreto Ibérico", desc_secret: "Cozido a baixa temperatura e grelhado", pl_botifarra: "Salsicha artesanal", desc_botifarra: "Com feijão local", pl_xai: "Costelas de cordeiro", desc_xai: "Tenras e saborosas",
            pl_h_premium: "Hambúrguer Premium", desc_h_premium: "Carne, queijo de cabra, cebola caramelizada", pl_h_duroc: "Hambúrguer Duroc", desc_h_duroc: "Porco Duroc, bacon crocante, cheddar derretido",
            pl_crema: "Crema Catalana", desc_crema: "Queimada na hora", pl_cheesecake: "Bolo de Queijo", desc_cheesecake: "Estilo Viña", pl_coulant: "Coulant de Chocolate", desc_coulant: "Com gelado de baunilha",
            gal_titol: "Nossa Galeria", gal_subtitol: "Descubra nossos pratos e ambiente.",
            con_titol: "Localização", con_dades: "Contato", con_horaris: "Horários",
            horari_setmana: "Segunda - Domingo: 12:30 - 16:00", horari_finde: "Sexta e Sábado: 20:00 - 23:00", btn_trucar: "Ligar Agora", 
            res_titol: "Reserve sua mesa", res_subtitol: "Preencha o formulário e confirmaremos via WhatsApp.", btn_whatsapp: "Enviar Reserva via WhatsApp",
            ph_nom: "Nome", ph_tel: "Telefone", ph_email: "E-mail", ph_msg: "Pedidos?", opt_pers: "Pessoas...", opt_1: "1 Pessoa", opt_2: "2 Pessoas", opt_fam: "Família (3-4)", opt_grup: "Grupo (5+)",
            footer_nom: "Braseria El Teu Lloc", footer_tel: "Tel: +34 602 31 70 80", footer_drets: "Todos os direitos reservados.",
            
            seo_rest_titol: "Onde comer em Santa Coloma?", seo_rest_p1: "Se procura um restaurante que combine tradição, qualidade e ambiente, Braseria El Teu Lloc é a escolha.", seo_rest_h2: "O seu canto na Plaza del Firal", seo_rest_p2: "Quer seja daqui ou turista, oferecemos um menu para todos os gostos.", seo_rest_p3: "Desde grandes grupos a jantares românticos, trabalhamos com produtos locais.", btn_reservar_ara: "Reserve a sua mesa",
            seo_brasa_titol: "Especialistas em Carne na Brasa", seo_brasa_p1: "Somos apaixonados por boa carne. Se procura o sabor autêntico da brasa, experimente a nossa grelha.", seo_brasa_h2: "O segredo: lenha e qualidade", seo_brasa_p2: "Selecionamos os melhores cortes de carne, cozinhados lentamente para um toque fumado perfeito.", btn_veure_carta: "Ver o nosso cardápio"
        },
        de: {
            nav_inici: "Start", nav_carta: "Karte", nav_galeria: "Galerie", nav_contacte: "Kontakt", nav_reservar: "Reservieren",
            hero_titol: "Authentischer Grillgeschmack", hero_subtitol: "Mediterrane Küche im Herzen von La Selva", hero_btn: "Tisch reservieren",
            intro_titol: "Willkommen im El Teu Lloc", intro_text: "In Santa Coloma de Farners bieten wir Ihnen lokale Produkte frisch vom Holzkohlengrill.",
            btn_especialitat: "Unser Grill", btn_restaurant: "Das Restaurant",
            menu_titol: "Unsere Karte", cat_tapes: "Tapas / Vorspeisen", cat_brasa: "Vom Grill", cat_burgers: "Burger", cat_postres: "Nachtisch",
            pl_braves: "Patatas Bravas", desc_braves: "Geheime Sauce", pl_calamars: "Tintenfisch", desc_calamars: "Frisch zubereitet", pl_croquetes: "Kroketten", desc_croquetes: "Braten und Schinken", pl_cesar: "Caesar Salad", desc_cesar: "Gegrilltes Hähnchen",
            pl_entrecot: "Rinder-Entrecôte", desc_entrecot: "Saisonale Beilage", pl_secret: "Secreto Ibérico", desc_secret: "Niedrigtemperaturgegart", pl_botifarra: "Bratwurst", desc_botifarra: "Mit Bohnen", pl_xai: "Lammkoteletts", desc_xai: "Zart und schmackhaft",
            pl_h_premium: "Premium Burger", desc_h_premium: "Rind, Ziegenkäse, karamellisierte Zwiebeln", pl_h_duroc: "Duroc Burger", desc_h_duroc: "Duroc-Schwein, Speck, Cheddar",
            pl_crema: "Crema Catalana", desc_crema: "Frisch abgeflämmt", pl_cheesecake: "Käsekuchen", desc_cheesecake: "Viña Style", pl_coulant: "Schoko-Coulant", desc_coulant: "Mit Vanilleeis",
            gal_titol: "Galerie", gal_subtitol: "Entdecken Sie unser Restaurant.",
            con_titol: "Standort", con_dades: "Kontakt", con_horaris: "Zeiten",
            horari_setmana: "Montag - Sonntag: 12:30 - 16:00", horari_finde: "Freitag & Samstag: 20:00 - 23:00", btn_trucar: "Anrufen", 
            res_titol: "Tisch reservieren", res_subtitol: "Bestätigung erfolgt via WhatsApp.", btn_whatsapp: "Reservierung via WhatsApp",
            ph_nom: "Name", ph_tel: "Telefon", ph_email: "E-Mail", ph_msg: "Wünsche?", opt_pers: "Personen...", opt_1: "1 Person", opt_2: "2 Personen", opt_fam: "Familie (3-4)", opt_grup: "Gruppe (5+)",
            footer_nom: "Braseria El Teu Lloc", footer_tel: "Tel: +34 602 31 70 80", footer_drets: "Alle Rechte vorbehalten.",
            
            seo_rest_titol: "Wo essen in Santa Coloma?", seo_rest_p1: "Wenn Sie ein Restaurant mit Tradition und Qualität suchen, sind Sie bei uns genau richtig.", seo_rest_h2: "Ihr Platz an der Plaza del Firal", seo_rest_p2: "Egal ob Einheimischer oder Tourist, wir bieten eine vielfältige Karte für jeden Geschmack.", seo_rest_p3: "Von großen Gruppen bis zu romantischen Abendessen, wir arbeiten mit lokalen Produkten.", btn_reservar_ara: "Jetzt Tisch reservieren",
            seo_brasa_titol: "Spezialisten für Grillfleisch", seo_brasa_p1: "Wir lieben gutes Fleisch. Wenn Sie den authentischen Grillgeschmack suchen, probieren Sie unseren Grill.", seo_brasa_h2: "Das Geheimnis: Holz und Qualität", seo_brasa_p2: "Wir wählen die besten Fleischstücke aus und garen sie langsam für das perfekte Raucharoma.", btn_veure_carta: "Unsere Fleischkarte ansehen"
        }
    };

    function updateTexts(lang) {
        if (!translations[lang]) return;

        // Textos (data-key)
        document.querySelectorAll('[data-key]').forEach(el => {
            const key = el.getAttribute('data-key');
            if (translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });

        // Placeholders (data-placeholder)
        document.querySelectorAll('[data-placeholder]').forEach(el => {
            const key = el.getAttribute('data-placeholder');
            if (translations[lang][key]) {
                el.setAttribute('placeholder', translations[lang][key]);
            }
        });

        document.documentElement.lang = lang;
        localStorage.setItem('selectedLang', lang);
    }

    if (langSelector) {
        langSelector.addEventListener('change', (e) => updateTexts(e.target.value));
        const savedLang = localStorage.getItem('selectedLang') || 'ca';
        langSelector.value = savedLang;
        updateTexts(savedLang);
    }

    // Formulari WhatsApp
    const form = document.getElementById('reserva-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const text = `Reserva: ${form.nombre.value}\nData: ${form.fecha.value}\nHora: ${form.hora.value}\nPersones: ${form.personas.value}\nNotes: ${form.mensaje.value}`;
            window.open(`https://wa.me/34602317080?text=${encodeURIComponent(text)}`, '_blank');
        });
    }

    // Animacions Fade-In (Requerit per al CSS!)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
});
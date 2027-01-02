(function () {
  'use strict';

  var TILE = 32;

  var QUESTIONS = {
    /* ================= 1. UROLOGIA (10) ================= */
    ch_u1: { id: 'ch_u1', area: 'Urologia', q: 'Un paziente con colica renale da calcolo ureterale ostruente sviluppa improvvisamente febbre 39°C e brividi scuotenti. Qual è la priorità assoluta?', opts: ['Terapia medica espulsiva a domicilio', 'Emergenza urologica (rischio urosepsi fatale): antibiotico EV e derivazione/decompressione urgente della via urinaria (stent o nefrostomia)', 'Solo borsa dell’acqua calda', 'Aspettare 48 ore prima di chiamare l’urologo'], ans: 1, hint: 'Ostruzione + infezione nelle alte vie = bomba settica!', rat: 'La stasi di urina infetta a monte di un calcolo evolve rapidamente in urosepsi e shock settico.', reg: 'Avvisare subito urologo/rianimatore, rilevare PV, emocolture/urinocoltura e preparare per derivazione urgente (nefrostomia o stent).', tip: 'Colica renale + Febbre/Brividi = EMERGENZA UROSEPSI → Derivazione urgente!' },
    ch_u2: { id: 'ch_u2', area: 'Urologia', q: 'Ragazzo di 19 anni arriva con dolore scrotale improvviso e violentissimo, testicolo risalito/orizzontalizzato e riflesso cremasterico assente. Qual è la diagnosi da escludere subito e la finestra critica?', opts: ['Idrocele cronico (intervento elettivo)', 'Torsione del funicolo spermatico: emergenza chirurgica tempo-dipendente entro 6 ore (la clinica prevale, non ritardare la sala!)', 'Varicocele sinistro (solo riposo)', 'Torsione dell’idatide di Morgagni (solo ghiaccio)'], ans: 1, hint: 'Ischemia testicolare acuta nel giovane.', rat: 'Oltre le 6 ore la necrosi ischemica del testicolo diventa rapidamente irreversibile; la detorsione e orchidopessi bilaterale salvano l’organo.', reg: 'Attivare subito il percorso chirurgico urgente, digiuno, accesso EV e gestione del dolore (Prehn positivo è invece tipico dell’orchiepididimite).', tip: 'Scroto acuto improvviso nel giovane = TORSIONE FUNICOLO → Sala entro 6 ORE!' },
    ch_u3: { id: 'ch_u3', area: 'Urologia', q: 'Nel cateterismo vescicale per Ritenzione Urinaria Cronica (RUC) con idroureteronefrosi bilaterale, quali sono i 3 rischi critici da prevenire?', opts: ['Solo dolore lombare lieve', 'Infezione/pielonefrite (asepsi rigorosa), emorragia ex-vacuo/riflesso vasovagale (svuotamento lento e frazionato 500–600 mL) e poliuria post-disostruttiva (bilancio idrico + K⁺)', 'Nessun rischio: svuotare 1,5 litri in 1 minuto', 'Rimozione immediata del catetere dopo 2 ore'], ans: 1, hint: 'Decompressione troppo brusca fa sanguinare la vescica e i reni perdono litri di liquidi ed elettroliti.', rat: 'La decompressione brusca causa emorragia ex-vacuo; dopo lo sblocco i tubuli renali non concentrano l’urina causando poliuria massiva e ipokaliemia.', reg: 'Svuotamento frazionato (500–600 mL poi pausa 30 min), monitoraggio diuresi oraria e reintegro idro-elettrolitico.', tip: 'RUC = Svuotamento frazionato (no ex-vacuo) + Bilancio per poliuria post-disostruttiva!' },
    ch_u4: { id: 'ch_u4', area: 'Urologia', q: 'In un paziente post-TURP con catetere a 3 vie e irrigazione vescicale continua (2.000 mL di fisiologica infusi, 2.550 mL totali drenati in sacca), come calcoli la diuresi reale e quale complicanza neurologica temi nella TURP monopolare?', opts: ['Diuresi = 4.550 mL · Ipernatriemia', 'Diuresi reale = Drenato − Irrigato (550 mL) · Sindrome da TUR (iponatriemia da assorbimento di glicina: confusione, nausea, bradicardia)', 'Diuresi = 2.000 mL · Ipoglicemia', 'Non si calcola mai la diuresi durante irrigazione'], ans: 1, hint: 'Sottrai sempre i liquidi di lavaggio dal volume raccolto nella sacca.', rat: 'Conoscere la diuresi reale evita di mascherare un’oliguria/anuria; l’assorbimento di liquido ipotonico causa iponatriemia acuta (Sindrome da TUR).', reg: 'Target drenato: rosa chiaro; se rosso vivo/coaguli verifica pervietà, non pinzare mai e avvisa il medico.', tip: 'Diuresi reale = Drenato − Irrigato · Sindrome da TUR = Iponatriemia acuta!' },
    ch_u5: { id: 'ch_u5', area: 'Urologia', q: 'Quali sono le due regole d’oro assolute nella gestione e posizionamento del catetere vescicale in urologia (e quanto vale 1 French)?', opts: ['Pinzare spesso il catetere; gonfiare subito il palloncino a metà uretra; 1 Fr = 1 mm', 'MAI pinzare il catetere; assicurarsi sempre della fuoriuscita di urina PRIMA di gonfiare il palloncino (10 mL fisiologica); 1 Fr = 0,33 mm', 'Usare lattice per permanenze > 60 giorni senza sostituzione', 'Usare acqua non sterile nel palloncino prima di vedere urina'], ans: 1, hint: '18 Fr ≈ 6 mm; pinzare rovina la valvola impedendo lo sgonfiaggio!', rat: 'Gonfiare il palloncino in uretra provoca lacerazioni ed emorragie gravi; pinzare il catetere danneggia il lume del palloncino rendendo difficile la rimozione.', reg: 'Due paia di guanti sterili, gel lubrificante con lidocaina, silicone per lunghe permanenze (>30 gg).', tip: 'Catetere = MAI pinzarlo · Urina prima del palloncino · 1 Fr = 0,33 mm!' },
    ch_u6: { id: 'ch_u6', area: 'Urologia', q: 'Un fumatore di 64 anni presenta ematuria macroscopica INDOLORE e intermittente. Quale patologia sospetti prioritariamente e qual è il timing critico per cistectomia radicale se muscolo-invasiva (MIBC)?', opts: ['Calcolosi biliare · entro 1 anno', 'Neoplasia uroteliale della vescica (iter: citologia/eco → cistoscopia → TURB); cistectomia radicale entro 90 giorni dalla diagnosi', 'Semplice cistite benigna da trattare senza esami', 'Idrocele · nessun timing'], ans: 1, hint: 'Ematuria indolore = red flag oncologica vescicale!', rat: 'Un ritardo oltre 90 giorni aumenta il rischio di estensione extra-vescicale dal 52% all’81%.', reg: 'Nel NMIBC dopo TURB si eseguono instillazioni endovescicali (BCG o mitomicina) con precauzioni rigorose per agente biologico vivo.', tip: 'Ematuria indolore = Sospetto tumore vescica · Cistectomia MIBC ≤ 90 giorni!' },
    ch_u7: { id: 'ch_u7', area: 'Urologia', q: 'Giovane di 26 anni scopre un nodulo testicolare duro e NON dolente. Quale procedura chirurgica è indicata, cosa è ASSOLUTAMENTE VIETATO fare e cosa va proposto prima di ogni terapia?', opts: ['Biopsia trans-scrotale subito senza esami', 'Ecografia + marcatori (AFP, beta-hCG, LDH) → Orchifunicolectomia per via inguinale (MAI biopsia trans-scrotale!) + proporre crioconservazione del seme PRIMA delle terapie', 'Solo antibiotici per 30 giorni', 'Crioconservazione solo dopo fine chemioterapia'], ans: 1, hint: 'La biopsia attraverso lo scroto dissemina le cellule tumorali nel drenaggio linfatico!', rat: 'L’orchifunicolectomia inguinale è diagnostica e terapeutica; il seminoma puro non produce mai AFP; la fertilità va preservata prima di chirurgia/CHT/RT.', reg: 'Educare i giovani all’autopalpazione mensile dopo doccia calda.', tip: 'Nodulo testicolare = Orchifunicolectomia INGUINALE (MAI biopsia scrotale!) + Crioconservazione prima!' },
    ch_u8: { id: 'ch_u8', area: 'Urologia', q: 'Quale affermazione sul PSA (Antigene Prostatico Specifico) e sulla diagnosi di carcinoma della prostata è corretta?', opts: ['Un PSA elevato fa diagnosi certa di tumore senza biopsia', 'Il PSA è organo-specifico ma NON tumore-specifico (sale anche in IPB e prostatite): la diagnosi di certezza istologica richiede sempre la biopsia prostatica (guidata da mpRM)', 'Il carcinoma prostatico è sempre sintomatico fin dall’esordio', 'Gli inibitori 5-alfa-reduttasi raddoppiano il PSA'], ans: 1, hint: 'Organo-specifico ≠ tumore-specifico; ricorda anche che finasteride/dutasteride dimezzano il PSA.', rat: 'PSA e DRE pongono il sospetto, la mpRM guida i prelievi, ma solo la biopsia fornisce certezza istologica e grado ISUP/Gleason.', reg: 'Prima della biopsia gestire preparazione, profilassi antibiotica e sorveglianza febbre/sanguinamento.', tip: 'PSA = Organo-specifico, NON tumore-specifico · Certezza = SOLO BIOPSIA!' },
    ch_u9: { id: 'ch_u9', area: 'Urologia', q: 'In un paziente portatore di derivazione urinaria confezionata con segmento ileale (condotto ileale di Bricker o neovescica ortotopica), quali aspetti assistenziali specifici vanno monitorati?', opts: ['L’intestino non produce muco e non altera gli elettroliti', 'Stoma roseo/umido, produzione di muco (idratazione/lavaggi per evitare ostruzioni), squilibri elettrolitici/acido-base, carenza vit. B12 e nella neovescica minzione a orari programmati', 'Svuotare la sacca solo quando è completamente piena fino all’orlo', 'Non serve mai monitorare la funzione renale'], ans: 1, hint: 'La mucosa ileale continua a secernere muco e riassorbire soluti dall’urina.', rat: 'Il segmento intestinale può causare acidosi metabolica ipercloremica, carenza di vit. B12 e tappi di muco; nella neovescica manca lo stimolo naturale.', reg: 'Svuotare la sacca a metà, proteggere la cute peristomale e addestrare all’autocateterismo se indicato.', tip: 'Derivazione ileale = Muco + Elettroliti/B12 + Stoma roseo · Neovescica = Minzione a orari!' },
    ch_u10: { id: 'ch_u10', area: 'Urologia', q: 'Nel carcinoma a cellule renali (RCC), quale chirurgia si privilegia per masse piccole e quali sono i due pilastri della terapia sistemica nella malattia avanzata?', opts: ['Sempre nefrectomia radicale + chemioterapia tradizionale ad alte dosi', 'Nefrectomia parziale per preservare il parenchima/funzione renale; nella malattia avanzata Immunoterapia (anti-PD-1/CTLA-4) e Terapie Target anti-angiogeniche (TKI), poiché la chemio tradizionale è scarsamente efficace', 'Solo terapia ormonale anti-androgenica', 'Solo litotrissia extracorporea ESWL'], ans: 1, hint: 'La triade classica compare tardi (>50% è incidentale); la chemio classica non funziona nel RCC.', rat: 'La nefrectomia parziale protegge dalla malattia renale cronica; immunoterapia e TKI (es. pembrolizumab, nivolumab, cabozantinib, axitinib) sono lo standard sistemico.', reg: 'Monitorare creatinina, bilancio idrico, pressione arteriosa e tossicità cutanee/tiroidee/immuno-correlate.', tip: 'RCC = Nefrectomia parziale se piccola · Avanzato = Immunoterapia + TKI (NO chemio classica)!' },

    /* ================= 2. CHIRURGIA GENERALE (10) ================= */
    ch_g1: { id: 'ch_g1', area: 'Chirurgia Generale', q: 'Un paziente con BPCO severa e pregresso infarto miocardico (da oltre 3 mesi) con chiara limitazione funzionale deve essere operato in urgenza. Quale classe ASA gli viene assegnata?', opts: ['ASA 1', 'ASA 3E (malattia sistemica severa con limitazione funzionale + suffisso E per Emergency)', 'ASA 5', 'ASA 6'], ans: 1, hint: 'ASA 1 sano, ASA 2 lieve, ASA 3 severa con limitazione, ASA 4 pericolo di vita costante + E.', rat: 'La scala ASA stratifica il rischio perioperatorio; il suffisso E segnala l’intervento in regime di emergenza/urgenza.', reg: 'ASA 5 = moribondo (<24h), ASA 6 = donatore in morte cerebrale.', tip: 'Malattia sistemica severa con limitazione + urgenza = ASA 3E!' },
    ch_g2: { id: 'ch_g2', area: 'Chirurgia Generale', q: 'Quale combinazione di interventi rispecchia pienamente il protocollo ERAS (Enhanced Recovery After Surgery) in chirurgia maggiore?', opts: ['Digiuno da mezzanotte, purganti osmotici aggressivi, oppioidi sistemici alti e allettamento 5 giorni', 'Carico di carboidrati OS fino a 2 ore prima, analgesia epidurale/locoregionale risparmiando oppioidi, fluidi restrittivi/euvolemici, normotermia e rimozione precoce di SNG/CV/drenaggi', 'Sovraccarico di cristalloidi 5 litri intraoperatori', 'Terapia antalgica solo "al bisogno"'], ans: 1, hint: 'ERAS riduce stress neuroendocrino e ileo paralitico post-operatorio.', rat: 'Evitare oppioidi sistemici, iperidratazione e digiuno prolungato abbatte l’ileo paralitico e le complicanze post-operatorie.', reg: 'Il dolore post-operatorio (DPO) va trattato a dosi e orari fissi schematizzati (es. elastomero), MAI solo "al bisogno".', tip: 'ERAS = Carboidrati -2h · Epidurale no oppioidi · Fluidi euvolemici · DPO a orari fissi!' },
    ch_g3: { id: 'ch_g3', area: 'Chirurgia Generale', q: 'A 24 ore da una tiroidectomia totale il paziente riferisce formicolio periorale e alle dita; percuotendo davanti all’orecchio compare spasmo facciale (Chvostek) e col bracciale pressorio spasmo carpale (Trousseau). Qual è la causa e la terapia?', opts: ['Ipercalcemia benigna · solo osservazione', 'Ipocalcemia acuta da ipoparatiroidismo iatrogeno: somministrazione rapida EV di Calcio gluconato seguita da calcio e vitamina D attiva', 'Lesione monolaterale del nervo laringeo ricorrente', 'Atelettasia basale'], ans: 1, hint: 'Le paratiroidi sono adese alla tiroide e possono andare in ischemia.', rat: 'Chvostek e Trousseau indicano irritabilità neuromuscolare da ipocalcemia a rischio tetania e laringospasmo.', reg: 'Sorvegliare anche voce e respiro: la lesione BILATERALE del nervo laringeo ricorrente causa chiusura glottide e asfissia (re-intubazione/tracheostomia urgente!).', tip: 'Post-tiroidectomia + Chvostek/Trousseau = IPOCALCEMIA → Calcio gluconato EV!' },
    ch_g4: { id: 'ch_g4', area: 'Chirurgia Generale', q: 'Paziente con massa del mediastino anteriore sviluppa edema "a mantellina" di viso/collo/arti superiori, giugulari turgide, cianosi superiore e dispnea. Di quale emergenza si tratta e con quale sindrome paraneoplastica è associato il timoma?', opts: ['Sindrome della Vena Cava Superiore (SVCS) · Timoma associato a Miastenia Gravis (autoanticorpi anti-recettori acetilcolina)', 'Sindrome di Courvoisier-Terrier · Diabete', 'Triade di Charcot · Pancreatite', 'Claudicatio intermittens · Aneurisma'], ans: 0, hint: 'La VCS ha parete sottile e bassa pressione nel mediastino anteriore rigido.', rat: 'La compressione della VCS impedisce il ritorno venoso del distretto superiore; il timoma è classicamente legato alla Miastenia Gravis.', reg: 'Eseguire tempestivamente TC torace con mdc per impostare radioterapia, stenting o resezione.', tip: 'Edema a mantellina + giugulari turgide = SVCS · Timoma = Miastenia Gravis!' },
    ch_g5: { id: 'ch_g5', area: 'Chirurgia Generale', q: 'Quale differenza distingue il Carcinoma Squamoso dall’Adenocarcinoma dell’esofago, e qual è la complicanza più temuta dopo esofagectomia intratoracica?', opts: ['Sono identici per sede e cause', 'Squamoso: 2/3 superiori (fumo/alcol); Adenocarcinoma: 1/3 inferiore/cardias da GERD → Esofago di Barrett; complicanza più temuta: deiscenza anastomotica → mediastinite acuta (mortalità fino al 50%)', 'Adenocarcinoma colpisce solo il 1/3 cervicale per il fumo', 'La complicanza principale è l’ipocalcemia'], ans: 1, hint: 'GERD cronico → metaplasia colonnare di Barrett → adenocarcinoma.', rat: 'Il riversamento di succhi digestivi nel mediastino per deiscenza dell’anastomosi intratoracica provoca mediastinite fulminante.', reg: 'Sintomo guida esofageo: disfagia progressiva prima per solidi poi per liquidi.', tip: 'Esofago: Squamoso (alto, fumo/alcol) · Adeno (basso, GERD/Barrett) · Deiscenza = Mediastinite!' },
    ch_g6: { id: 'ch_g6', area: 'Chirurgia Generale', q: 'Quali segni distinguono la Colecistite Acuta dalla Colangite Acuta, e qual è il timing ottimale per la colecistectomia laparoscopica nella colecistite acuta?', opts: ['Colecistite: Segno di Murphy positivo (arresto inspiratorio al punto colecistico), colecistectomia laparoscopica precoce entro 72 ore; Colangite: Triade di Charcot (febbre alta con brivido + ittero + dolore ipocondrio DX) → ERCP urgente', 'Colecistite: sempre ittero indolore; intervento dopo 6 mesi', 'Colangite: assenza di febbre e dolore', 'Segno di Murphy positivo indica pancreatite cronica'], ans: 0, hint: 'Oltre le 72h l’edema sovverte il triangolo di Calot aumentando il rischio di lesioni biliari.', rat: 'Nella colangite acuta il coledoco è ostruito e infetto (Charcot) e richiede decompressione endoscopica (ERCP) prima della colecistectomia.', reg: 'Nel tumore della testa del pancreas l’ittero ostruttivo è invece progressivo e INDOLORE con colecisti palpabile (Segno di Courvoisier-Terrier).', tip: 'Colecistite = Murphy + VLS ≤ 72h · Colangite = Triade di Charcot → ERCP!' },
    ch_g7: { id: 'ch_g7', area: 'Chirurgia Generale', q: 'Quali criteri definiscono l’eleggibilità al Trapianto Epatico nell’Epatocarcinoma (HCC) e quale marker sierico si monitora?', opts: ['Criteri di Milano: 1 nodulo ≤ 5 cm oppure fino a 3 noduli tutti ≤ 3 cm senza invasione vascolare/metastasi extraepatiche · Marker: Alfa-Fetoproteina (α-FP)', 'Qualsiasi numero di noduli > 10 cm · Marker: PSA', 'Criteri di Borrmann · Marker: Calcitonina', 'Criteri di Gustilo · Marker: Lipasi'], ans: 0, hint: 'Il trapianto cura contemporaneamente l’HCC e la cirrosi sottostante.', rat: 'I Criteri di Milano selezionano i pazienti con miglior sopravvivenza libera da recidiva post-trapianto.', reg: 'Nei non candidabili si valutano resezione (Child-Pugh A), TACE o termoablazione RFA/microonde.', tip: 'HCC Trapianto = Criteri di Milano (1 ≤ 5 cm o max 3 ≤ 3 cm, no invasione) · α-FP!' },
    ch_g8: { id: 'ch_g8', area: 'Chirurgia Generale', q: 'Come differisce clinicamente il Carcinoma del Colon Destro da quello del Colon Sinistro/Sigma?', opts: ['Colon destro: occlusione precoce e feci nastriformi; Colon sinistro: solo anemia occulta', 'Colon destro (lume ampio, feci liquide, vegetante): anemia sideropenica da sanguinamento occulto (SOF+) e astenia; Colon sinistro/sigma (lume stretto, feci formate, stenosante "ad anello"): alterazione alvo, feci nastriformi e occlusione', 'Entrambi si manifestano sempre con ematemesi', 'Il retto non dà mai tenesmo né rettorragia'], ans: 1, hint: 'A destra il calibro è largo (non occlude subito ma sanguina); a sinistra è stretto (ostruisce!).', rat: 'La diversa anatomia e consistenza fecale spiega la presentazione clinica opposta; il retto causa invece tenesmo e rettorragia.', reg: 'In caso di atelettasia post-op addominale: mobilizzazione precoce e spirometro d’incentivo (Triflow).', tip: 'Colon DX = Anemia occulta · Colon SX = Occlusione/feci nastriformi · Retto = Tenesmo!' },
    ch_g9: { id: 'ch_g9', area: 'Chirurgia Generale', q: 'Quale affermazione distingue correttamente il Morbo di Crohn dalla Rettocolite Ulcerosa (RCU) in ambito chirurgico?', opts: ['La chirurgia è curativa nel Crohn e mai nella RCU', 'Crohn: transmurale a salti in tutto il tubo digerente, chirurgia NON curativa/conservativa (stricturoplastica/resezioni limitate contro intestino corto); RCU: solo mucosa colon-retto continua, chirurgia CURATIVA (proctocolectomia + J-Pouch), urgenza nel megacolon tossico (>6 cm)', 'Entrambe colpiscono solo lo stomaco', 'Il megacolon tossico è una complicanza tipica dell’ernia inguinale'], ans: 1, hint: 'Il Crohn recidiva ovunque; la RCU è confinata a colon e retto.', rat: 'Togliere colon e retto guarisce la RCU; nel Crohn si risparmia intestino per evitare la sindrome dell’intestino corto.', reg: 'Nel megacolon tossico (>6 cm, febbre, shock) serve colectomia totale d’urgenza con ileostomia terminale.', tip: 'Crohn = Transmurale, chirurgia conservativa · RCU = Solo mucosa, proctocolectomia CURATIVA!' },
    ch_g10: { id: 'ch_g10', area: 'Chirurgia Generale', q: 'Secondo la Legge di Laplace (T = P × r), qual è la soglia di diametro che pone indicazione al trattamento elettivo dell’Aneurisma dell’Aorta Addominale (AAA) e qual è il valore patologico dell’indice ABI nell’arteriopatia periferica?', opts: ['AAA ≥ 5,0 cm (donna) / ≥ 5,5 cm (uomo) o crescita > 1 cm/anno · ABI < 0,9 (arteriopatia; < 0,5 ischemia grave)', 'AAA ≥ 2,0 cm · ABI > 1,5', 'AAA solo se > 10 cm · ABI normale = 0,2', 'La pressione arteriosa non influisce sul rischio di rottura'], ans: 0, hint: 'Più cresce il raggio, più cresce esponenzialmente la tensione parietale!', rat: 'Oltre 5–5,5 cm il rischio di rottura supera il rischio operatorio; un ABI < 0,9 conferma stenosi arteriosa periferica (claudicatio intermittens).', reg: 'Nell’esame obiettivo vascolare palpare sempre i polsi femorale, popliteo, tibiale posteriore e pedidio.', tip: 'AAA elettivo ≥ 5,0–5,5 cm (Laplace T=P×r) · ABI normale 0,9–1,2 (<0,9 AOP, <0,5 grave)!' },

    /* ================= 3. ORTOPEDIA & TRAUMATOLOGIA (10) ================= */
    ch_o1: { id: 'ch_o1', area: 'Ortopedia', q: 'Qual è la differenza esatta tra Distorsione e Lussazione, e tra Tutore, Ortesi e Ausilio ortopedico?', opts: ['Distorsione = perdita parziale/temporanea dei rapporti articolari; Lussazione = perdita completa e permanente · Tutore mantiene posizione, Ortesi corregge lo scheletro, Ausilio aiuta la deambulazione', 'Distorsione e lussazione sono sinonimi', 'Ortesi e ausili sono solo fasciature elastiche', 'La lussazione non richiede mai riduzione né valutazione vascolo-nervosa'], ans: 0, hint: 'Distorsione = temporanea; Lussazione = completa e permanente (urgenza!).', rat: 'Distinguere correttamente lesioni articolari e presidi orienta subito le priorità diagnostiche, riduttive e assistenziali.', reg: 'Nella lussazione verificare sempre polso/sensibilità distale e RX prima/dopo riduzione.', tip: 'Distorsione = parziale/temporanea · Lussazione = completa/permanente · Ortesi = correttiva!' },
    ch_o2: { id: 'ch_o2', area: 'Ortopedia', q: 'Paziente con frattura del 3° distale della diafisi omerale non riesce più a estendere il polso e le dita ("mano cadente"). Quale nervo periferico è stato lesionato?', opts: ['Nervo ulnare', 'Nervo radiale (decorre nel solco radiale dell’omero ed estende avambraccio, polso, mano e pollice)', 'Nervo muscolocutaneo', 'Nervo sciatico popliteo esterno'], ans: 1, hint: 'Focus d’esame classico dell’arto superiore!', rat: 'Il nervo radiale è a stretto contatto con la diafisi omerale; la sua lesione provoca deficit degli estensori con mano cadente.', reg: 'Valutare sempre motilità attiva e sensibilità di mano/dita prima e dopo ogni riduzione o immobilizzazione.', tip: 'Frattura 3° distale diafisi omerale = Nervo RADIALE → MANO CADENTE!' },
    ch_o3: { id: 'ch_o3', area: 'Ortopedia', q: 'Come si distinguono la Frattura di Colles dalla Frattura di Goyrand (Smith) del radio distale, e la lesione di Monteggia dalla lesione di Galeazzi?', opts: ['Colles = caduta sul palmo (frammento dorsalizzato); Goyrand/Smith = caduta sul dorso (palmarizzato) · Monteggia = frattura ulna + lussazione prossimale capitello radiale; Galeazzi = frattura radio + lussazione distale ulna', 'Colles è sul dorso e Smith sul palmo', 'Monteggia è distale e Galeazzi è prossimale', 'Riguardano tutte la caviglia'], ans: 0, hint: 'Ricorda: "Monte = più in alto" (prossimale)!', rat: 'Nelle lesioni combinate dell’avambraccio va sempre studiata radiograficamente anche l’articolazione adiacente (gomito/polso) per non mancare la lussazione.', reg: 'Lo scafoide carpale ha alto rischio di pseudoartrosi per scarsa vascolarizzazione.', tip: 'Colles = palmo/dorsale · Smith = dorso/volare · Monteggia = ulna+gomito · Galeazzi = radio+polso!' },
    ch_o4: { id: 'ch_o4', area: 'Ortopedia', q: 'Anziana cade in casa presentando dolore all’anca, arto inferiore ACCORCIATO ed EXTRARUOTATO (frattura prossimale di femore). Quale scelta chirurgica distingue fratture mediali (collo) da laterali (pertrocanteriche)?', opts: ['Entrambe si trattano solo con riposo a letto per 2 mesi', 'Fratture mediali (collo femore) → protesi (alto rischio necrosi testa femorale); Fratture laterali (pertrocanteriche) → osteosintesi con chiodo endomidollare', 'Mediali → chiodo; Laterali → gesso circolare', 'Solo trazione transcheletrica definitiva'], ans: 1, hint: 'La vascolarizzazione della testa femorale è compromessa nelle fratture del collo!', rat: 'La chirurgia precoce evita la sindrome da allettamento (TVP, broncopolmoniti, decubiti); nelle mediali la testa va in necrosi ischemica quindi si protesizza.', reg: 'Dopo protesi d’anca educare a: NON accavallare le gambe, non flettere eccessivamente l’anca, usare alzawater.', tip: 'Femore prossimale: Mediali (collo) → PROTESI · Laterali (pertrocanteriche) → CHIODO!' },
    ch_o5: { id: 'ch_o5', area: 'Ortopedia', q: 'Nei distacchi epifisari pediatrici (Classificazione di Salter-Harris I–V), quale tipo è il più subdolo perché NON visibile alle RX standard (richiede RMN) e comporta grave rischio di arresto della crescita (epifisiodesi)?', opts: ['Tipo I (lungo la fisi)', 'Tipo II (fisi + metafisi)', 'Tipo V (lesione da compressione/schiacciamento della cartilagine di accrescimento)', 'Frattura a legno verde'], ans: 2, hint: 'Lo schiacciamento della fisi non sposta subito i monconi ma distrugge le cellule di crescita!', rat: 'Il Salter-Harris Tipo V è spesso invisibile alla radiografia iniziale ma causa saldatura precoce della fisi (epifisiodesi) e deformità angolari.', reg: 'Nelle fratture pediatriche ricorda anche la pronazione dolorosa (3–4 anni), risolta supinando l’avambraccio.', tip: 'Salter-Harris Tipo V = Compressione fisi · Invisibile a RX (serve RMN) · Rischio epifisiodesi!' },
    ch_o6: { id: 'ch_o6', area: 'Ortopedia', q: 'Un paziente con gesso chiuso all’avambraccio accusa dolore violentissimo resistente agli analgesici, edema teso delle dita, parestesie e pallore. Qual è l’emergenza e la finestra chirurgica per evitare la contrattura di Volkmann?', opts: ['Normale fastidio da gesso: alzare la dose di analgesici e aspettare domani', 'Sindrome Compartimentale (urgenza ischemica): rimuovere/aprire SUBITO il gesso, arto all’altezza del cuore e fasciotomia chirurgica entro 4–6 ore', 'Applicare ghiaccio stretto con fascia elastica', 'Far fare esercizi con pesi'], ans: 1, hint: 'La pressione nella loggia osteofibrosa blocca la perfusione muscolare!', rat: 'Oltre le 4–6 ore di ischemia compartimentale insorge necrosi muscolare irreversibile con retrazione ischemica di Volkmann.', reg: 'Monitorare sempre le 5 P (Pain, Pallor, Paresthesia, Paralysis, Pulselessness) e mobilità delle dita.', tip: 'Sindrome compartimentale = APRI SUBITO IL GESSO + Fasciotomia entro 4–6 ORE!' },
    ch_o7: { id: 'ch_o7', area: 'Ortopedia', q: 'Quali sono i 4 segni radiografici classici dell’Artrosi e quale manovra riduce la lussazione anteriore di spalla (con lesioni associate di Bankart e Hill-Sachs)?', opts: ['4 segni RX: riduzione rima articolare, sclerosi subcondrale, geodi, osteofiti · Riduzione spalla: tecnica di Kocher (trazione, extrarotazione, intrarotazione, adduzione) + tutore Velpeau/Desault 3 settimane', 'Solo osteoporosi diffusa · Manovra di Lasègue', '4 segni RX: fratture multiple · Bendaggio a 8', 'Solo versamento liquido · Manovra di Murphy'], ans: 0, hint: 'Artrosi = dolore meccanico al carico che migliora a riposo (al contrario dell’artrite!).', rat: 'Riduzione rima, sclerosi, geodi e osteofiti definiscono il quadro RX artrosico; Bankart (cercine glenoideo) e Hill-Sachs (testa omerale) accompagnano la lussazione anteriore di spalla.', reg: 'Ricorda: nella lussazione acromion-claveare il segno tipico è il "tasto di pianoforte".', tip: 'Artrosi RX = Rima ↓ · Sclerosi · Geodi · Osteofiti · Lussazione spalla = Manovra di KOCHER!' },
    ch_o8: { id: 'ch_o8', area: 'Ortopedia', q: 'Dopo trauma distorsivo al ginocchio con emartro, qual è l’esame GOLD STANDARD dopo la RX per valutare LCA e menischi, e cosa indica il riscontro di emartro con goccioline di grasso all’artrocentesi?', opts: ['Ecografia · semplice infiammazione', 'Risonanza Magnetica (RMN) per legamenti/menischi · Emartro con goccioline di grasso = FRATTURA ARTICOLARE (midollo osseo)', 'Solo TC senza mdc · artrite settica', 'Nessun esame serve dopo RX negativa'], ans: 1, hint: 'Il grasso nel liquido articolare proviene dal midollo osseo esposto da una rima di frattura!', rat: 'La RX esclude fratture, la RMN è il gold standard per legamenti (LCA/LCP/LCM) e menischi; l’artrocentesi distingue liquido giallo (infiammatorio), pus (settica), sangue (legamenti) e sangue+grasso (frattura articolare).', reg: 'Test clinici ginocchio: ballottamento rotuleo (versamento), Lachman/cassetto anteriore (LCA), Apley (menischi).', tip: 'Ginocchio = RX poi RMN (gold standard) · Sangue + goccioline grasso = FRATTURA ARTICOLARE!' },
    ch_o9: { id: 'ch_o9', area: 'Ortopedia', q: 'Come si distingue la Scoliosi strutturata dall’atteggiamento scoliotico (e con quali parametri RX si valuta), e quali manovre distinguono Lombosciatalgia (L5–S1) da Lombocruralgia (L3–L4)?', opts: ['Scoliosi: Test di Adams positivo (gibbo) + angolo di Cobb + Test di Risser (maturità cresta iliaca) · Lombosciatalgia (posteriore, sciatico) = Lasègue; Lombocruralgia (anteriore, femorale) = Wassermann', 'Atteggiamento scoliotico ha sempre gibbo fisso · Lasègue è per il braccio', 'Entrambe si valutano col segno di Trendelenburg', 'Risser misura l’angolo e Cobb l’età ossea'], ans: 0, hint: 'Adams = gibbo; Cobb = gradi della curva; Risser = ossificazione cresta iliaca (0–5).', rat: 'Nell’atteggiamento scoliotico la curva scompare flettendo il busto (Adams negativo); Lasègue stira lo sciatico (posteriore), Wassermann il femorale (anteriore).', reg: 'Scoliosi: <20° ginnastica, 20–40° corsetto/ortesi, >40° chirurgia.', tip: 'Scoliosi = Adams/Cobb/Risser · Sciatalgia = LASÈGUE (L5-S1) · Cruralgia = WASSERMANN (L3-L4)!' },
    ch_o10: { id: 'ch_o10', area: 'Ortopedia', q: 'Qual è la REGOLA D’ORO diagnostica davanti a una massa sospetta dei tessuti molli o dell’osso, e cosa distingue il politraumatizzato dal polifratturato?', opts: ['Asportare subito in ambulatorio senza imaging', 'MAI asportare una massa senza diagnosi: I livello (RX/eco) → II livello (TC/RM con mdc) → Biopsia · Politraumatizzato = ≥2 distretti con possibile compromissione vitale (vs polifratturato: ≥2 fratture senza compromissione vitale)', 'Fare subito la biopsia prima della RX', 'Politraumatizzato e polifratturato sono identici'], ans: 1, hint: 'Asportare un sarcoma senza biopsia compromette i compartimenti e il salvataggio dell’arto!', rat: 'L’iter rigoroso imaging → biopsia pianificata in centro dedicato evita disseminazioni; nel politrauma si applica ABCDE e Damage Control Orthopedic (DCO).', reg: 'Nei pazienti > 50 anni la prima ipotesi per lesione ossea sono le metastasi (mammella, rene, polmone, prostata, tiroide).', tip: 'Massa osso/tessuti molli = MAI asportare subito → RX/Eco → TC/RM mdc → BIOPSIA!' },

    /* ================= 4A. SALA PREOPERATORIA — HOLDING & PREPARAZIONE (6) ================= */
    ch_pre1: { id: 'ch_pre1', area: 'Sala Preoperatoria', q: 'Nella fase di Sign-In / Checklist Preoperatoria in area Holding, quali verifiche sono OBBLIGATORIE prima di portare il paziente sul tavolo operatorio?', opts: ['Solo controllare il nome del reparto', 'Identità attiva del paziente, lato/sede chirurgica marcata, consenso informato, imaging, farmaci (anticoagulanti/antiaggreganti), marcatura stomale se prevista e autotest apparecchiature/set conversione', 'Eseguire il digiuno solo dopo l’ingresso in sala', 'Rimuovere il consenso dalla cartella'], ans: 1, hint: 'Checklist di sicurezza pre-operatoria (Sign-In + preparazione sala)!', rat: 'La verifica strutturata azzera errori di lato, allergie, interazioni anticoagulanti e garantisce prontezza di defibrillatore e set di conversione open.', reg: 'Documentare ogni controllo prima dell’induzione anestesiologica.', tip: 'Sign-In Pre-Op = Identità · Lato/Sede · Consenso · Imaging · Anticoagulanti · Marcatura stomale!' },
    ch_pre2: { id: 'ch_pre2', area: 'Sala Preoperatoria', q: 'Quale preparazione preoperatoria del paziente segue le evidenze ERAS prima di un intervento di chirurgia maggiore?', opts: ['Digiuno assoluto di solidi e liquidi da 16 ore e purganti osmotici aggressivi', 'Stop solidi 6 ore prima, carico di carboidrati/liquidi chiari per bocca fino a 2 ore prima dell’induzione e limitazione rigorosa dei purganti osmotici irritanti', 'Somministrazione di oppioidi forti 12 ore prima', 'Nessuna informazione al paziente'], ans: 1, hint: 'Abolire il digiuno prolungato riduce lo stress metabolico e l’ileo post-operatorio!', rat: 'Il carico di carboidrati a -2h riduce insulino-resistenza post-operatoria e disidratazione; evitare purganti osmotici preserva gli elettroliti.', reg: 'Associare a valutazione del rischio anestesiologico (Scala ASA 1–6 + E) e preparazione psicologica.', tip: 'Pre-Op ERAS = Solidi -6h · Carboidrati/Liquidi -2h · NO purganti osmotici irritanti!' },
    ch_pre3: { id: 'ch_pre3', area: 'Sala Preoperatoria', q: 'Prima del docking in chirurgia robotica/laparoscopica, quali regole di posizionamento proteggono il paziente in Trendelenburg spinto (pelvi) e in decubito laterale "flank" (rene)?', opts: ['Usare shoulder braces rigidi in Trendelenburg e un cuscino nell’ascella in flank', 'Trendelenburg: superficie antiscivolo dedicata e MAI shoulder braces (AORN), protezione occhi/nervi; Flank: supporto toracico MAI nell’ascella, abduzione braccio < 90°, cinghia sul bacino (non sull’addome)', 'Non fissare il paziente sul tavolo', 'Mettere le braccia abdotte a 130°'], ans: 1, hint: 'Shoulder braces e cuscino ascellare lesionano il plesso brachiale!', rat: 'Un corretto posizionamento pre-docking previene lesioni nervose irreversibili, decubiti e scivolamenti (dopo il docking il tavolo non si muove!).', reg: 'Proteggere sempre occipite, spalle/gomiti, sacro, talloni e occhi.', tip: 'Posizionamento Pre-Op = NO shoulder braces · Flank: no ascella + braccio <90°!' },
    ch_pre4: { id: 'ch_pre4', area: 'Sala Preoperatoria', q: 'Un giovane di 24 anni è in area Preoperatoria per orchifunicolectomia inguinale per sospetto tumore del testicolo. Quale intervento infermieristico va verificato PRIMA dell’inizio di qualsiasi terapia?', opts: ['Eseguire prima una biopsia trans-scrotale in holding', 'Verificare che sia stata proposta/eseguita la crioconservazione del liquido seminale PRIMA di chirurgia/CHT/RT (e ricordare MAI biopsia trans-scrotale!)', 'Rimandare la crioconservazione dopo 6 cicli di chemioterapia', 'Non affrontare mai il tema fertilità'], ans: 1, hint: 'La preservazione della fertilità è prioritaria nei giovani uomini (15–40 anni)!', rat: 'Chirurgia e chemioterapia (es. BEP) possono compromettere la fertilità; la raccolta va sempre eseguita prima dei trattamenti.', reg: 'Approcciare il giovane con sensibilità, riservatezza e supporto psicologico.', tip: 'Pre-Op Testicolo = Crioconservazione del seme PRIMA di ogni terapia · MAI biopsia scrotale!' },
    ch_pre5: { id: 'ch_pre5', area: 'Sala Preoperatoria', q: 'Prima di portare in sala operatoria un paziente con una massa sospetta dell’osso o dei tessuti molli, quale regola preoperatoria è ASSOLUTA?', opts: ['Asportare subito la massa senza fare imaging né biopsia', 'MAI asportare una massa senza sapere cos’è: iter obbligatorio I livello (RX/eco) → II livello (TC/RM con mdc) → Biopsia istologica pianificata', 'Fare solo un emocromo prima dell’exeresi', 'Eseguire subito radioterapia senza diagnosi'], ans: 1, hint: 'Regola d’oro di oncologia ortopedica!', rat: 'Una resezione impropria contamina i compartimenti muscolari rendendo impossibile il salvataggio dell’arto.', reg: 'Coinvolgere team multidisciplinare per pianificazione chirurgica e protesi modulari.', tip: 'Pre-Op Masse Osso/Tessuti Molli = MAI asportare senza RX/Eco → TC/RM mdc → BIOPSIA!' },
    ch_pre6: { id: 'ch_pre6', area: 'Sala Preoperatoria', q: 'Quale tripla corrispondenza sui TIMING CHIRURGICI preoperatori (Urologia · Chirurgia Generale · Ortopedia) è completamente esatta?', opts: ['Torsione funicolo < 6 ore · Colecistite acuta VLS ≤ 72 ore · Fasciotomia compartimentale 4–6 ore (e cistectomia MIBC ≤ 90 giorni)', 'Torsione funicolo entro 48h · Colecistite dopo 3 settimane · Fasciotomia dopo 24h', 'Nessuna di queste patologie è tempo-dipendente', 'Cistectomia MIBC entro 2 anni'], ans: 0, hint: 'Tutti e 4 i tempi critici chirurgici delle tre materie insieme!', rat: 'Superare 6h nella torsione, 4–6h nella sindrome compartimentale, 72h nella colecistite o 90 gg nella MIBC peggiora drasticamente necrosi, complicanze e sopravvivenza.', reg: 'Riconoscere subito i casi tempo-dipendenti in Holding per dare priorità di sala.', tip: 'Timing Chirurgico = Torsione <6h · Compartimentale 4–6h · Colecistite ≤72h · MIBC ≤90gg!' },

    /* ================= 4B. SALA INTRAOPERATORIA — TAVOLO CENTRALE & EQUIPE (10) ================= */
    ch_s1: { id: 'ch_s1', area: 'Sala Intraoperatoria · Urologia', q: 'Durante una nefrectomia al tavolo operatorio, in quale ordine anatomico-chirurgico si isolano e si legano i vasi del peduncolo renale e perché?', opts: ['Prima la vena poi l’arteria per comodità', 'Sempre PRIMA l’arteria renale e poi la vena renale (anche se la vena è anteriore): legando prima la vena il sangue arterioso continuerebbe a pompare congestionando il rene fino a farlo rompere!', 'Si legano insieme all’uretere in un unico blocco', 'Non si legano mai i vasi renali'], ans: 1, hint: 'Pensa all’afflusso arterioso ad alta pressione vs deflusso venoso!', rat: 'Legare la vena con l’arteria ancora aperta intrappola sangue ad alta pressione nel parenchima renale causando congestione ed emorragia massiva.', reg: 'Ricorda che la vena renale decorre anteriormente rispetto all’arteria renale.', tip: 'Nefrectomia (Peduncolo renale) = Lega PRIMA l’ARTERIA, poi la VENA!' },
    ch_s2: { id: 'ch_s2', area: 'Sala Intraoperatoria · Endocrino', q: 'Durante una surrenalectomia per Feocromocitoma, quale vaso va tassativamente legato PER PRIMO prima di manipolare il tumore (al contrario del rene)?', opts: ['Prima l’arteria surrenalica', 'Tassativamente PRIMA la vena surrenalica principale, per bloccare la scarica massiva di catecolamine in circolo che scatenerebbe crisi ipertensive fulminanti e aritmie fatali!', 'Prima l’uretere omolaterale', 'Nessun ordine è necessario'], ans: 1, hint: 'Il feocromocitoma è pieno di adrenalina/noradrenalina pronta a riversarsi nel sangue venoso!', rat: 'Manipolare il feocromocitoma con la vena ancora aperta immette catecolamine in vena cava provocando crisi ipertensiva/aritmie mortali.', reg: 'Regola del 10% nel feocromocitoma: 10% maligno, 10% bilaterale, 10% extra-surrenalico.', tip: 'Feocromocitoma = Lega PRIMA la VENA surrenalica (blocca le catecolamine)!' },
    ch_s3: { id: 'ch_s3', area: 'Sala Intraoperatoria · Robotica', q: 'Durante chirurgia robot-assistita, quali regole intraoperatorie governano il DOCKING e l’uso di strumenti ed energia?', opts: ['Spostare il tavolo operatorio liberamente dopo il docking e inserire gli strumenti alla cieca', 'Dopo il docking NESSUN movimento del tavolo senza procedura; verificare integrità isolamento strumenti, inserire/rimuovere sempre sotto visione e attivare energia solo su bersaglio visibile', 'Attivare l’elettrobisturi fuori dal campo visivo per riscaldarlo', 'Ignorare il calore residuo e i cicli di vita dello strumento'], ans: 1, hint: 'Sicurezza strumenti ed energia al carrello paziente!', rat: 'Muovere il tavolo a bracci connessi lacera la parete/visceri; lesioni di isolamento e calore residuo causano ustioni occulte gravissime.', reg: 'Lo strumentista verbalizza nome dello strumento, braccio e conferma a ogni cambio.', tip: 'Intra-Op Robotica = NO movimenti tavolo dopo docking · Strumenti sotto visione · Verifica isolamento!' },
    ch_s4: { id: 'ch_s4', area: 'Sala Intraoperatoria · Robotica', q: 'Durante chirurgia robot-assistita scoppia un’emorragia arteriosa incontrollata che impone conversione open immediata. Qual è la sequenza corretta di Emergency Undocking in 5 passi?', opts: ['Spostare il letto con i bracci ancora attaccati', '1) Chiamata chiara (leadership) → 2) Stop energia/movimenti e rimuovere strumenti sotto visione → 3) Disconnettere bracci/porte → 4) Allontanare il carrello paziente → 5) Trattare/convertire open', 'Spegnere la corrente della sala lasciando gli strumenti chiusi nei tessuti', 'Attendere 15 minuti prima di chiamare l’equipe'], ans: 1, hint: 'Prima fermi energia e liberi gli strumenti, poi stacchi i bracci e allontani il carrello!', rat: 'Allontanare il carrello prima di liberare strumenti e porte lacererebbe gli organi e i trocar; la simulazione di team abbatte i tempi di conversione.', reg: 'Il set di conversione open e il defibrillatore devono essere sempre pronti e accessibili in sala.', tip: 'Emergency Undocking = 1.Chiama → 2.Stop & libera strumenti → 3.Scollega bracci → 4.Via carrello → 5.Converti!' },
    ch_s5: { id: 'ch_s5', area: 'Sala Intraoperatoria · Anestesia', q: 'Durante insufflazione di pneumoperitoneo con CO₂ in chirurgia laparoscopica/robotica, quali effetti fisiopatologici e segni d’allarme deve segnalare subito l’equipe di sala?', opts: ['Nessun effetto su ventilazione o circolo', 'Aumento pressioni ventilatorie (ridotta compliance polmonare), riduzione ritorno venoso, aumento PaCO₂ assorbita ed eventuale enfisema sottocutaneo', 'Solo abbassamento della pressione addominale', 'Scomparsa permanente della CO₂ espirata'], ans: 1, hint: 'La CO₂ spinge in alto il diaframma e viene assorbita dal peritoneo.', rat: 'Pneumoperitoneo + Trendelenburg spinto aumentano drasticamente le pressioni delle vie aeree e la CO₂ ematica richiedendo aggiustamenti ventilatori.', reg: 'Monitorare ETCO₂, pressioni di picco, SpO₂, emodinamica e cute/crepitii sottocutanei.', tip: 'Pneumoperitoneo CO₂ = Pressioni vie aeree ↑ · Ritorno venoso ↓ · CO₂ ↑ · Occhio a enfisema sottocutaneo!' },
    ch_s6: { id: 'ch_s6', area: 'Sala Intraoperatoria · Pancreas', q: 'Nella Duodeno-Cefalo-Pancreasectomia (Procedura di Whipple), quali sono le 3 anastomosi ricostruttive e quale rappresenta il rischio più catastrofico in caso di deiscenza?', opts: ['Solo gastro-digiunostomia, senza rischi', 'Pancreatico-digiunostomia (la più critica: la fistola pancreatica rilascia enzimi litici capaci di erodere arterie causando emorragie catastrofiche!), epatico-digiunostomia e gastro-digiunostomia', 'Anastomosi ileo-rettale e nefrostomia', 'Solo sutura del coledoco'], ans: 1, hint: 'I succhi pancreatici digeriscono letteralmente le pareti dei vasi adiacenti!', rat: 'La fistola pancreatica è la complicanza più temuta della Whipple; l’infermiere monitora strettamente qualità/quantità/amilasi dei drenaggi.', reg: 'In sala e in recovery segnalare subito drenaggio francamente ematico, biliare, enterico o torbido/pancreatico.', tip: 'Whipple = 3 anastomosi · La più critica è la PANCREATICO-DIGIUNOSTOMIA (fistola → emorragia)!' },
    ch_s7: { id: 'ch_s7', area: 'Sala Intraoperatoria · Colon-Retto', q: 'Nella chirurgia oncologica del colon-retto (emicolectomia sinistra / resezione anteriore), quali criteri oncologici vanno rispettati e quali due strutture anatomiche vanno salvaguardate con massima attenzione?', opts: ['Margini 1 mm e almeno 2 linfonodi; nessuna struttura a rischio', 'Margini indenni ≥ 5 cm (1–2 cm distale retto), legatura vasi all’origine, asportazione meso con ≥ 12 linfonodi; salvaguardare URETERE SINISTRO e CAPSULA SPLENICA (trazioni violente → splenectomia non programmata!)', 'Asportare sempre la milza preventivamente', 'La HIPEC si esegue a freddo (4°C)'], ans: 1, hint: 'Ricorda: minimo 12 linfonodi, uretere sinistro e milza (e HIPEC a 42°C!).', rat: 'L’esame di almeno 12 linfonodi definisce una stadiazione adeguata; nella carcinosi selezionata si esegue citoriduzione + HIPEC ipertermica a 42°C.', reg: 'Nella chirurgia gastrica oncologica si esegue invece linfoadenectomia D2 e ricostruzione ad Y secondo Roux contro il reflusso alcalino.', tip: 'Colon-retto = ≥ 12 linfonodi + Proteggi URETERE SX e MILZA · HIPEC = 42°C!' },
    ch_s8: { id: 'ch_s8', area: 'Sala Intraoperatoria · Vascolare', q: 'In Sala Intraoperatoria vascolare, qual è la differenza tecnica tra riparazione Open dell’AAA e procedura Endovascolare (EVAR), e quale complicanza specifica richiede follow-up Angio-TC dopo EVAR?', opts: ['Open: laparotomia, clampaggio aortico e innesto sintetico Dacron/PTFE con Prolene; EVAR: stent-graft in Nitinolo per via femorale sotto fluoroscopia (minore morbilità, ma rischio di ENDOLEAK)', 'EVAR richiede sempre apertura toracica e clampaggio aortico', 'Open non usa mai protesi', 'Dopo EVAR non serve alcun follow-up'], ans: 0, hint: 'Endoleak = persistenza di flusso ematico nella sacca aneurismatica attorno allo stent-graft!', rat: 'L’EVAR esclude la sacca senza laparotomia riducendo morbilità immediata ma richiede Angio-TC periodiche per intercettare eventuali endoleak.', reg: 'Monitorare polsi periferici, colore/temperatura piedi, diuresi e pressione arteriosa.', tip: 'AAA Open = Clampaggio + Dacron/PTFE · EVAR = Via femorale + Stent-graft (follow-up ENDOLEAK)!' },
    ch_s9: { id: 'ch_s9', area: 'Sala Intraoperatoria · Ortopedia', q: 'In Sala Intraoperatoria traumatologica, davanti a una frattura esposta ad alta energia (Gustilo-Anderson Tipo III) o a un politraumatizzato instabile (Damage Control Orthopedic - DCO), qual è il mezzo di sintesi di scelta immediato?', opts: ['Gesso chiuso circolare senza lavaggio', 'Lavaggio abbondante, debridement, antibiotico EV e FISSATORE ESTERNO (stabilizzazione rapida che riduce sanguinamento, dolore e danno ai tessuti molli rimandando la sintesi definitiva)', 'Protesi totale d’anca in urgenza immediata', 'Solo bendaggio elastico morbido'], ans: 1, hint: 'Damage Control = stabilizza in fretta con il minimo trauma chirurgico aggiuntivo!', rat: 'Il fissatore esterno consente accesso diretto alle ferite esposte e stabilizza rapidamente il politrauma senza un "second hit" chirurgico prolungato.', reg: 'Il chiodo endomidollare a cielo chiuso si usa invece nelle diafisi stabilizzate preservando l’ematoma di frattura.', tip: 'Frattura esposta Gustilo III / Politrauma DCO = Lavaggio + Antibiotico EV + FISSATORE ESTERNO!' },
    ch_s10: { id: 'ch_s10', area: 'Sala Intraoperatoria · Ortopedia', q: 'In chirurgia protesica della spalla (omartrosi anziano con cuffia dei rotatori non funzionante), perché si impianta una protesi INVERSA e quali strutture devono essere obbligatoriamente integre?', opts: ['Richiede una cuffia dei rotatori perfetta', 'La protesi inversa (testa sulla glena) sfrutta il braccio di leva del MUSCOLO DELTOIDE: richiede obbligatoriamente muscolo deltoide e nervo circonflesso (ascellare) integri', 'Non usa alcun muscolo della spalla', 'Richiede solo il nervo radiale integro'], ans: 1, hint: 'Senza cuffia, è il deltoide che solleva il braccio!', rat: 'Invertendo la geometria articolare, il deltoide vicaria la cuffia dei rotatori lesionata; un danno al nervo ascellare controindica l’impianto.', reg: 'In chirurgia mammaria, invece, il linfonodo sentinella negativo evita lo svuotamento ascellare prevenendo il linfedema.', tip: 'Protesi inversa spalla = Richiede DELTOIDE + NERVO CIRCONFLESSO (ascellare) integri!' },

    /* ================= 4C. SALA POSTOPERATORIA — RECOVERY ROOM & RISVEGLIO (6) ================= */
    ch_post1: { id: 'ch_post1', area: 'Sala Postoperatoria', q: 'Al trasferimento del paziente in Recovery Room (Sign-Out), come si struttura il passaggio di consegne SBAR e quale complicanza respiratoria va vigilata subito dopo chirurgia pelvica in Trendelenburg spinto?', opts: ['Consegne verbali sommarie senza documenti', 'SBAR: Situazione, Background (comorbilità/perdite/eventi), Assessment (vie aeree/circolo/dolore/urine/drenaggi/cute), Raccomandazioni · Vigilare EDEMA FACCIALE E DELLE VIE AEREE post-Trendelenburg!', 'Controllare solo il nome del paziente', 'Rimuovere subito il saturimetro'], ans: 1, hint: 'La posizione a testa in giù prolungata imbibisce i tessuti di volto e glottide!', rat: 'L’handover SBAR elimina omissioni critiche; dopo Trendelenburg spinto l’edema laringeo può causare dispnea/stridore all’estubazione.', reg: 'Controllare anche punti di pressione cutanea, mobilità/nervi periferici e diuresi.', tip: 'Sign-Out = SBAR completo · Post-Trendelenburg = Sorveglia EDEMA VIE AEREE!' },
    ch_post2: { id: 'ch_post2', area: 'Sala Postoperatoria', q: 'In Recovery Room, come va impostata la gestione del Dolore Post-Operatorio (DPO) e come si previene l’atelettasia polmonare basale?', opts: ['Analgesia solo "al bisogno" quando il paziente piange e allettamento rigido', 'Terapia antalgica a dosi e orari fissi schematizzati (es. elastomero EV o epidurale continua, MAI solo al bisogno) + mobilizzazione precoce e spirometro d’incentivo (Triflow) contro atelettasia', 'Solo paracetamolo 1 volta al giorno', 'Sospendere l’analgesia appena sveglio'], ans: 1, hint: 'Il dolore va trattato come un’infezione mantenendo livelli costanti!', rat: 'Il dolore non controllato limita gli atti respiratori causando collasso alveolare (atelettasia), iperglicemia da stress e tachicardia.', reg: 'Applicare i pilastri post-op ERAS: rimozione precoce SNG/CV/drenaggi e alimentazione precoce.', tip: 'DPO = A orari fissi (elastomero/epidurale, MAI al bisogno) · Atelettasia = Triflow + Mobilizzazione!' },
    ch_post3: { id: 'ch_post3', area: 'Sala Postoperatoria', q: 'In Recovery Room osservi i flaconi di drenaggio di 3 operati: uno diventa francamente ematico vivo con FC 118 bpm, uno è torbido/ricco di amilasi dopo Whipple, uno è salivare dopo esofagectomia. Cosa segnalano?', opts: ['Tutti e tre sono reperti normali di guarigione', '1) Emorragia post-operatoria (ripristino volemico + re-intervento emostasi); 2) Fistola pancreatica (rischio erosione arteriosa!); 3) Deiscenza esofagea (rischio mediastinite acuta, mortalità 50%!)', 'Solo semplice sieroma benigno', 'Basta chiudere i drenaggi'], ans: 1, hint: 'La tachicardia precoce (100–110+ bpm) + drenaggio rosso vivo è il primo campanello di emorragia!', rat: 'Intercettare precocemente la qualità dei drenaggi (ematico, biliare, pancreatico, enterico/salivare) salva la vita del paziente chirurgico.', reg: 'Annotare sempre volume orario, colore e consistenza nei drenaggi e rilevare PV stretti.', tip: 'Drenaggi S.O. = Ematico+FC↑ (Emorragia) · Amilasi↑ (Fistola Whipple) · Salivare (Mediastinite)!' },
    ch_post4: { id: 'ch_post4', area: 'Sala Postoperatoria', q: 'Qual è la regola assistenziale corretta per i dispositivi urologici nel post-operatorio immediato di Prostatectomia Radicale rispetto alla TURP?', opts: ['In prostatectomia radicale irrigare sempre con forza il catetere', 'Prostatectomia radicale: drenaggio libero con sacca sotto la vescica, evitare trazioni/disconnessioni e NON irrigare senza indicazione/protocollo (protegge l’anastomosi uretro-vescicale!); TURP: 3 vie con lavaggio continuo (Diuresi = Drenato − Irrigato)', 'Rimuovere il catetere della prostatectomia dopo 2 ore', 'Pinzare entrambi i cateteri per 4 ore'], ans: 1, hint: 'Dopo prostatectomia radicale c’è una delicata anastomosi vescico-uretrale appena suturata!', rat: 'Trazioni o lavaggi forzati non prescritti possono danneggiare l’anastomosi vescico-uretrale; nella nefrectomia parziale si vigila ematuria e drenaggio.', reg: 'Educare poi agli esercizi del pavimento pelvico e ai segnali d’allarme alla dimissione.', tip: 'Post-Prostatectomia = Drenaggio libero · NO trazioni · NO irrigazione senza protocollo!' },
    ch_post5: { id: 'ch_post5', area: 'Sala Postoperatoria', q: 'Al risveglio in Recovery Room dopo tiroidectomia totale, il paziente sviluppa improvvisamente stridore inspiratorio acuto e cianosi (e nelle 24–48h successive compaiono parestesie periorali). Quali due complicanze post-op devi fronteggiare?', opts: ['Atelettasia e ileo paralitico', '1) Lesione BILATERALE nervi laringei ricorrenti (chiusura glottide → re-intubazione/tracheostomia d’urgenza!); 2) Ipocalcemia da ipoparatiroidismo (Chvostek/Trousseau → Calcio gluconato EV)', 'Solo faringite da tubo endotracheale', 'Trombosi venosa profonda'], ans: 1, hint: 'Prima le vie aeree (stridore acuto), poi la calcemia (Chvostek/Trousseau)!', rat: 'La paralisi bilaterale delle corde vocali è un’emergenza asfittica immediata; la devascolarizzazione paratiroidea provoca tetania ipocalcemica a 24–48h.', reg: 'Tenere sempre pronti kit vie aeree/tracheostomia e fiale di calcio gluconato al letto.', tip: 'Post-Tiroidectomia = Stridore (Ricorrente bilat. → Vie aeree!) + Parestesie (Ipocalcemia → Ca²⁺ EV)!' },
    ch_post6: { id: 'ch_post6', area: 'Sala Postoperatoria', q: 'Nel post-operatorio ortopedico e vascolare in Recovery Room, quali due controlli sono essenziali dopo Protesi Totale d’Anca e dopo EVAR (stent-graft aortico)?', opts: ['Nessun controllo specifico', 'Protesi d’anca: prevenire lussazione (non accavallare gambe, non flettere eccessivamente l’anca, alzawater) + profilassi TVP; EVAR: controllare polsi periferici/diuresi e programmare follow-up Angio-TC per rischio ENDOLEAK', 'Far accavallare subito le gambe dopo protesi d’anca', 'Non controllare mai i polsi pedidi dopo chirurgia vascolare'], ans: 1, hint: 'Lussazione/TVP nell’anca; polsi periferici/Endoleak nell’EVAR!', rat: 'La mobilizzazione protetta evita la lussazione protesica; il monitoraggio dei polsi pedidi e l’Angio-TC intercettano ischemia distale ed endoleak.', reg: 'Dopo gesso o osteosintesi sorvegliare sempre le 5 P contro la sindrome compartimentale.', tip: 'Post-Anca = No accavallare + Alzawater · Post-EVAR = Polsi pedidi + Angio-TC (Endoleak)!' },

    /* ================= 5. BOSS CLINICO CHIRURGIA — 8 DOMANDE DEDICATE ================= */
    ch_boss_1: { id: 'ch_boss_1', area: 'Boss Chirurgia · Urologia', q: 'Un paziente operato di cistectomia radicale o TURP ha catetere a 3 vie: 2.200 mL infusi e 2.700 mL drenati. Qual è la diuresi reale e perché il catetere NON va mai pinzato?', opts: ['500 mL; pinzare danneggia il lume del palloncino impedendone lo sgonfiaggio alla rimozione', '4.900 mL; si può pinzare sempre', '2.200 mL; si pinza per stimolare la vescica', '0 mL; non serve calcolarla'], ans: 0, hint: 'Drenato − Irrigato = Diuresi reale; take-home d’esame sui cateteri!', rat: 'Sottrarre il lavaggio garantisce monitoraggio renale esatto; la pinzatura causa malfunzionamento del canale di sgonfiaggio del palloncino.', reg: 'Verificare sempre pervietà, colore del drenato e presenza di coaguli.', tip: 'Diuresi = Drenato − Irrigato (500 mL) · Catetere = MAI pinzarlo!' },
    ch_boss_2: { id: 'ch_boss_2', area: 'Boss Chirurgia · Urologia', q: 'Quale combinazione di red flags urologiche richiede SEMPRE un’azione urgente tempo-dipendente?', opts: ['Idrocele indolore e varicocele asintomatico', 'Colica renale + febbre/brividi (urosepsi → derivazione urgente) e scroto acuto improvviso nel giovane (torsione funicolo → sala < 6 ore)', 'Semplice nicturia lieve', 'Calcolo renale asintomatico di 3 mm'], ans: 1, hint: 'Le due grandi emergenze tempo-dipendenti dell’urologia!', rat: 'Pielonefrite ostruttiva e torsione testicolare causano rispettivamente shock settico e perdita ischemica del testicolo se ritardate.', reg: 'In caso di torsione, la clinica prevale: non ritardare mai la sala operatoria!', tip: 'Emergenze Urologiche = Colica+Febbre (Urosepsi) & Torsione funicolo (< 6h)!' },
    ch_boss_3: { id: 'ch_boss_3', area: 'Boss Chirurgia · Generale', q: 'Dopo tiroidectomia totale compaiono improvvisamente stridore inspiratorio acuto, cianosi e dispnea severa subito dopo l’estubazione. Quale complicanza chirurgica sospetti?', opts: ['Lesione bilaterale dei nervi laringei ricorrenti con paralisi delle corde vocali sulla linea mediana e chiusura glottide: emergenza vie aeree (re-intubazione / tracheostomia urgente!)', 'Semplice ipocalcemia tardiva', 'Ileo paralitico', 'Atelettasia lieve'], ans: 0, hint: 'Unilaterale = disfonia; Bilaterale = chiusura rima glottide!', rat: 'La paralisi bilaterale in adduzione ostruisce acutamente le vie aeree al momento dell’estubazione.', reg: 'Tenere pronto kit vie aeree/tracheostomia e monitorare respiro, voce e calcemia (Chvostek/Trousseau).', tip: 'Post-tiroidectomia + stridore acuto = Lesione BILATERALE nervo ricorrente → Emergenza vie aeree!' },
    ch_boss_4: { id: 'ch_boss_4', area: 'Boss Chirurgia · Generale', q: 'Quale assetto recettoriale del carcinoma mammario ha prognosi più aggressiva e limitate terapie mirate, e qual è lo scopo della chemioterapia neoadiuvante?', opts: ['Luminal A · sostituire sempre la diagnosi', 'Triplo Negativo (assenza ER, PgR, HER2) · la neoadiuvante riduce la massa (downstaging) consentendo chirurgia conservativa (quadrantectomia + RT)', 'HER2+ · impedire il linfonodo sentinella', 'ER+/PgR+ · evitare l’esame istologico'], ans: 1, hint: 'Triplo Negativo = ER−, PgR−, HER2−; neoadiuvante = PRIMA dell’intervento!', rat: 'I tumori triplo negativi non rispondono né a ormonoterapia né a trastuzumab; la neoadiuvante riduce il volume tumorale migliorando la conservazione mammaria.', reg: 'Diagnosi basata sulla Tripla Valutazione: esame clinico + imaging (mammo/eco) + microistologia (core biopsy).', tip: 'Mammella = Triplo Negativo più aggressivo · Neoadiuvante = Downstaging pre-operatorio!' },
    ch_boss_5: { id: 'ch_boss_5', area: 'Boss Chirurgia · Generale', q: 'Quale segno clinico caratterizza il tumore della testa del pancreas rispetto alla colangite acuta?', opts: ['Testa del pancreas: ittero ostruttivo progressivo INDOLORE + colecisti distesa palpabile indolore (Segno di Courvoisier-Terrier); Colangite: dolore ipocondrio DX + febbre con brivido + ittero (Triade di Charcot)', 'Entrambi sono sempre febbrili e dolenti', 'Il tumore pancreatico dà sempre segno di Murphy positivo', 'La colangite non provoca mai ittero'], ans: 0, hint: 'Courvoisier-Terrier (indolore) vs Charcot (febbre+dolore+ittero)!', rat: 'L’ostruzione neoplastica lenta dilata la colecisti senza infiammazione dolorosa, a differenza della colangite suppurativa acuta.', reg: 'Nel tumore della testa resecabile (circa 20%) si esegue Duodeno-Cefalo-Pancreasectomia (Whipple).', tip: 'Pancreas testa = Ittero indolore + Courvoisier-Terrier · Colangite = Triade di Charcot!' },
    ch_boss_6: { id: 'ch_boss_6', area: 'Boss Chirurgia · Ortopedia', q: 'Quale delle seguenti associazioni ortopediche d’esame è COMPLETAMENTE CORRETTA?', opts: ['Diafisi omerale → nervo ulnare; Salter-Harris Tipo I → invisibile a RX', 'Diafisi omerale 3° distale → nervo radiale (mano cadente); Femore mediale → protesi / laterale → chiodo; Salter-Harris Tipo V → compressione (RMN); Sindrome compartimentale → fasciotomia entro 4–6h', 'Monteggia → polso; Galeazzi → gomito; Colles → dorso mano', 'Lombosciatalgia → Wassermann; Cruralgia → Lasègue'], ans: 1, hint: 'Verifica una per una tutte le 4 associazioni classiche di ortopedia!', rat: 'Tutti e 4 i cardini clinico-chirurgici di traumatologia corrispondono esattamente alle indicazioni ortopediche d’esame.', reg: 'Ricorda anche: 4 segni RX dell’artrosi = riduzione rima, sclerosi subcondrale, geodi e osteofiti.', tip: 'Omero→Radiale · Femore mediale→Protesi · SH-V→RMN · Compartimentale→4–6h!' },
    ch_boss_7: { id: 'ch_boss_7', area: 'Boss Chirurgia · Sala Operatoria', q: 'Confrontando nefrectomia e surrenalectomia per feocromocitoma in Sala Operatoria, qual è l’ordine esatto di legatura vascolare?', opts: ['In entrambe prima la vena e poi l’arteria', 'Nefrectomia: PRIMA arteria poi vena (evita congestione/rottura renale); Feocromocitoma: PRIMA vena surrenalica poi arterie (evita scarica massiva di catecolamine in circolo!)', 'In entrambe prima l’arteria', 'L’ordine non ha importanza chirurgica'], ans: 1, hint: 'Sono esattamente l’opposto l’uno dell’altro!', rat: 'Il razionale fisiopatologico è opposto: nel rene eviti l’iperafflusso arterioso bloccato, nel feocromocitoma blocchi il rilascio ormonale venoso.', reg: 'In sala robotica verificare inoltre emergenza undocking in 5 passi e corretto posizionamento.', tip: 'Rene = PRIMA ARTERIA · Feocromocitoma = PRIMA VENA!' },
    ch_boss_8: { id: 'ch_boss_8', area: 'Boss Chirurgia · Sala Operatoria', q: 'Quale affermazione sul tumore gastrico e sulle resezioni gastriche è corretta?', opts: ['La Linite Plastica è Borrmann Tipo I e si opera con gastrectomia distale', 'Classificazione di Lauren Tipo Diffuso ha "cellule ad anello con castone" (più aggressivo nei giovani); Linite Plastica è Borrmann IV → Gastrectomia Totale + linfoadenectomia D2 + ricostruzione su ansa a Y secondo Roux (evita reflusso alcalino)', 'I GIST si trattano solo con antibiotici', 'L’Helicobacter pylori non ha alcun legame con il cancro gastrico'], ans: 1, hint: 'Borrmann IV = parete rigida "a borraccia"; Roux-en-Y protegge l’esofago dalla bile!', rat: 'La ricostruzione esofago-digiunale su ansa a Y secondo Roux devia i succhi bilio-pancreatici prevenendo esofagite alcalina severa; i GIST (c-KIT/CD117) rispondono a Imatinib.', reg: 'La gastrectomia subtotale (75–80%) si riserva alle neoplasie dell’antro distale.', tip: 'Stomaco = Lauren Diffuso (anello castone) · Borrmann IV (Linite) → Totale + D2 + Y di Roux!' }
  };

  var WARD_QUESTIONS = {
    ch_uro: ['ch_u1', 'ch_u2', 'ch_u3', 'ch_u4', 'ch_u5', 'ch_u6', 'ch_u7', 'ch_u8', 'ch_u9', 'ch_u10'],
    ch_gen: ['ch_g1', 'ch_g2', 'ch_g3', 'ch_g4', 'ch_g5', 'ch_g6', 'ch_g7', 'ch_g8', 'ch_g9', 'ch_g10'],
    ch_orto: ['ch_o1', 'ch_o2', 'ch_o3', 'ch_o4', 'ch_o5', 'ch_o6', 'ch_o7', 'ch_o8', 'ch_o9', 'ch_o10'],
    ch_preop: ['ch_pre1', 'ch_pre2', 'ch_pre3', 'ch_pre4', 'ch_pre5', 'ch_pre6'],
    ch_sala: ['ch_s1', 'ch_s2', 'ch_s3', 'ch_s4', 'ch_s5', 'ch_s6', 'ch_s7', 'ch_s8', 'ch_s9', 'ch_s10'],
    ch_postop: ['ch_post1', 'ch_post2', 'ch_post3', 'ch_post4', 'ch_post5', 'ch_post6']
  };

  /* 24 Urgenze cliniche & intraoperatorie realistiche (6 per reparto) */
  var URGENCIES = {
    ch_uro: [
      { id: 'uch_u1', bedIdx: 0, title: 'Colica renale ostruente + febbre 39,2°C e brividi scuotenti', vitals: [{ l: 'TC', v: '39,2 °C!', a: true }, { l: 'PA', v: '92/56', a: true }, { l: 'FC', v: '122 bpm', a: true }], labs: 'Calcolo ureterale 8 mm con idronefrosi · WBC 19.400/µL.', handover: '🚨 Emergenza urosepsi: agisci subito!', qId: 'ch_u1' },
      { id: 'uch_u2', bedIdx: 1, title: 'Scroto acuto improvviso (19 anni): testicolo risalito', vitals: [{ l: 'NRS', v: '9/10 acuto', a: true }, { l: 'Cremast.', v: 'ASSENTE!', a: true }, { l: 'Esordio', v: '2 ore fa', a: true }], labs: 'Dolore improvviso violento con nausea e testicolo orizzontalizzato.', handover: '🚨 Finestra critica salva-testicolo!', qId: 'ch_u2' },
      { id: 'uch_u3', bedIdx: 2, title: 'Decompressione rapida in RUC con globo 1.400 mL e idronefrosi', vitals: [{ l: 'Globo', v: '1.400 mL!', a: true }, { l: 'PA', v: '104/62', a: true }, { l: 'K⁺', v: 'In calo', a: true }], labs: 'Rischio emorragia ex-vacuo e poliuria post-disostruttiva.', handover: '🚨 Applica lo svuotamento sicuro nella RUC!', qId: 'ch_u3' },
      { id: 'uch_u4', bedIdx: 3, title: 'Post-TURP: confusione acuta, bradicardia e lavaggio 3 vie', vitals: [{ l: 'Na⁺', v: '122 mEq/L!', a: true }, { l: 'FC', v: '48 bpm', a: true }, { l: 'Sacca', v: '2.550/2.000 mL', a: true }], labs: 'TURP monopolare conclusa da 1 ora · Sospetta Sindrome da TUR.', handover: '🚨 Calcola la diuresi reale e riconosci la Sindrome da TUR!', qId: 'ch_u4' },
      { id: 'uch_u5', bedIdx: 2, title: 'Catetere pinzato con difficoltà allo sgonfiaggio del palloncino', vitals: [{ l: 'Catetere', v: 'PINZATO!', a: true }, { l: 'Dolore', v: '6/10', a: true }, { l: 'Urine', v: 'Bloccate', a: true }], labs: 'Catetere vescicale 18 Fr ostruito/pinzato.', handover: '🚨 Applica le regole d’oro sul cateterismo!', qId: 'ch_u5' },
      { id: 'uch_u6', bedIdx: 0, title: 'Ematuria macroscopica indolore arteriosa in fumatore', vitals: [{ l: 'Urine', v: 'Rosso vivo!', a: true }, { l: 'Hb', v: '9,6 g/dL', a: true }, { l: 'Dolore', v: 'Assente' }], labs: 'Primo episodio di macroematuria indolore e intermittente.', handover: '🚨 Riconosci subito la red flag oncologica vescicale!', qId: 'ch_u6' }
    ],
    ch_gen: [
      { id: 'uch_g1', bedIdx: 0, title: 'Parestesie periorali + Chvostek e Trousseau post-tiroidectomia', vitals: [{ l: 'Ca²⁺', v: '6,8 mg/dL!', a: true }, { l: 'Mano', v: 'Spasmo carpale', a: true }, { l: 'Ore post-op', v: '28 h' }], labs: 'Tiroidectomia totale · Irritabilità neuromuscolare acuta.', handover: '🚨 Emergenza ipocalcemia post-tiroidectomia!', qId: 'ch_g3' },
      { id: 'uch_g2', bedIdx: 1, title: 'Edema a mantellina, giugulari turgide e dispnea acuta', vitals: [{ l: 'SpO₂', v: '89% AA', a: true }, { l: 'Collo/Viso', v: 'Edema + cianosi', a: true }, { l: 'FR', v: '28 atti/m', a: true }], labs: 'Massa mediastino anteriore nota · Ortopnea ingravescente.', handover: '🚨 Riconosci l’emergenza vascolare mediastinica!', qId: 'ch_g4' },
      { id: 'uch_g3', bedIdx: 2, title: 'Febbre 39°C con brivido, ittero e dolore ipocondrio DX', vitals: [{ l: 'TC', v: '39,0 °C!', a: true }, { l: 'Bilirubina', v: '6,2 mg/dL', a: true }, { l: 'PA', v: '96/60', a: true }], labs: 'Triade di Charcot completa · Calcolosi del coledoco.', handover: '🚨 Colangite acuta vs colecistite: decidi il percorso!', qId: 'ch_g6' },
      { id: 'uch_g4', bedIdx: 3, title: 'Dolore toracico e febbre in 3ª giornata post-esofagectomia', vitals: [{ l: 'TC', v: '38,8 °C!', a: true }, { l: 'FC', v: '124 bpm', a: true }, { l: 'Drenaggio', v: 'Torbido/salivare', a: true }], labs: 'Anastomosi intratoracica · Sospetta deiscenza/mediastinite.', handover: '🚨 Complicanza più temuta post-esofagectomia!', qId: 'ch_g5' },
      { id: 'uch_g5', bedIdx: 3, title: 'Dilatazione acuta del colon > 6 cm e shock in RCU', vitals: [{ l: 'Colon RX', v: '> 7,2 cm!', a: true }, { l: 'TC', v: '39,1 °C', a: true }, { l: 'PA', v: '86/52', a: true }], labs: 'Rettocolite ulcerosa severa · Atonia addominale e tachicardia.', handover: '🚨 Emergenza chirurgica nelle IBD!', qId: 'ch_g9' },
      { id: 'uch_g6', bedIdx: 2, title: 'AAA 6,2 cm in rapido accrescimento + calo polsi pedidi', vitals: [{ l: 'AAA', v: '6,2 cm!', a: true }, { l: 'PA', v: '176/98', a: true }, { l: 'ABI', v: '0,48!', a: true }], labs: 'Tensione parietale critica (Laplace T=P×r).', handover: '🚨 Verifica soglie AAA e arteriopatia periferica!', qId: 'ch_g10' }
    ],
    ch_orto: [
      { id: 'uch_o1', bedIdx: 0, title: 'Dolore violento e parestesie sotto gesso chiuso all’avambraccio', vitals: [{ l: 'NRS', v: '9/10 refrattario', a: true }, { l: 'Dita', v: 'Pallide/Tese!', a: true }, { l: 'Polso', v: 'Attenuato', a: true }], labs: 'Frattura avambraccio ingessata da 6 ore · Sospetta sindrome compartimentale.', handover: '🚨 Agisci prima delle 4–6 ore (no Volkmann)!', qId: 'ch_o6' },
      { id: 'uch_o2', bedIdx: 1, title: 'Mano cadente dopo frattura del 3° distale di diafisi omerale', vitals: [{ l: 'Polso/Dita', v: 'No estensione!', a: true }, { l: 'NRS', v: '7/10', a: true }, { l: 'PA', v: '132/80' }], labs: 'Deficit motorio acuto dell’arto superiore destro.', handover: '🚨 Identifica subito il nervo lesionato!', qId: 'ch_o2' },
      { id: 'uch_o3', bedIdx: 2, title: 'Anziana con arto inferiore accorciato ed extraruotato', vitals: [{ l: 'Arto DX', v: 'Extraruotato', a: true }, { l: 'RX', v: 'Frattura collo', a: true }, { l: 'NRS', v: '8/10', a: true }], labs: 'Frattura mediale del collo femorale · Valutazione chirurgica precoce.', handover: '🚨 Protesi vs Chiodo endomidollare!', qId: 'ch_o4' },
      { id: 'uch_o4', bedIdx: 3, title: 'Emartro con goccioline di grasso dopo distorsione ginocchio', vitals: [{ l: 'Artrocentesi', v: 'Sangue + Grasso!', a: true }, { l: 'Ginocchio', v: 'Teso/Dolente', a: true }, { l: 'NRS', v: '7/10', a: true }], labs: 'Trauma in valgo + rotazione esterna · Richiesta imaging.', handover: '🚨 Interpreta il liquido articolare e l’imaging gold standard!', qId: 'ch_o8' },
      { id: 'uch_o5', bedIdx: 1, title: 'Lussazione anteriore di spalla con deformità acuta', vitals: [{ l: 'Spalla', v: 'Deformità acuta', a: true }, { l: 'NRS', v: '9/10', a: true }, { l: 'Polso rad.', v: 'Presente' }], labs: 'Caduta con arto abdotto ed extraruotato · RX conferma lussazione.', handover: '🚨 Scegli manovra riduttiva e immobilizzazione!', qId: 'ch_o7' },
      { id: 'uch_o6', bedIdx: 3, title: 'Bambino con trauma caviglia: RX negativa ma dolore forte alla fisi', vitals: [{ l: 'RX', v: 'Apparente OK', a: true }, { l: 'Fisi', v: 'Compressione!', a: true }, { l: 'NRS', v: '7/10', a: true }], labs: 'Sospetto distacco epifisario Salter-Harris Tipo V.', handover: '🚨 Non farti ingannare dalla RX negativa!', qId: 'ch_o5' }
    ],
    ch_preop: [
      { id: 'uch_pre1', bedIdx: 0, title: 'Manca la marcatura del lato e verifica anticoagulanti in Holding!', vitals: [{ l: 'Lato', v: 'NON MARCATO!', a: true }, { l: 'Consenso', v: 'Da verificare', a: true }, { l: 'S.O.', v: 'Tra 15 min', a: true }], labs: 'Paziente in barella preoperatoria pronto per ingresso in sala.', handover: '🚨 Completa subito il Sign-In Preoperatorio!', qId: 'ch_pre1' },
      { id: 'uch_pre2', bedIdx: 1, title: 'Shoulder braces montati sul tavolo prima del Trendelenburg!', vitals: [{ l: 'Posizione', v: 'Trendelenburg', a: true }, { l: 'Spalle', v: 'Braces rigidi!', a: true }, { l: 'Rischio', v: 'Plesso brachiale', a: true }], labs: 'Preparazione pre-docking per chirurgia pelvica robotica.', handover: '🚨 Correggi subito il posizionamento AORN!', qId: 'ch_pre3' },
      { id: 'uch_pre3', bedIdx: 0, title: 'Giovane (24 aa) per orchifunicolectomia: fertilità non discussa!', vitals: [{ l: 'Età', v: '24 anni', a: true }, { l: 'Seme', v: 'NON conservato', a: true }, { l: 'Intervento', v: 'Inguinale', a: true }], labs: 'Nodulo testicolare sospetto · Pre-operatorio immediato.', handover: '🚨 Intervento prioritario prima di chirurgia/CHT!', qId: 'ch_pre4' },
      { id: 'uch_pre4', bedIdx: 1, title: 'Richiesta asportazione diretta di massa ossea senza biopsia!', vitals: [{ l: 'Massa', v: 'Femore distale', a: true }, { l: 'Biopsia', v: 'NON ESEGUITA!', a: true }, { l: 'RM mdc', v: 'Mancante', a: true }], labs: 'Sospetto tumore muscoloscheletrico in Holding.', handover: '🚨 Applica la regola d’oro preoperatoria!', qId: 'ch_pre5' }
    ],
    ch_sala: [
      { id: 'uch_s1', bedIdx: 0, title: 'Emorragia arteriosa improvvisa in chirurgia robotica!', vitals: [{ l: 'PA', v: '76/44!', a: true }, { l: 'FC', v: '134 bpm', a: true }, { l: 'Robot', v: 'DOCKED!', a: true }], labs: 'Necessaria conversione open immediata al tavolo centrale.', handover: '🚨 Esegui la sequenza Emergency Undocking in 5 passi!', qId: 'ch_s4' },
      { id: 'uch_s2', bedIdx: 0, title: 'Picco ipertensivo 230/130 mmHg in chirurgia surrenalica', vitals: [{ l: 'PA', v: '230/130!', a: true }, { l: 'FC', v: '142 bpm', a: true }, { l: 'Tumore', v: 'Feocromocitoma', a: true }], labs: 'Scarica catecolaminica alla manipolazione del surrene.', handover: '🚨 Verifica l’ordine obbligatorio di legatura vascolare!', qId: 'ch_s2' },
      { id: 'uch_s3', bedIdx: 0, title: 'Isolamento peduncolo renale durante nefrectomia', vitals: [{ l: 'Peduncolo', v: 'Vena anteriore', a: true }, { l: 'PA', v: '112/68' }, { l: 'SpO₂', v: '99%' }], labs: 'Il primo chirurgo chiede conferma della sequenza vascolare.', handover: '🚨 Prima arteria o prima vena nel rene?', qId: 'ch_s1' },
      { id: 'uch_s4', bedIdx: 0, title: 'Aumento pressioni ventilatorie e ETCO₂ 56 mmHg in pneumoperitoneo', vitals: [{ l: 'P picco', v: '38 cmH₂O!', a: true }, { l: 'ETCO₂', v: '56 mmHg!', a: true }, { l: 'Collo', v: 'Crepitio cutaneo', a: true }], labs: 'Trendelenburg spinto + insufflazione CO₂ prolungata.', handover: '🚨 Segnala subito gli effetti del pneumoperitoneo!', qId: 'ch_s5' },
      { id: 'uch_s5', bedIdx: 0, title: 'Fase ricostruttiva Whipple: controllo anastomosi ad alto rischio', vitals: [{ l: 'Intervento', v: 'Whipple (DPC)', a: true }, { l: 'PA', v: '106/64' }, { l: 'Hb', v: '9,8 g/dL' }], labs: 'Confezionamento delle 3 anastomosi e posizionamento drenaggi.', handover: '🚨 Quale delle 3 anastomosi ha rischio emorragico catastrofico?', qId: 'ch_s6' },
      { id: 'uch_s6', bedIdx: 0, title: 'Politrauma instabile con frattura esposta Gustilo Tipo III', vitals: [{ l: 'PA', v: '84/50!', a: true }, { l: 'Ferita', v: 'Esposta > 10 cm', a: true }, { l: 'Protocollo', v: 'Damage Control', a: true }], labs: 'Stabilizzazione ortopedica rapida salvavita al tavolo.', handover: '🚨 Scegli il mezzo di sintesi del Damage Control (DCO)!', qId: 'ch_s9' }
    ],
    ch_postop: [
      { id: 'uch_post1', bedIdx: 0, title: 'Stridore inspiratorio acuto al risveglio post-tiroidectomia!', vitals: [{ l: 'SpO₂', v: '84%!', a: true }, { l: 'Respiro', v: 'STRIDORE!', a: true }, { l: 'Intervento', v: 'Tiroidectomia', a: true }], labs: 'Paziente appena estubato in Recovery Room.', handover: '🚨 Emergenza vie aeree da lesione bilaterale ricorrente!', qId: 'ch_post5' },
      { id: 'uch_post2', bedIdx: 1, title: 'Drenaggio ematico rosso vivo 350 mL/h + FC 122 bpm in Recovery', vitals: [{ l: 'FC', v: '122 bpm!', a: true }, { l: 'PA', v: '88/54!', a: true }, { l: 'Drenaggio', v: 'ROSSO VIVO!', a: true }], labs: 'Post-op addominale maggiore · Allarme emorragia/fistola.', handover: '🚨 Riconosci l’emergenza dai drenaggi post-op!', qId: 'ch_post3' },
      { id: 'uch_post3', bedIdx: 0, title: 'Edema facciale e dispnea post-Trendelenburg spinto + SBAR', vitals: [{ l: 'Volto/Glottide', v: 'Edema!', a: true }, { l: 'SpO₂', v: '90% O₂', a: true }, { l: 'Sign-Out', v: 'Richiesto', a: true }], labs: 'Prostatectomia robotica conclusa da 20 minuti.', handover: '🚨 Applica Sign-Out SBAR e sorveglianza vie aeree!', qId: 'ch_post1' },
      { id: 'uch_post4', bedIdx: 1, title: 'Dolore post-operatorio 8/10 e respiro superficiale in Recovery', vitals: [{ l: 'NRS', v: '8/10!', a: true }, { l: 'FR', v: '26 superf.', a: true }, { l: 'SpO₂', v: '91%', a: true }], labs: 'Rischio atelettasia basale e risposta da stress.', handover: '🚨 Imposta DPO a orari fissi e prevenzione atelettasia!', qId: 'ch_post2' }
    ]
  };

  var STUDY_SHEETS = [
    { id: 'ch_0', title: '00. Numeri d’Oro — Chirurgia (Uro · Gen · Orto · S.O.)', html: '<div class="study-card"><h3>Soglie Chiave di Chirurgia</h3><div class="table-wrap"><table class="clin-table"><tr><th>Ambito</th><th>Regola d’Oro / Valore Esatto</th></tr><tr><td>Urologia · Urgenze</td><td>Torsione funicolo <strong>&lt; 6 ore</strong> · Colica + Febbre = <strong>Urosepsi</strong> · Cistectomia MIBC <strong>≤ 90 gg</strong></td></tr><tr><td>Urologia · Cateteri/TURP</td><td>Diuresi = <strong>Drenato − Irrigato</strong> · <strong>1 Fr = 0,33 mm</strong> · <strong>MAI pinzare</strong> il catetere</td></tr><tr><td>Chirurgia Generale</td><td>Colecistite VLS <strong>≤ 72h</strong> (Murphy) · Colangite = <strong>Charcot</strong> · AAA elettivo <strong>≥ 5,0–5,5 cm</strong> · ABI <strong>&lt; 0,9</strong></td></tr><tr><td>Chirurgia · Colon &amp; HCC</td><td>Colon: margini <strong>≥ 5 cm</strong>, <strong>≥ 12 linfonodi</strong>, HIPEC <strong>42°C</strong> · HCC Milano: <strong>1 ≤ 5 cm</strong> o <strong>3 ≤ 3 cm</strong></td></tr><tr><td>Ortopedia</td><td>Compartimentale → fasciotomia <strong>4–6h</strong> · Omero → <strong>Radiale</strong> · SH-V → <strong>RMN</strong> · Femore mediale → <strong>Protesi</strong></td></tr><tr><td>Sala Operatoria</td><td>Rene: <strong>PRIMA Arteria</strong> · Feocromocitoma: <strong>PRIMA Vena</strong> · Emergency Undocking <strong>5 passi</strong></td></tr></table></div></div>' },
    { id: 'ch_1', title: '01. Urologia Clinica & Assistenza', html: '<div class="study-card"><ul><li><strong>Urgenze:</strong> colica + febbre (urosepsi → derivazione); torsione funicolo (&lt;6h, riflesso cremasterico assente vs orchiepididimite Prehn+); RUA vs RUC (svuotamento frazionato 500–600 mL contro ex-vacuo + bilancio poliuria).</li><li><strong>Oncologia:</strong> ematuria indolore → vescica (TURB, BCG, cistectomia ≤90 gg); testicolo → orchifunicolectomia inguinale (MAI biopsia scrotale!) + crioconservazione seme prima; PSA organo-specifico (certezza = biopsia); RCC → nefrectomia parziale + IO/TKI.</li><li><strong>Cateteri &amp; TURP:</strong> 1 Fr = 0,33 mm; MAI pinzare; urina prima di gonfiare palloncino; Diuresi reale = Drenato − Irrigato; Sindrome da TUR = iponatriemia.</li></ul></div>' },
    { id: 'ch_2', title: '02. Chirurgia Generale, Endocrina & Vascolare', html: '<div class="study-card"><ul><li><strong>Perioperatorio:</strong> ASA 1–6 (+E); ERAS (carboidrati -2h, epidurale no oppioidi, fluidi euvolemici, normotermia); DPO a orari fissi; Triflow contro atelettasia.</li><li><strong>Torace &amp; Endocrino:</strong> SVCS (edema a mantellina), timoma→miastenia; post-tiroidectomia: ipocalcemia (Chvostek/Trousseau → calcio gluconato EV) e lesione bilaterale nervo ricorrente (asfissia).</li><li><strong>Dig. &amp; EPB:</strong> Esofago squamoso (alto) vs adeno/Barrett (basso, deiscenza→mediastinite); Stomaco Borrmann IV/Lauren diffuso/Y di Roux; Colecistite Murphy ≤72h; Colangite Charcot→ERCP; Pancreas testa Courvoisier-Terrier; Whipple (fistola pancreatica!).</li><li><strong>Colon, IBD &amp; Vascolare:</strong> Colon DX anemia vs SX occlusione; Crohn conservativa vs RCU proctocolectomia curativa (megacolon &gt;6 cm); AAA Laplace T=P×r (≥5–5,5 cm), ABI &lt;0,9.</li></ul></div>' },
    { id: 'ch_3', title: '03. Ortopedia & Traumatologia', html: '<div class="study-card"><ul><li><strong>Definizioni &amp; Nervi:</strong> Distorsione (temporanea) vs Lussazione (completa/permanente); Tutore/Ortesi/Ausilio; diafisi omerale → nervo radiale (mano cadente).</li><li><strong>Fratture:</strong> Colles (palmo/dorsale) vs Smith (dorso/volare); Monteggia (ulna+gomito) vs Galeazzi (radio+polso); Femore mediale → protesi, laterale → chiodo; Salter-Harris Tipo V (compressione, serve RMN, epifisiodesi); Sindrome compartimentale → aprire gesso + fasciotomia 4–6h.</li><li><strong>Artrosi, Rachide &amp; Tumori:</strong> 4 segni RX (rima ↓, sclerosi, geodi, osteofiti); spalla Kocher + Velpeau; ginocchio RMN gold standard (sangue+grasso = frattura articolare); scoliosi Adams/Cobb/Risser; Lasègue (L5–S1) vs Wassermann (L3–L4); masse: MAI asportare prima di RX/TC-RM/Biopsia.</li></ul></div>' },
    { id: 'ch_4', title: '04. Percorso Sala Operatoria (Pre · Intra · Post)', html: '<div class="study-card"><ul><li><strong>Preoperatoria:</strong> Sign-In (identità, lato/sede, consenso, anticoagulanti, marcatura stomale), ASA 1–6 (+E), ERAS (-6h solidi, -2h CHO), Trendelenburg (NO shoulder braces) / Flank (no ascella, braccio &lt;90°), crioconservazione seme prima, masse MAI senza biopsia.</li><li><strong>Intraoperatoria:</strong> Rene (PRIMA arteria), Feocromocitoma (PRIMA vena), Docking/energia sotto visione, Emergency Undocking 5 passi, CO₂ pneumoperitoneo, Whipple 3 anastomosi, Colon ≥12 linfonodi + uretere SX/milza + HIPEC 42°C, AAA Open vs EVAR, Gustilo III/DCO fissatore esterno, protesi inversa deltoide+circonflesso.</li><li><strong>Postoperatoria (Recovery):</strong> Sign-Out SBAR, edema vie aeree post-Trendelenburg, DPO a orari fissi + Triflow, drenaggi (ematico/biliare/pancreatico/salivare), post-tiroidectomia (stridore ricorrente + Chvostek/Trousseau), post-prostatectomia (no irrigazioni senza protocollo), post-anca &amp; EVAR Endoleak.</li></ul></div>' }
  ];

  var MEDAL_LIST = [
    { id: 'uro', name: 'Urologia', icon: '💧' },
    { id: 'gen', name: 'Chirurgia Generale', icon: '🔪' },
    { id: 'orto', name: 'Ortopedia & Trauma', icon: '🦴' },
    { id: 'preop', name: 'Sala Preoperatoria', icon: '📋' },
    { id: 'sala', name: 'Sala Intraoperatoria', icon: '🏥' },
    { id: 'postop', name: 'Sala Postoperatoria', icon: '🩺' }
  ];

  var ROOMS = {
    ch_esterno: {
      name: 'PIAZZALE OSPEDALE CHIRURGIA', isExterior: true,
      doors: [
        { x: 9, y: 5, to: 'ch_hall', tx: 10, ty: 11, label: 'INGRESSO', color: '#0284c7' },
        { x: 10, y: 5, to: 'ch_hall', tx: 10, ty: 11, label: 'INGRESSO', color: '#0284c7' }
      ],
      props: [
        { x: 2, y: 7, kind: 'tree' }, { x: 3, y: 10, kind: 'tree' },
        { x: 16, y: 7, kind: 'tree' }, { x: 17, y: 10, kind: 'tree' },
        { x: 6, y: 9, kind: 'bench' }, { x: 13, y: 9, kind: 'bench' },
        { x: 7, y: 6, kind: 'lamp' }, { x: 12, y: 6, kind: 'lamp' },
        { x: 14, y: 6, w: 3, h: 2, kind: 'ambulance' },
        { x: 4, y: 6, kind: 'flowerbed' }
      ],
      npcs: []
    },
    ch_hall: {
      name: 'HALL CHIRURGIA',
      floor: '#f8fafc', floorAlt: '#e2e8f0', wall: '#1e3a5f', wallTop: '#0284c7',
      pc: { x: 4, y: 3, sheetId: 'ch_0', label: 'PC Numeri d’Oro Chirurgia' },
      coffee: { x: 15, y: 3, label: 'Macchinetta del Caffè' },
      doors: [
        { x: 10, y: 1, to: 'ch_boss', tx: 10, ty: 11, label: 'BOSS CLINICO', color: '#dc2626' },
        { x: 1, y: 4, to: 'ch_uro', tx: 17, ty: 7, label: 'UROLOGIA', color: '#0284c7' },
        { x: 18, y: 4, to: 'ch_gen', tx: 2, ty: 7, label: 'CHIR. GEN.', color: '#0d9488' },
        { x: 1, y: 9, to: 'ch_orto', tx: 17, ty: 7, label: 'ORTOPEDIA', color: '#d97706' },
        { x: 18, y: 9, to: 'ch_preop', tx: 2, ty: 7, label: 'SALA OP.', color: '#16a34a' },
        { x: 10, y: 12, to: 'ch_esterno', tx: 10, ty: 7, label: 'USCITA', color: '#16a34a' }
      ],
      props: [
        { x: 9, y: 6, w: 3, h: 1, kind: 'reception', label: 'RECEPTION · CHIRURGIA' },
        { x: 3, y: 2, kind: 'plant' }, { x: 16, y: 2, kind: 'plant' },
        { x: 5, y: 11, kind: 'chair' }, { x: 6, y: 11, kind: 'chair' },
        { x: 7, y: 2, kind: 'gel' }, { x: 12, y: 2, kind: 'gel' }
      ],
      npcs: [{ id: 'ch_rec', name: 'Nicole', role: 'Assistente Reception', x: 10, y: 5, style: 'receptionist', isGuide: true, qs: [] }]
    },
    ch_uro: {
      name: 'UROLOGIA', floor: '#eff6ff', floorAlt: '#dbeafe', wall: '#1d4ed8', wallTop: '#3b82f6', medal: 'uro', medalName: 'Medaglia Urologia',
      pc: { x: 7, y: 2, sheetId: 'ch_1', label: 'Postazione Inf. · PC Urologia' },
      labStation: { x: 10, y: 2, type: 'uro', icon: '💧', color: '#0284c7', shortLabel: 'URO LAB', label: 'Uro Lab · Diuresi 3 Vie & Cateteri' },
      egaMachine: { x: 13, y: 2, label: 'Analizzatore EGA / Esami' },
      doors: [{ x: 18, y: 7, to: 'ch_hall', tx: 2, ty: 4, label: 'HALL', color: '#334155' }],
      props: [
        { x: 5, y: 2, kind: 'cabinet' }, { x: 15, y: 2, kind: 'gel' }, { x: 16, y: 2, kind: 'bin' },
        { x: 3, y: 4, kind: 'bed' }, { x: 3, y: 9, kind: 'bed' }, { x: 15, y: 4, kind: 'bed' }, { x: 15, y: 10, kind: 'bed' },
        { x: 2, y: 4, kind: 'ecg' }, { x: 16, y: 4, kind: 'screen' },
        { x: 9, y: 11, kind: 'trolley' }, { x: 11, y: 11, kind: 'chair' }, { x: 12, y: 11, kind: 'chair' }
      ],
      npcs: [{ id: 'ch_doc_u', name: 'Dr. Zefiro', role: 'Urologo · Medaglia', x: 10, y: 5, style: 'surgeon', qs: WARD_QUESTIONS.ch_uro }]
    },
    ch_gen: {
      name: 'CHIRURGIA GENERALE', floor: '#ecfdf5', floorAlt: '#d1fae5', wall: '#0f766e', wallTop: '#14b8a6', medal: 'gen', medalName: 'Medaglia Chirurgia Generale',
      pc: { x: 7, y: 2, sheetId: 'ch_2', label: 'Postazione Inf. · PC Chir. Gen.' },
      labStation: { x: 10, y: 2, type: 'chir', icon: '🔪', color: '#0d9488', shortLabel: 'CHIR LAB', label: 'Chir Lab · ASA, ERAS & Segni Clinici' },
      egaMachine: { x: 13, y: 2, label: 'Analizzatore EGA / Esami' },
      doors: [{ x: 1, y: 7, to: 'ch_hall', tx: 17, ty: 4, label: 'HALL', color: '#334155' }],
      props: [
        { x: 5, y: 2, kind: 'cabinet' }, { x: 15, y: 2, kind: 'gel' }, { x: 16, y: 2, kind: 'crash' },
        { x: 4, y: 4, kind: 'bed' }, { x: 4, y: 10, kind: 'bed' }, { x: 16, y: 4, kind: 'bed' }, { x: 16, y: 10, kind: 'bed' },
        { x: 5, y: 4, kind: 'screen' }, { x: 15, y: 10, kind: 'ecg' },
        { x: 9, y: 11, kind: 'trolley' }, { x: 11, y: 11, kind: 'chair' }, { x: 12, y: 11, kind: 'chair' }
      ],
      npcs: [{ id: 'ch_doc_g', name: 'Dott.ssa Aurora', role: 'Chirurga Generale · Medaglia', x: 10, y: 5, style: 'surgeon', qs: WARD_QUESTIONS.ch_gen }]
    },
    ch_orto: {
      name: 'ORTOPEDIA & TRAUMATOLOGIA', floor: '#fffbeb', floorAlt: '#fef3c7', wall: '#b45309', wallTop: '#f59e0b', medal: 'orto', medalName: 'Medaglia Ortopedia',
      pc: { x: 7, y: 2, sheetId: 'ch_3', label: 'Postazione Inf. · PC Ortopedia' },
      labStation: { x: 10, y: 2, type: 'trauma', icon: '🦴', color: '#d97706', shortLabel: 'TRAUMA LAB', label: 'Trauma Lab · RX, Fratture & Test' },
      egaMachine: { x: 13, y: 2, label: 'Analizzatore EGA / Esami' },
      doors: [{ x: 18, y: 7, to: 'ch_hall', tx: 2, ty: 9, label: 'HALL', color: '#334155' }],
      props: [
        { x: 5, y: 2, kind: 'cabinet' }, { x: 15, y: 2, kind: 'gel' }, { x: 16, y: 2, kind: 'bin' },
        { x: 3, y: 4, kind: 'bed' }, { x: 3, y: 9, kind: 'bed' }, { x: 15, y: 4, kind: 'bed' }, { x: 15, y: 10, kind: 'bed' },
        { x: 2, y: 4, kind: 'screen' }, { x: 16, y: 4, kind: 'ecg' },
        { x: 9, y: 11, kind: 'trolley' }, { x: 11, y: 11, kind: 'chair' }, { x: 12, y: 11, kind: 'chair' }
      ],
      npcs: [{ id: 'ch_doc_o', name: 'Dr. Drago', role: 'Ortopedico · Medaglia', x: 10, y: 5, style: 'anesth', qs: WARD_QUESTIONS.ch_orto }]
    },
    ch_preop: {
      name: 'SALA PREOPERATORIA · HOLDING', floor: '#f0f9ff', floorAlt: '#e0f2fe', wall: '#0369a1', wallTop: '#0ea5e9',
      medal: 'preop', medalName: 'Medaglia Preoperatoria',
      curtainTheme: {
        main: '#bae6fd', pleat: '#38bdf8', dark: '#0284c7',
        bays: [
          { x: 4, y: 4, w: 2, h: 1, label: 'BOX PRE-OP 1' },
          { x: 14, y: 10, w: 2, h: 1, label: 'BOX PRE-OP 2' }
        ]
      },
      zoneSign: {
        wallTitle: '📋 AREA PREOPERATORIA · HOLDING',
        accent: '#38bdf8', textCol: '#e0f2fe',
        floorTitle: 'PRE-OPERATORIA · HOLDING',
        floorSub: 'SIGN-IN · ASA · ERAS  |  INTRAOPERATORIA ▶',
        floorY: 8.2,
        floorBg: 'rgba(2, 132, 199, 0.10)', floorBorder: 'rgba(2, 132, 199, 0.34)', floorTextCol: '#0369a1'
      },
      pc: { x: 7, y: 2, sheetId: 'ch_4', label: 'PC Checklist Sign-In & ASA' },
      labStation: { x: 10, y: 2, type: 'preop_ch', icon: '📋', color: '#0284c7', shortLabel: 'PRE-OP LAB', label: 'Pre-Op Lab · Sign-In & Posizionamento' },
      egaMachine: { x: 13, y: 2, label: 'Analizzatore Esami Pre-Op' },
      doors: [
        { x: 1, y: 7, to: 'ch_hall', tx: 17, ty: 9, label: 'HALL', color: '#334155' },
        { x: 18, y: 7, to: 'ch_sala', tx: 2, ty: 7, label: 'INTRAOP. ▶', color: '#16a34a' }
      ],
      props: [
        { x: 5, y: 2, kind: 'cabinet' }, { x: 15, y: 2, kind: 'gel' }, { x: 16, y: 2, kind: 'crash' },
        { x: 4, y: 4, kind: 'bed' }, { x: 5, y: 4, kind: 'ecg' },
        { x: 15, y: 10, kind: 'bed' }, { x: 14, y: 10, kind: 'screen' },
        { x: 9, y: 11, kind: 'trolley' }, { x: 11, y: 11, kind: 'bin' }
      ],
      npcs: [{ id: 'ch_doc_pre', name: 'Dott.ssa Nicole', role: 'Anestesista Pre-Op · Medaglia', x: 10, y: 5, style: 'anesth', qs: WARD_QUESTIONS.ch_preop }]
    },
    ch_sala: {
      name: 'SALA INTRAOPERATORIA', floor: '#ecfdf5', floorAlt: '#d1fae5', wall: '#065f46', wallTop: '#10b981',
      medal: 'sala', medalName: 'Medaglia Intraoperatoria', isOperatingRoom: true,
      zoneSign: {
        wallTitle: '🏥 SALA INTRAOPERATORIA · STERILE',
        accent: '#4ade80', textCol: '#dcfce7'
      },
      pc: { x: 7, y: 2, sheetId: 'ch_4', label: 'PC Cartella Operatoria' },
      orLab: { x: 10, y: 7, type: 'sala_ch', icon: '🏥', color: '#16a34a', shortLabel: 'TAVOLO S.O.', label: 'Tavolo Operatorio · Procedure Chirurgiche' },
      egaMachine: { x: 13, y: 2, label: 'Emogas Intraoperatorio (EGA)' },
      doors: [
        { x: 1, y: 7, to: 'ch_preop', tx: 17, ty: 7, label: '◀ PRE-OP', color: '#0284c7' },
        { x: 18, y: 7, to: 'ch_postop', tx: 2, ty: 7, label: 'POST-OP ▶', color: '#0d9488' }
      ],
      props: [
        { x: 4, y: 2, kind: 'cabinet' }, { x: 5, y: 2, kind: 'cabinet' },
        { x: 15, y: 2, kind: 'gel' }, { x: 16, y: 2, kind: 'crash' },
        { x: 8, y: 6, kind: 'ecg' },        // Torre Anestesia / Monitor Multiparametrico
        { x: 12, y: 6, kind: 'trolley' },   // Servitore Strumenti Chirurgici Sterili
        { x: 12, y: 8, kind: 'trolley' },   // Carrello Robotica / Elettrobisturi
        { x: 10, y: 7, kind: 'optable' },   // UNICO TAVOLO OPERATORIO AL CENTRO!
        { x: 10, y: 7, kind: 'scialitica', overhead: true }, // Lampada Scialitica sul tavolo!
        { x: 4, y: 11, kind: 'bin' }, { x: 15, y: 11, kind: 'cabinet' }
      ],
      npcs: [{ id: 'ch_doc_s', name: 'Dr. Orione', role: 'Primo Chirurgo · Medaglia', x: 10, y: 5, style: 'surgeon', qs: WARD_QUESTIONS.ch_sala }]
    },
    ch_postop: {
      name: 'SALA POSTOPERATORIA · RECOVERY ROOM', floor: '#f0fdfa', floorAlt: '#ccfbf1', wall: '#0f766e', wallTop: '#14b8a6',
      medal: 'postop', medalName: 'Medaglia Postoperatoria',
      curtainTheme: {
        main: '#99f6e4', pleat: '#14b8a6', dark: '#0f766e',
        bays: [
          { x: 4, y: 4, w: 2, h: 1, label: 'BOX RISVEGLIO 1' },
          { x: 14, y: 10, w: 2, h: 1, label: 'BOX RISVEGLIO 2' }
        ]
      },
      zoneSign: {
        wallTitle: '🩺 AREA POSTOPERATORIA · RECOVERY',
        accent: '#2dd4bf', textCol: '#ccfbf1',
        floorTitle: 'POST-OPERATORIA · RECOVERY',
        floorSub: '◀ INTRAOP.  |  RISVEGLIO & SBAR  |  ▼ HALL',
        floorY: 8.2,
        floorBg: 'rgba(13, 148, 136, 0.11)', floorBorder: 'rgba(13, 148, 136, 0.36)', floorTextCol: '#0f766e'
      },
      pc: { x: 7, y: 2, sheetId: 'ch_4', label: 'PC Handover SBAR & Drenaggi' },
      labStation: { x: 10, y: 2, type: 'postop_ch', icon: '🩺', color: '#0d9488', shortLabel: 'POST-OP LAB', label: 'Post-Op Lab · Drenaggi & Recovery Room' },
      egaMachine: { x: 13, y: 2, label: 'Analizzatore EGA Risveglio' },
      doors: [
        { x: 1, y: 7, to: 'ch_sala', tx: 17, ty: 7, label: '◀ INTRAOP.', color: '#16a34a' },
        { x: 10, y: 12, to: 'ch_hall', tx: 17, ty: 9, label: 'HALL', color: '#334155' }
      ],
      props: [
        { x: 5, y: 2, kind: 'cabinet' }, { x: 15, y: 2, kind: 'gel' }, { x: 16, y: 2, kind: 'crash' },
        { x: 4, y: 4, kind: 'bed' }, { x: 5, y: 4, kind: 'ecg' },
        { x: 15, y: 10, kind: 'bed' }, { x: 14, y: 10, kind: 'ecg' },
        { x: 4, y: 10, kind: 'trolley' }, { x: 16, y: 4, kind: 'cabinet' }
      ],
      npcs: [{ id: 'ch_doc_post', name: 'Dott.ssa Fenice', role: 'Anestesista Recovery · Medaglia', x: 10, y: 5, style: 'anesth', qs: WARD_QUESTIONS.ch_postop }]
    },
    ch_boss: {
      name: 'BOSS CLINICO · CHIRURGIA', floor: '#78350f', floorAlt: '#92400e', wall: '#451a03', wallTop: '#b45309',
      doors: [{ x: 10, y: 12, to: 'ch_hall', tx: 10, ty: 2, label: 'HALL', color: '#334155' }],
      props: [{ x: 3, y: 2, kind: 'plant' }, { x: 16, y: 2, kind: 'plant' }],
      npcs: [{ id: 'ch_boss_npc', name: 'BOSS CLINICO', role: 'Esame Finale Chirurgia (8 Round)', x: 10, y: 5, style: 'boss', isBoss: true, qs: ['ch_boss_1', 'ch_boss_2', 'ch_boss_3', 'ch_boss_4', 'ch_boss_5', 'ch_boss_6', 'ch_boss_7', 'ch_boss_8'] }]
    }
  };

  var BED_PATIENTS = {
    ch_uro: [
      { x: 3, y: 4, name: 'Letto 1 — Sig. Andrea Stellari', role: 'Colica renale & Urosepsi', bedStyle: 'oxygen', hair: '#475569', qId: 'ch_u1', note: 'Calcolo ureterale ostruente: vigila TC e brividi (urosepsi!).' },
      { x: 3, y: 9, name: 'Letto 2 — Sig. Stefano Prati', role: 'Scroto acuto · 19 anni', bedStyle: 'normal', hair: '#1e293b', qId: 'ch_u2', note: 'Escludere subito torsione funicolo (<6h) vs orchiepididimite.' },
      { x: 15, y: 4, name: 'Letto 3 — Sig.ra Nicole Alba', role: 'RUC & Cateterismo', bedStyle: 'drain', hair: '#92400e', qId: 'ch_u3', note: 'Svuotamento frazionato 500–600 mL contro emorragia ex-vacuo.' },
      { x: 15, y: 10, name: 'Letto 4 — Sig. Solis Brezza', role: 'Post-TURP · Lavaggio 3 vie', bedStyle: 'drain', hair: '#cbd5e1', qId: 'ch_u4', note: 'Diuresi reale = Drenato − Irrigato; MAI pinzare il catetere.' }
    ],
    ch_gen: [
      { x: 4, y: 4, name: 'Letto 1 — Sig.ra Nicole Cielo', role: 'Post-Tiroidectomia totale', bedStyle: 'oxygen', hair: '#7c2d12', qId: 'ch_g3', note: 'Sorveglia Chvostek/Trousseau (ipocalcemia) e respiro/voce.' },
      { x: 4, y: 10, name: 'Letto 2 — Sig. Vento Raggi', role: 'Mediastino · SVCS', bedStyle: 'oxygen', hair: '#334155', qId: 'ch_g4', note: 'Edema a mantellina e giugulari turgide: emergenza VCS.' },
      { x: 16, y: 4, name: 'Letto 3 — Sig.ra Gemma Onda', role: 'Colecistite & Via Biliare', bedStyle: 'normal', hair: '#b45309', qId: 'ch_g6', note: 'Segno di Murphy ≤72h VLS vs Triade di Charcot (ERCP).' },
      { x: 16, y: 10, name: 'Letto 4 — Sig. Quercia Lago', role: 'Colon-Retto & IBD', bedStyle: 'drain', hair: '#475569', qId: 'ch_g8', note: 'Protocollo ERAS, controllo drenaggi e alvo post-op.' }
    ],
    ch_orto: [
      { x: 3, y: 4, name: 'Letto 1 — Sig. Scintilla Marea', role: 'Gesso chiuso avambraccio', bedStyle: 'cast', hair: '#1e293b', qId: 'ch_o6', note: 'Monitoraggio stretto 5 P contro sindrome compartimentale (4–6h).' },
      { x: 3, y: 9, name: 'Letto 2 — Sig.ra Perla Fioralba', role: 'Frattura diafisi omerale', bedStyle: 'cast', hair: '#78350f', qId: 'ch_o2', note: 'Controllo estensione polso/dita (nervo radiale → mano cadente).' },
      { x: 15, y: 4, name: 'Letto 3 — Sig.ra Alba Smeraldi', role: 'Frattura collo femorale', bedStyle: 'cast', hair: '#cbd5e1', qId: 'ch_o4', note: 'Frattura mediale → protesi; educazione prevenzione lussazione.' },
      { x: 15, y: 10, name: 'Letto 4 — Sig. Drago Nebbia', role: 'Trauma ginocchio & Rachide', bedStyle: 'cast', hair: '#451a03', qId: 'ch_o8', note: 'RX poi RMN gold standard; artrocentesi e test clinici.' }
    ],
    ch_preop: [
      { x: 4, y: 4, name: 'Barella Pre-Op 1 — Sig. Andrea Raggi', role: 'Sign-In & ASA · Holding', bedStyle: 'normal', hair: '#475569', qId: 'ch_pre1', note: 'Verifica identità, lato marcato, consenso, ERAS -2h e profilo coagulativo!' },
      { x: 15, y: 10, name: 'Barella Pre-Op 2 — Sig.ra Nicole Brezza', role: 'Posizionamento & Preparazione', bedStyle: 'normal', hair: '#7c2d12', qId: 'ch_pre3', note: 'Trendelenburg (NO shoulder braces) vs Flank (no ascella, braccio <90°).' }
    ],
    ch_sala: [
      { x: 10, y: 7, name: 'Tavolo Operatorio — Paziente Chirurgico', role: 'Intervento in Corso · Equipe S.O.', bedStyle: 'or', hair: '#475569', qId: 'ch_s1', note: 'Tavolo centrale sotto scialitica: gestisci tempi chirurgici (Uro/Gen/Orto), docking/undocking ed emergenze intraoperatorie!' }
    ],
    ch_postop: [
      { x: 4, y: 4, name: 'Risveglio 1 — Sig. Stefano Smeraldi', role: 'Recovery Room · Vie Aeree & SBAR', bedStyle: 'oxygen', hair: '#1e293b', qId: 'ch_post1', note: 'Handover SBAR, sorveglianza edema vie aeree post-Trendelenburg e stridore.' },
      { x: 15, y: 10, name: 'Risveglio 2 — Sig.ra Gemma Stellari', role: 'Recovery Room · Drenaggi & DPO', bedStyle: 'drain', hair: '#92400e', qId: 'ch_post3', note: 'Monitora colore/quantità drenaggi (ematico/biliare/pancreatico) e DPO a orari fissi.' }
    ]
  };

  var CCE_DATA = {
    ch_uro: [
      { bed: 'Letto 1', patient: 'Sig. Andrea Stellari (54 anni)', dx: 'Litiasi ureterale ostruente SX', op: 'Monitoraggio / derivazione', day: '1ª giornata', vitals: [{ l: 'TC', v: '37,4 °C' }, { l: 'NRS', v: '5/10' }, { l: 'Diuresi', v: 'Regolare' }], labs: 'Creatinina 1,2 · WBC 10.200/µL.', devices: 'CVP 18G · Filtrazione urine.', handover: 'Allertare subito se febbre/brividi (urosepsi!).' },
      { bed: 'Letto 2', patient: 'Sig. Stefano Prati (19 anni)', dx: 'Scroto acuto in valutazione', op: 'Fast-track chirurgico', day: 'Ingresso', vitals: [{ l: 'PA', v: '124/76' }, { l: 'FC', v: '94 bpm' }, { l: 'NRS', v: '7/10', a: true }], labs: 'Eco color-Doppler in corso.', devices: 'CVP 18G · Digiuno pre-op.', handover: 'Finestra critica torsione funicolo < 6 ore!' },
      { bed: 'Letto 3', patient: 'Sig.ra Nicole Alba (71 anni)', dx: 'Ritenzione urinaria cronica', op: 'Decompressione frazionata', day: '1ª giornata', vitals: [{ l: 'Globo', v: '1.100 mL' }, { l: 'PA', v: '134/78' }, { l: 'K⁺', v: '4,0 mEq/L' }], labs: 'Idroureteronefrosi bilaterale.', devices: 'Foley silicone 18 Fr.', handover: 'Svuotamento lento 500–600 mL + bilancio per poliuria.' },
      { bed: 'Letto 4', patient: 'Sig. Solis Brezza (68 anni)', dx: 'IPB · Post-TURP', op: 'Irrigazione vescicale 3 vie', day: '1ª giornata', vitals: [{ l: 'Irrigato', v: '2.000 mL' }, { l: 'Drenato', v: '2.450 mL' }, { l: 'Colore', v: 'Rosa chiaro' }], labs: 'Na⁺ 137 mEq/L · Hb 12,1 g/dL.', devices: 'Dufour 3 vie (MAI pinzare!).', handover: 'Calcolare diuresi reale (Drenato − Irrigato) e sorvegliare coaguli.' }
    ],
    ch_gen: [
      { bed: 'Letto 1', patient: 'Sig.ra Nicole Cielo (49 anni)', dx: 'Carcinoma papillare tiroide', op: 'Tiroidectomia totale', day: '1ª giornata', vitals: [{ l: 'PA', v: '122/74' }, { l: 'Voce', v: 'Normale' }, { l: 'Ca²⁺', v: '8,4 mg/dL' }], labs: 'PTH in monitoraggio · Ferita asciutta.', devices: 'Redon cervicale · Kit calcemia pronto.', handover: 'Controllare Chvostek, Trousseau e pervietà vie aeree.' },
      { bed: 'Letto 2', patient: 'Sig. Vento Raggi (62 anni)', dx: 'Massa mediastino anteriore', op: 'Stadiazione & biopsia', day: '2ª giornata', vitals: [{ l: 'SpO₂', v: '95% O₂' }, { l: 'FR', v: '20 atti/m' }, { l: 'PA', v: '136/82' }], labs: 'TC torace mdc programmata.', devices: 'CVP 18G · Posizione semiseduta.', handover: 'Sorveglianza edema a mantellina e dispnea (SVCS).' },
      { bed: 'Letto 3', patient: 'Sig.ra Gemma Onda (58 anni)', dx: 'Colecistite acuta litiasica', op: 'VLS entro 72h', day: '0ª giornata', vitals: [{ l: 'TC', v: '37,8 °C' }, { l: 'Murphy', v: 'Positivo', a: true }, { l: 'PA', v: '128/78' }], labs: 'WBC 13.400 · Bilirubina 1,1.', devices: 'CVP 18G · Digiuno ERAS.', handover: 'Segnalare subito ittero o brividi (Triade di Charcot).' },
      { bed: 'Letto 4', patient: 'Sig. Quercia Lago (66 anni)', dx: 'Neoplasia colon sinistro', op: 'Emicolectomia SX · ERAS', day: '2ª giornata', vitals: [{ l: 'PA', v: '124/76' }, { l: 'DPO', v: '2/10 (elastomero)' }, { l: 'Triflow', v: 'Eseguito' }], labs: 'Hb 11,4 g/dL · PCR in calo.', devices: 'Epidurale continua · Drenaggio sieroso.', handover: 'Mobilizzazione precoce, analgesia a orari fissi e controllo drenaggio.' }
    ],
    ch_orto: [
      { bed: 'Letto 1', patient: 'Sig. Scintilla Marea (34 anni)', dx: 'Frattura radio-ulna', op: 'Apparecchio gessato chiuso', day: '0ª giornata', vitals: [{ l: '5 P', v: 'In controllo' }, { l: 'NRS', v: '4/10' }, { l: 'Dita', v: 'Rosee/Calde' }], labs: 'RX controllo post-riduzione OK.', devices: 'Arto sollevato · Mobilizzazione dita.', handover: 'Allarme immediato se dolore refrattario/parestesie (compartimentale!).' },
      { bed: 'Letto 2', patient: 'Sig.ra Perla Fioralba (47 anni)', dx: 'Frattura 3° distale omero', op: 'Valutazione osteosintesi', day: '1ª giornata', vitals: [{ l: 'N. Radiale', v: 'Integro' }, { l: 'PA', v: '126/76' }, { l: 'NRS', v: '4/10' }], labs: 'Hb 12,8 g/dL.', devices: 'Tutore braccio · Ghiaccio locale.', handover: 'Controllare estensione polso e dita a ogni turno.' },
      { bed: 'Letto 3', patient: 'Sig.ra Alba Smeraldi (79 anni)', dx: 'Frattura mediale collo femore', op: 'Protesi totale d’anca', day: '2ª giornata', vitals: [{ l: 'PA', v: '134/78' }, { l: 'Hb', v: '10,6 g/dL' }, { l: 'EBPM', v: 'In corso' }], labs: 'RX protesi in sede.', devices: 'Alzawater · Calze antitrombo.', handover: 'NON accavallare le gambe; mobilizzazione assistita precoce.' },
      { bed: 'Letto 4', patient: 'Sig. Drago Nebbia (41 anni)', dx: 'Trauma distorsivo ginocchio', op: 'Artrocentesi & RMN', day: '1ª giornata', vitals: [{ l: 'PA', v: '122/74' }, { l: 'Ballott.', v: 'Positivo' }, { l: 'NRS', v: '3/10' }], labs: 'RX negativa per fratture grossolane.', devices: 'Tutore ginocchio · Ghiaccio.', handover: 'RMN gold standard per LCA/menischi.' }
    ],
    ch_preop: [
      { bed: 'Pre-Op 1', patient: 'Sig. Andrea Raggi (56 anni)', dx: 'Preparazione chirurgia maggiore', op: 'Checklist Sign-In & ASA 2', day: 'Pre-operatorio', vitals: [{ l: 'PA', v: '128/76' }, { l: 'ASA', v: 'Classe 2' }, { l: 'CHO -2h', v: 'Eseguito ✓' }], labs: 'INR 1,04 · PLT 230k · Hb 13,4.', devices: 'CVP 18G · Lato chirurgico marcato.', handover: 'Completare Sign-In e verifica anticoagulanti/consenso prima dell’ingresso in Intraoperatoria.' },
      { bed: 'Pre-Op 2', patient: 'Sig.ra Nicole Brezza (61 anni)', dx: 'Chirurgia pelvica/renale robotica', op: 'Posizionamento Pre-Docking', day: 'Pre-operatorio', vitals: [{ l: 'PA', v: '122/74' }, { l: 'SpO₂', v: '99% AA' }, { l: 'Antiscivolo', v: 'Pronto ✓' }], labs: 'Imaging e gruppo sanguigno confermati.', devices: 'Marcatura stomale verificata.', handover: 'NO shoulder braces in Trendelenburg; in Flank supporto toracico MAI nell’ascella!' }
    ],
    ch_sala: [
      { bed: 'Tavolo S.O.', patient: 'Paziente Chirurgico Centrale (58 anni)', dx: 'Intervento multidisciplinare (Uro / Gen / Orto)', op: 'Sala Intraoperatoria · Robotica & Open', day: 'Intra-operatorio', vitals: [{ l: 'PA', v: '116/70 mmHg' }, { l: 'FC', v: '74 bpm' }, { l: 'SpO₂', v: '99% IOT' }, { l: 'ETCO₂', v: '36 mmHg' }], labs: 'Checklist Time-Out confermata · Gruppo & Emocomponenti pronti.', devices: 'Tavolo centrale + Scialitica · Torre Anestesia · Set Conversione Open.', handover: 'Solo equipe chirurgica in sala: verificare legature vascolari, docking/undocking, pneumoperitoneo e conteggi!' }
    ],
    ch_postop: [
      { bed: 'Risveglio 1', patient: 'Sig. Stefano Smeraldi (63 anni)', dx: 'Post-op robotico / tiroidectomia', op: 'Recovery Room · Monitoraggio', day: 'Post-operatorio 0h', vitals: [{ l: 'SpO₂', v: '96% O₂' }, { l: 'PA', v: '130/78' }, { l: 'NRS', v: '3/10 (elastomero)' }], labs: 'Sign-Out SBAR eseguito · Kit calcio & vie aeree pronti.', devices: 'Monitor ECG/SpO₂ · Catetere libero.', handover: 'Vigila edema vie aeree post-Trendelenburg, stridore, Chvostek/Trousseau e pervietà catetere.' },
      { bed: 'Risveglio 2', patient: 'Sig.ra Gemma Stellari (66 anni)', dx: 'Post-op addominale / protesica', op: 'Recovery Room · Drenaggi & DPO', day: 'Post-operatorio 0h', vitals: [{ l: 'PA', v: '118/72' }, { l: 'FC', v: '84 bpm' }, { l: 'Drenaggio', v: 'Sieroso 40 mL' }], labs: 'Hb 11,6 g/dL · Lattati 1,2.', devices: 'Epidurale continua · Triflow pronto.', handover: 'Analgesia a orari fissi, sorveglianza drenaggi (ematico/biliare/pancreatico) e polsi periferici.' }
    ]
  };

  var AMBIENT_STAFF = {
    ch_esterno: [{ id: 'ch_ext_1', name: 'Passante', role: 'Cittadino', style: 'visitor', speed: 0.36, wps: [[5, 11], [15, 11]], wpIdx: 0, x: 5 * TILE, y: 11 * TILE, dir: 'right', msg: 'Buon turno nel blocco Chirurgia! 4 reparti: Urologia, Chirurgia Generale, Ortopedia e Sala Operatoria!' }],
    ch_hall: [
      { id: 'ch_oss_1', name: 'OSS Stefano', role: 'Operatore Socio-Sanitario', style: 'oss', speed: 0.38, wps: [[4, 8], [7, 8], [7, 10], [4, 10]], wpIdx: 0, x: 4 * TILE, y: 8 * TILE, dir: 'right', msg: 'In Sala Operatoria c’è il tavolo centrale sotto la scialitica con la sola equipe chirurgica!' },
      { id: 'ch_oss_2', name: 'OSS Nicole', role: 'Operatrice Socio-Sanitaria', style: 'oss', speed: 0.36, wps: [[13, 8], [16, 8], [16, 10], [13, 10]], wpIdx: 0, x: 13 * TILE, y: 8 * TILE, dir: 'left', msg: 'Ricorda: in Urologia il catetere NON va mai pinzato e la diuresi reale è Drenato − Irrigato!' },
      { id: 'ch_res_1', name: 'Dr. Andrea', role: 'Specializzando Chirurgia', style: 'resident', speed: 0.40, wps: [[8, 3], [12, 3], [12, 4], [8, 4]], wpIdx: 0, x: 8 * TILE, y: 3 * TILE, dir: 'down', msg: 'Ogni reparto ha 10 domande uniche, 6 urgenze reali, esami mirati e il proprio laboratorio interattivo!' }
    ],
    ch_uro: [{ id: 'ch_a_u', name: 'Inf. Nicole', role: 'Infermiera Urologia', style: 'nurse', speed: 0.36, wps: [[6, 9], [12, 9]], wpIdx: 0, x: 6 * TILE, y: 9 * TILE, dir: 'right', msg: 'Colica + febbre = urosepsi urgente! E attento a non sbagliare 2 domande di fila qui in Urologia...' }],
    ch_gen: [{ id: 'ch_a_g', name: 'OSS Andrea', role: 'Supporto Chirurgia', style: 'oss', speed: 0.36, wps: [[6, 9], [12, 9]], wpIdx: 0, x: 6 * TILE, y: 9 * TILE, dir: 'right', msg: 'Post-tiroidectomia: controlla Chvostek, Trousseau e respiro! E prova il Chir Lab sul bancone.' }],
    ch_orto: [{ id: 'ch_a_o', name: 'Inf. Stefano', role: 'Infermiere Ortopedia', style: 'nurse', speed: 0.36, wps: [[6, 9], [12, 9]], wpIdx: 0, x: 6 * TILE, y: 9 * TILE, dir: 'right', msg: 'Frattura diafisi omerale → nervo radiale! E usa il Trauma Lab sul bancone!' }],
    ch_preop: [],
    ch_sala: [],
    ch_postop: []
  };

  var ROAMING_PATIENTS = {
    ch_hall: [
      { id: 'ch_p_h1', name: 'Sig. Stefano Onda', role: 'Paziente Chirurgia', style: 'patient', speed: 0.35, runSpeed: 1.8, wps: [[5, 5], [7, 5], [7, 7]], wpIdx: 0, x: 5 * TILE, y: 5 * TILE, dir: 'down', state: 'roam', doctorTarget: { x: 10 * TILE, y: 3 * TILE }, qId: 'ch_u8', altQIds: ['ch_g1', 'ch_o1', 'ch_u9'], asked: false, bubble: '', intro: 'Scusi infermiere, un PSA alto significa automaticamente tumore della prostata?' },
      { id: 'ch_f_h1', name: 'Familiare di Nicole', role: 'Familiare', style: 'visitor', speed: 0.34, runSpeed: 1.8, wps: [[13, 6], [16, 6], [16, 8]], wpIdx: 0, x: 13 * TILE, y: 6 * TILE, dir: 'left', state: 'roam', doctorTarget: { x: 10 * TILE, y: 3 * TILE }, qId: 'ch_g2', altQIds: ['ch_o9', 'ch_u10', 'ch_g7'], asked: false, bubble: '', intro: 'Come funziona il protocollo ERAS prima e dopo l’intervento?' }
    ],
    ch_uro: [{ id: 'ch_p_u1', name: 'Sig. Andrea Nebbia', role: 'Paziente Urologia', style: 'patient', speed: 0.34, runSpeed: 1.75, wps: [[6, 7], [12, 7]], wpIdx: 0, x: 6 * TILE, y: 7 * TILE, dir: 'right', state: 'roam', doctorTarget: { x: 10 * TILE, y: 5 * TILE }, qId: 'ch_u7', altQIds: ['ch_u9', 'ch_u10'], asked: false, bubble: '', intro: 'Per un nodulo testicolare sospetto si fa la biopsia attraverso lo scroto?' }],
    ch_gen: [{ id: 'ch_f_g1', name: 'Familiare di Solis', role: 'Familiare Chirurgia', style: 'visitor', speed: 0.34, runSpeed: 1.75, wps: [[7, 7], [12, 7]], wpIdx: 0, x: 7 * TILE, y: 7 * TILE, dir: 'right', state: 'roam', doctorTarget: { x: 10 * TILE, y: 5 * TILE }, qId: 'ch_g8', altQIds: ['ch_g1', 'ch_g7'], asked: false, bubble: '', intro: 'Perché il tumore del colon destro dà sintomi diversi da quello sinistro?' }],
    ch_orto: [{ id: 'ch_p_o1', name: 'Sig.ra Nicole Raggi', role: 'Paziente Ortopedia', style: 'patient2', speed: 0.34, runSpeed: 1.75, wps: [[6, 7], [12, 7]], wpIdx: 0, x: 6 * TILE, y: 7 * TILE, dir: 'right', state: 'roam', doctorTarget: { x: 10 * TILE, y: 5 * TILE }, qId: 'ch_o3', altQIds: ['ch_o9', 'ch_o10'], asked: false, bubble: '', intro: 'Qual è la differenza tra frattura di Colles e di Goyrand/Smith?' }],
    /* PERCORSO SALA OPERATORIA (PRE · INTRA · POST): NIENTE VISITATORI! SOLO EQUIPE CHIRURGICA & ANESTESIOLOGICA */
    ch_preop: [
      { id: 'ch_pre_s1', isOrStaff: true, name: 'Inf. Stefano', role: 'Infermiere Holding Pre-Op', style: 'nurse', speed: 0.34, runSpeed: 1.7, wps: [[6, 7], [13, 7]], wpIdx: 0, x: 7 * TILE, y: 7 * TILE, dir: 'right', state: 'roam', doctorTarget: { x: 10 * TILE, y: 5 * TILE }, qId: 'ch_pre2', altQIds: ['ch_pre6', 'ch_pre1'], asked: false, bubble: '', intro: 'Collega, verifichiamo la preparazione ERAS preoperatoria prima di aprire la porta verso la Sala Intraoperatoria!' }
    ],
    ch_sala: [
      { id: 'ch_or_1', isOrStaff: true, name: 'Inf. Alba', role: 'Infermiera di Sala', style: 'nurse', speed: 0.32, runSpeed: 1.7, wps: [[6, 5], [6, 9], [8, 9]], wpIdx: 0, x: 6 * TILE, y: 6 * TILE, dir: 'right', state: 'roam', doctorTarget: { x: 10 * TILE, y: 5 * TILE }, qId: 'ch_s3', altQIds: ['ch_s5', 'ch_s2'], asked: false, bubble: '', intro: 'Collega, controlliamo subito le regole intraoperatorie di docking, strumenti ed energia robotica!' },
      { id: 'ch_or_2', isOrStaff: true, name: 'Inf. Andrea', role: 'Ferrista / Strumentista', style: 'nurse', speed: 0.32, runSpeed: 1.7, wps: [[14, 5], [14, 9], [12, 10]], wpIdx: 0, x: 14 * TILE, y: 7 * TILE, dir: 'left', state: 'roam', doctorTarget: { x: 10 * TILE, y: 5 * TILE }, qId: 'ch_s7', altQIds: ['ch_s6', 'ch_s10'], asked: false, bubble: '', intro: 'Prima del campo sterile: quali criteri e strutture anatomiche proteggiamo in chirurgia colo-rettale?' },
      { id: 'ch_or_3', isOrStaff: true, name: 'Dr. Solis', role: 'Secondo Chirurgo', style: 'surgeon', speed: 0.34, runSpeed: 1.7, wps: [[7, 10], [13, 10]], wpIdx: 0, x: 9 * TILE, y: 10 * TILE, dir: 'up', state: 'roam', doctorTarget: { x: 10 * TILE, y: 5 * TILE }, qId: 'ch_s8', altQIds: ['ch_s9', 'ch_s4'], asked: false, bubble: '', intro: 'Controllo rapido di sala vascolare: differenza tra AAA Open ed EVAR!' }
    ],
    ch_postop: [
      { id: 'ch_post_s1', isOrStaff: true, name: 'Inf. Perla', role: 'Infermiera Recovery Room', style: 'nurse', speed: 0.34, runSpeed: 1.7, wps: [[6, 7], [13, 7]], wpIdx: 0, x: 8 * TILE, y: 7 * TILE, dir: 'right', state: 'roam', doctorTarget: { x: 10 * TILE, y: 5 * TILE }, qId: 'ch_post4', altQIds: ['ch_post6', 'ch_post2'], asked: false, bubble: '', intro: 'Collega, controlliamo subito la gestione del catetere post-prostatectomia rispetto alla TURP!' }
    ]
  };

  var NEW_PATIENT_POOL = {
    ch_uro: [
      { bedData: { shortName: 'Sig.ra Perla Vento', role: 'Nuovo ingresso · Derivazione', bedStyle: 'drain', hair: '#7c2d12', qId: 'ch_u9', note: 'Condotto ileale: stoma roseo, muco e bilancio elettrolitico.' }, cceData: { patient: 'Sig.ra Perla Vento (65 anni)', dx: 'Post-cistectomia · Bricker', op: 'Stoma care urologico', day: 'Nuovo ingresso', vitals: [{ l: 'PA', v: '126/76' }, { l: 'Stoma', v: 'Roseo/Umido' }], labs: 'Creatinina 1,0 · K⁺ 4,1', devices: 'Sacca urostomia.', handover: 'Svuotare sacca a metà e monitorare muco/elettroliti.' } }
    ],
    ch_gen: [
      { bedData: { shortName: 'Sig. Solis Quercia', role: 'Nuovo ingresso · HCC', bedStyle: 'normal', hair: '#475569', qId: 'ch_g7', note: 'Valutazione Criteri di Milano e α-FP.' }, cceData: { patient: 'Sig. Solis Quercia (61 anni)', dx: 'Epatocarcinoma singolo 3,5 cm', op: 'Work-up trapianto/resezione', day: 'Nuovo ingresso', vitals: [{ l: 'PA', v: '128/78' }, { l: 'TC', v: '36,5°C' }], labs: 'α-FP 180 · Child-Pugh A', devices: 'CVP 18G.', handover: 'Rispetta Criteri di Milano (1 ≤ 5 cm).' } }
    ],
    ch_orto: [
      { bedData: { shortName: 'Sig.ra Gemma Lago', role: 'Nuovo ingresso · Rachide', bedStyle: 'normal', hair: '#3b2416', qId: 'ch_o9', note: 'Valutazione Lasègue vs Wassermann e RMN.' }, cceData: { patient: 'Sig.ra Gemma Lago (53 anni)', dx: 'Ernia discale L5–S1', op: 'Monitoraggio neurologico', day: 'Nuovo ingresso', vitals: [{ l: 'Lasègue', v: 'Positivo DX' }, { l: 'NRS', v: '5/10' }], labs: 'RMN lombosacrale eseguita', devices: 'Analgesia programmata.', handover: 'Sorvegliare eventuali deficit motori/cauda equina.' } }
    ],
    ch_preop: [
      { bedData: { shortName: 'Sig. Vento Cielo', role: 'Nuovo ingresso · Holding', bedStyle: 'normal', hair: '#334155', qId: 'ch_pre6', note: 'Verifica timing chirurgico e Sign-In.' }, cceData: { patient: 'Sig. Vento Cielo (52 anni)', dx: 'Colecistite acuta ≤72h', op: 'Preparazione VLS', day: 'Pre-operatorio', vitals: [{ l: 'PA', v: '126/78' }, { l: 'ASA', v: '2E' }], labs: 'Coagulazione OK', devices: 'CVP 18G.', handover: 'Pronto per il passaggio in Sala Intraoperatoria.' } }
    ],
    ch_sala: [
      { bedData: { shortName: 'Paziente Sala Operatoria #2', role: 'Nuovo Intervento · Equipe S.O.', bedStyle: 'or', hair: '#1e293b', qId: 'ch_s10', note: 'Nuovo paziente al tavolo centrale sotto scialitica!' }, cceData: { patient: 'Paziente Sala Operatoria #2 (64 anni)', dx: 'Intervento chirurgico programmato', op: 'Chirurgia Urologica / Generale / Ortopedica', day: 'Intra-operatorio', vitals: [{ l: 'PA', v: '118/72' }, { l: 'SpO₂', v: '99% IOT' }], labs: 'Checklist Time-Out completata.', devices: 'Tavolo centrale + Scialitica + Monitor.', handover: 'Massima attenzione a sterilità, legature e conteggi!' } }
    ],
    ch_postop: [
      { bedData: { shortName: 'Sig.ra Luce Marea', role: 'Nuovo risveglio · Recovery', bedStyle: 'oxygen', hair: '#64748b', qId: 'ch_post6', note: 'Monitoraggio post-EVAR e polsi pedidi.' }, cceData: { patient: 'Sig.ra Luce Marea (70 anni)', dx: 'Post-EVAR AAA', op: 'Recovery Room', day: 'Post-operatorio 0h', vitals: [{ l: 'PA', v: '128/76' }, { l: 'Polsi', v: 'Presenti' }], labs: 'Hb 11,9 · EGA stabile', devices: 'Monitor continuo.', handover: 'Controllo polsi periferici e Angio-TC follow-up.' } }
    ]
  };

  /* Missioni EGA & Esami del Sangue mirate per tutti i 4 reparti di Chirurgia */
  var WARD_EGA_CASES = {
    ch_uro: [
      {
        id: 'egach_u1', bedIdx: 3, reqType: 'venoso', isDanger: true,
        focus: 'sodio ed elettroliti post-TURP',
        title: 'Urologia · Sindrome da TUR (Iponatriemia Acuta Critica)',
        summary: 'Na⁺ 121 mEq/L · K⁺ 4,3 mEq/L · Hb 10,8 g/dL · Creatinina 1,1 mg/dL',
        params: [
          { name: 'Sodio (Na⁺)', measured: '121 mEq/L', range: '135 – 145 mEq/L', status: 'crit' },
          { name: 'Potassio (K⁺)', measured: '4,3 mEq/L', range: '3,5 – 5,0 mEq/L', status: 'ok' },
          { name: 'Emoglobina (Hb)', measured: '10,8 g/dL', range: '13,0 – 17,5 g/dL', status: 'low' },
          { name: 'Creatinina', measured: '1,1 mg/dL', range: '0,6 – 1,2 mg/dL', status: 'ok' }
        ],
        explanation: 'Iponatriemia severa (<125 mEq/L) da assorbimento di liquido di irrigazione ipotonico (Sindrome da TUR): rischio edema cerebrale, bradicardia e convulsioni!'
      },
      {
        id: 'egach_u2', bedIdx: 0, reqType: 'venoso', isDanger: true,
        focus: 'indici di sepsi e funzione renale in colica febbrile',
        title: 'Urologia · Urosepsi da Calcolosi Ostruente',
        summary: 'WBC 20.400/µL · PCR 210 mg/L · Procalcitonina 8,4 ng/mL · Creatinina 2,8 mg/dL',
        params: [
          { name: 'Globuli Bianchi', measured: '20.400 /µL', range: '4.000 – 10.000 /µL', status: 'crit' },
          { name: 'PCR', measured: '210 mg/L', range: '< 5 mg/L', status: 'crit' },
          { name: 'Procalcitonina', measured: '8,4 ng/mL', range: '< 0,5 ng/mL', status: 'crit' },
          { name: 'Creatinina', measured: '2,8 mg/dL', range: '0,6 – 1,2 mg/dL', status: 'high' }
        ],
        explanation: 'Quadro francamente settico con danno renale ostruttivo acuto: emergenza urologica tempo-dipendente (antibiotico EV + derivazione urinaria urgente!).'
      },
      {
        id: 'egach_u3', bedIdx: 2, reqType: 'venoso', isDanger: false,
        focus: 'controllo elettroliti e funzione renale post-cateterismo',
        title: 'Urologia · Profilo Renale ed Elettrolitico Stabile',
        summary: 'Na⁺ 139 mEq/L · K⁺ 4,2 mEq/L · Creatinina 0,9 mg/dL · WBC 7.400/µL',
        params: [
          { name: 'Sodio (Na⁺)', measured: '139 mEq/L', range: '135 – 145 mEq/L', status: 'ok' },
          { name: 'Potassio (K⁺)', measured: '4,2 mEq/L', range: '3,5 – 5,0 mEq/L', status: 'ok' },
          { name: 'Creatinina', measured: '0,9 mg/dL', range: '0,6 – 1,2 mg/dL', status: 'ok' },
          { name: 'Globuli Bianchi', measured: '7.400 /µL', range: '4.000 – 10.000 /µL', status: 'ok' }
        ],
        explanation: 'Elettroliti, creatinina e globuli bianchi sono pienamente nella norma.'
      }
    ],
    ch_gen: [
      {
        id: 'egach_g1', bedIdx: 0, reqType: 'venoso', isDanger: true,
        focus: 'calcemia post-tiroidectomia totale',
        title: 'Chirurgia Generale · Ipocalcemia Acuta Post-Tiroidectomia',
        summary: 'Calcio Totale 6,8 mg/dL · Calcio Ionizzato 0,84 mmol/L · K⁺ 4,1 mEq/L · Hb 12,4 g/dL',
        params: [
          { name: 'Calcio Totale', measured: '6,8 mg/dL', range: '8,5 – 10,2 mg/dL', status: 'crit' },
          { name: 'Calcio Ionizzato', measured: '0,84 mmol/L', range: '1,15 – 1,35 mmol/L', status: 'crit' },
          { name: 'Potassio (K⁺)', measured: '4,1 mEq/L', range: '3,5 – 5,0 mEq/L', status: 'ok' },
          { name: 'Emoglobina (Hb)', measured: '12,4 g/dL', range: '12,0 – 16,0 g/dL', status: 'ok' }
        ],
        explanation: 'Ipocalcemia critica da ipoparatiroidismo iatrogeno con rischio tetania e laringospasmo: somministrare subito Calcio gluconato EV su prescrizione!'
      },
      {
        id: 'egach_g2', bedIdx: 2, reqType: 'venoso', isDanger: true,
        focus: 'bilirubina e indici settici in sospetta colangite',
        title: 'Chirurgia Generale · Colangite Acuta Suppurativa',
        summary: 'Bilirubina Tot. 6,8 mg/dL · WBC 18.900/µL · PCR 184 mg/L · INR 1,8',
        params: [
          { name: 'Bilirubina Tot.', measured: '6,8 mg/dL', range: '0,3 – 1,2 mg/dL', status: 'crit' },
          { name: 'Globuli Bianchi', measured: '18.900 /µL', range: '4.000 – 10.000 /µL', status: 'crit' },
          { name: 'PCR', measured: '184 mg/L', range: '< 5 mg/L', status: 'crit' },
          { name: 'INR', measured: '1,8', range: '0,8 – 1,2', status: 'high' }
        ],
        explanation: 'Iperbilirubinemia ostruttiva marcata con leucocitosi e PCR elevatissima (colangite acuta): necessaria terapia antibiotica EV e decompressione biliare urgente (ERCP)!'
      },
      {
        id: 'egach_g3', bedIdx: 3, reqType: 'venoso', isDanger: false,
        focus: 'controllo post-operatorio ERAS',
        title: 'Chirurgia Generale · Profilo Post-Op ERAS Stabile',
        summary: 'Hb 12,8 g/dL · WBC 7.800/µL · PCR 4 mg/L · Calcio 9,2 mg/dL',
        params: [
          { name: 'Emoglobina (Hb)', measured: '12,8 g/dL', range: '12,0 – 16,5 g/dL', status: 'ok' },
          { name: 'Globuli Bianchi', measured: '7.800 /µL', range: '4.000 – 10.000 /µL', status: 'ok' },
          { name: 'PCR', measured: '4 mg/L', range: '< 5 mg/L', status: 'ok' },
          { name: 'Calcio Totale', measured: '9,2 mg/dL', range: '8,5 – 10,2 mg/dL', status: 'ok' }
        ],
        explanation: 'Decorso ematochimico regolare e pienamente nei limiti fisiologici.'
      }
    ],
    ch_orto: [
      {
        id: 'egach_o1', bedIdx: 0, reqType: 'venoso', isDanger: true,
        focus: 'CPK e potassio in sospetta sindrome compartimentale',
        title: 'Ortopedia · Rabdomiolisi da Sindrome Compartimentale',
        summary: 'CPK 7.400 U/L · K⁺ 6,0 mEq/L · Creatinina 2,1 mg/dL · Hb 10,6 g/dL',
        params: [
          { name: 'CPK (Creatinchinasi)', measured: '7.400 U/L', range: '30 – 200 U/L', status: 'crit' },
          { name: 'Potassio (K⁺)', measured: '6,0 mEq/L', range: '3,5 – 5,0 mEq/L', status: 'crit' },
          { name: 'Creatinina', measured: '2,1 mg/dL', range: '0,6 – 1,2 mg/dL', status: 'high' },
          { name: 'Emoglobina (Hb)', measured: '10,6 g/dL', range: '12,0 – 16,5 g/dL', status: 'low' }
        ],
        explanation: 'CPK altissima + iperkaliemia indicano necrosi muscolare acuta da sindrome compartimentale: aprire subito il gesso, fasciotomia d’urgenza entro 4–6h e monitoraggio ECG/renale!'
      },
      {
        id: 'egach_o2', bedIdx: 2, reqType: 'arterioso', isDanger: true,
        focus: 'EGA arterioso in frattura di femore con dispnea',
        title: 'Ortopedia · Embolia Grassosa / Polmonare Post-Frattura',
        summary: 'PaO₂ 54 mmHg · pH 7,48 · PaCO₂ 29 mmHg · Piastrine 88.000/µL',
        params: [
          { name: 'PaO₂', measured: '54 mmHg', range: '80 – 100 mmHg', status: 'crit' },
          { name: 'pH arterioso', measured: '7,48', range: '7,35 – 7,45', status: 'high' },
          { name: 'PaCO₂', measured: '29 mmHg', range: '35 – 45 mmHg', status: 'low' },
          { name: 'Piastrine (PLT)', measured: '88.000 /µL', range: '150.000 – 450.000 /µL', status: 'low' }
        ],
        explanation: 'Ipossiemia severa con iperventilazione e piastrinopenia in paziente con frattura d’osso lungo: quadro tipico di embolia grassosa o TEP, serve O₂ ad alti flussi e urgenza medica!'
      },
      {
        id: 'egach_o3', bedIdx: 1, reqType: 'venoso', isDanger: false,
        focus: 'controllo post-operatorio ortopedico',
        title: 'Ortopedia · Profilo Post-Op Stabile',
        summary: 'Hb 12,4 g/dL · PLT 245.000/µL · CPK 140 U/L · INR 1,05',
        params: [
          { name: 'Emoglobina (Hb)', measured: '12,4 g/dL', range: '12,0 – 16,5 g/dL', status: 'ok' },
          { name: 'Piastrine (PLT)', measured: '245.000 /µL', range: '150.000 – 450.000 /µL', status: 'ok' },
          { name: 'CPK (Creatinchinasi)', measured: '140 U/L', range: '30 – 200 U/L', status: 'ok' },
          { name: 'INR', measured: '1,05', range: '0,8 – 1,2', status: 'ok' }
        ],
        explanation: 'Emocromo, coagulazione ed enzimi muscolari sono nei limiti fisiologici.'
      }
    ],
    ch_preop: [
      {
        id: 'egach_pre1', bedIdx: 0, reqType: 'venoso', isDanger: true,
        focus: 'coagulazione preoperatoria prima di chirurgia/epidurale',
        title: 'Preoperatoria · Coagulopatia Critica (Controindicazione Immediata)',
        summary: 'INR 2,5 · Piastrine 52.000/µL · aPTT 56 sec · Hb 12,2 g/dL',
        params: [
          { name: 'INR', measured: '2,5', range: '0,8 – 1,2', status: 'crit' },
          { name: 'Piastrine (PLT)', measured: '52.000 /µL', range: '150.000 – 450.000 /µL', status: 'crit' },
          { name: 'aPTT', measured: '56 sec', range: '25 – 36 sec', status: 'high' },
          { name: 'Emoglobina (Hb)', measured: '12,2 g/dL', range: '12,0 – 16,5 g/dL', status: 'ok' }
        ],
        explanation: 'INR elevato e piastrinopenia severa (<100.000/µL) controindicano sia l’anestesia epidurale (ematoma spinale) sia l’intervento elettivo senza correzione!'
      },
      {
        id: 'egach_pre2', bedIdx: 1, reqType: 'venoso', isDanger: true,
        focus: 'elettroliti e anemia prima dell’induzione anestesiologica',
        title: 'Preoperatoria · Ipokaliemia Severa & Anemia Pre-Op',
        summary: 'K⁺ 2,7 mEq/L · Hb 7,8 g/dL · Na⁺ 138 mEq/L · Creatinina 1,0 mg/dL',
        params: [
          { name: 'Potassio (K⁺)', measured: '2,7 mEq/L', range: '3,5 – 5,0 mEq/L', status: 'crit' },
          { name: 'Emoglobina (Hb)', measured: '7,8 g/dL', range: '12,0 – 16,5 g/dL', status: 'crit' },
          { name: 'Sodio (Na⁺)', measured: '138 mEq/L', range: '135 – 145 mEq/L', status: 'ok' },
          { name: 'Creatinina', measured: '1,0 mg/dL', range: '0,6 – 1,2 mg/dL', status: 'ok' }
        ],
        explanation: 'Ipokaliemia critica (<3,0 mEq/L: rischio aritmie all’induzione!) e anemia severa: avvisare subito l’anestesista per correzione prima dell’ingresso in sala!'
      },
      {
        id: 'egach_pre3', bedIdx: 0, reqType: 'venoso', isDanger: false,
        focus: 'profilo ematochimico preoperatorio ERAS',
        title: 'Preoperatoria · Profilo Pre-Op Idoneo alla Sala',
        summary: 'INR 1,04 · PLT 235.000/µL · K⁺ 4,2 mEq/L · Hb 13,4 g/dL',
        params: [
          { name: 'INR', measured: '1,04', range: '0,8 – 1,2', status: 'ok' },
          { name: 'Piastrine (PLT)', measured: '235.000 /µL', range: '150.000 – 450.000 /µL', status: 'ok' },
          { name: 'Potassio (K⁺)', measured: '4,2 mEq/L', range: '3,5 – 5,0 mEq/L', status: 'ok' },
          { name: 'Emoglobina (Hb)', measured: '13,4 g/dL', range: '12,0 – 16,5 g/dL', status: 'ok' }
        ],
        explanation: 'Esami preoperatori perfetti: il paziente è idoneo all’ingresso in Sala Intraoperatoria.'
      }
    ],
    ch_sala: [
      {
        id: 'egach_s1', bedIdx: 0, reqType: 'arterioso', isDanger: true,
        focus: 'EGA intraoperatorio in pneumoperitoneo CO₂',
        title: 'Sala Intraoperatoria · Acidosi Respiratoria da Pneumoperitoneo CO₂',
        summary: 'pH 7,24 · PaCO₂ 64 mmHg · HCO₃⁻ 25 mEq/L · PaO₂ 78 mmHg',
        params: [
          { name: 'pH arterioso', measured: '7,24', range: '7,35 – 7,45', status: 'crit' },
          { name: 'PaCO₂', measured: '64 mmHg', range: '35 – 45 mmHg', status: 'crit' },
          { name: 'HCO₃⁻', measured: '25 mEq/L', range: '22 – 26 mEq/L', status: 'ok' },
          { name: 'PaO₂', measured: '78 mmHg', range: '80 – 100 mmHg', status: 'low' }
        ],
        explanation: 'Ritenzione acuta di CO₂ durante insufflazione/Trendelenburg: allertare subito l’anestesista per adeguare la ventilazione e verificare eventuale enfisema sottocutaneo!'
      },
      {
        id: 'egach_s2', bedIdx: 0, reqType: 'arterioso', isDanger: true,
        focus: 'EGA & Hb durante sanguinamento intraoperatorio',
        title: 'Sala Intraoperatoria · Emorragia Intraoperatoria & Acidosi Lattica',
        summary: 'Hb 6,7 g/dL · Lattati 5,4 mmol/L · pH 7,23 · Base Excess -8,8',
        params: [
          { name: 'Emoglobina (Hb)', measured: '6,7 g/dL', range: '12,0 – 16,5 g/dL', status: 'crit' },
          { name: 'Lattati', measured: '5,4 mmol/L', range: '0,5 – 2,0 mmol/L', status: 'crit' },
          { name: 'pH arterioso', measured: '7,23', range: '7,35 – 7,45', status: 'crit' },
          { name: 'Base Excess (BE)', measured: '-8,8 mEq/L', range: '-2 / +2 mEq/L', status: 'crit' }
        ],
        explanation: 'Anemizzazione acuta severa e ipoperfusione tissutale (lattati > 4): attivare subito emocomponenti/protocollo trasfusione massiva ed emostasi chirurgica urgente!'
      },
      {
        id: 'egach_s3', bedIdx: 0, reqType: 'arterioso', isDanger: false,
        focus: 'controllo EGA intraoperatorio di routine',
        title: 'Sala Intraoperatoria · EGA Intraoperatorio nella Norma',
        summary: 'pH 7,40 · PaCO₂ 38 mmHg · Lattati 1,0 mmol/L · Hb 12,2 g/dL',
        params: [
          { name: 'pH arterioso', measured: '7,40', range: '7,35 – 7,45', status: 'ok' },
          { name: 'PaCO₂', measured: '38 mmHg', range: '35 – 45 mmHg', status: 'ok' },
          { name: 'Lattati', measured: '1,0 mmol/L', range: '0,5 – 2,0 mmol/L', status: 'ok' },
          { name: 'Emoglobina (Hb)', measured: '12,2 g/dL', range: '12,0 – 16,5 g/dL', status: 'ok' }
        ],
        explanation: 'Scambi gassosi, lattati ed emoglobina sono stabili durante l’intervento.'
      }
    ],
    ch_postop: [
      {
        id: 'egach_post1', bedIdx: 0, reqType: 'arterioso', isDanger: true,
        focus: 'EGA di risveglio per ipoventilazione/curarizzazione residua',
        title: 'Postoperatoria · Ipoventilazione al Risveglio (Acidosi Respiratoria)',
        summary: 'pH 7,26 · PaCO₂ 62 mmHg · PaO₂ 60 mmHg · HCO₃⁻ 25 mEq/L',
        params: [
          { name: 'pH arterioso', measured: '7,26', range: '7,35 – 7,45', status: 'crit' },
          { name: 'PaCO₂', measured: '62 mmHg', range: '35 – 45 mmHg', status: 'crit' },
          { name: 'PaO₂', measured: '60 mmHg', range: '80 – 100 mmHg', status: 'crit' },
          { name: 'HCO₃⁻', measured: '25 mEq/L', range: '22 – 26 mEq/L', status: 'ok' }
        ],
        explanation: 'Acidosi respiratoria acuta da ipoventilazione al risveglio (oppioidi/curaro residuo/edema vie aeree): supporto ventilatorio, O₂ e chiamata immediata anestesista!'
      },
      {
        id: 'egach_post2', bedIdx: 1, reqType: 'venoso', isDanger: true,
        focus: 'emoglobina e calcio in Recovery Room',
        title: 'Postoperatoria · Emorragia Post-Op & Ipocalcemia Critica',
        summary: 'Hb 7,2 g/dL · Calcio Tot. 6,9 mg/dL · Lattati 4,1 mmol/L · K⁺ 4,2 mEq/L',
        params: [
          { name: 'Emoglobina (Hb)', measured: '7,2 g/dL', range: '12,0 – 16,5 g/dL', status: 'crit' },
          { name: 'Calcio Totale', measured: '6,9 mg/dL', range: '8,5 – 10,2 mg/dL', status: 'crit' },
          { name: 'Lattati', measured: '4,1 mmol/L', range: '0,5 – 2,0 mmol/L', status: 'crit' },
          { name: 'Potassio (K⁺)', measured: '4,2 mEq/L', range: '3,5 – 5,0 mEq/L', status: 'ok' }
        ],
        explanation: 'Crollo dell’emoglobina con lattati in salita (sanguinamento attivo!) e ipocalcemia severa: allerta immediata chirurgo + anestesista per emocomponenti e calcio gluconato EV!'
      },
      {
        id: 'egach_post3', bedIdx: 0, reqType: 'arterioso', isDanger: false,
        focus: 'controllo pre-dimissione dalla Recovery Room',
        title: 'Postoperatoria · EGA di Risveglio Stabile',
        summary: 'pH 7,39 · PaCO₂ 40 mmHg · PaO₂ 94 mmHg · Hb 12,1 g/dL',
        params: [
          { name: 'pH arterioso', measured: '7,39', range: '7,35 – 7,45', status: 'ok' },
          { name: 'PaCO₂', measured: '40 mmHg', range: '35 – 45 mmHg', status: 'ok' },
          { name: 'PaO₂', measured: '94 mmHg', range: '80 – 100 mmHg', status: 'ok' },
          { name: 'Emoglobina (Hb)', measured: '12,1 g/dL', range: '12,0 – 16,5 g/dL', status: 'ok' }
        ],
        explanation: 'Scambi respiratori ed emoglobina stabili: paziente dimissibile dalla Recovery Room al reparto.'
      }
    ]
  };

  var EGA_CASES = [
    WARD_EGA_CASES.ch_uro[0],
    WARD_EGA_CASES.ch_gen[0],
    WARD_EGA_CASES.ch_orto[0],
    WARD_EGA_CASES.ch_sala[0],
    WARD_EGA_CASES.ch_uro[2]
  ];

  /* Minigiochi Interattivi per tutti i 4 reparti (3 sfide per reparto = 12 sfide) */
  var WARD_LABS = {
    ch_uro: [
      {
        id: 'labch_u1', title: 'Calcolo Diuresi Reale Post-TURP (Catetere 3 Vie)',
        drainedMl: 2600, irrigMl: 2000, bagColor: 'rose', useIrrSlider: true, idealSlider: 2000,
        badge: 'Lavaggio continuo 3 vie',
        q: 'Osserva la sacca a 3 vie: sono stati raccolti 2.600 mL totali e infusi 2.000 mL di soluzione fisiologica di irrigazione (usa lo slider per testare). Qual è la DIURESI REALE e qual è il colore target del drenato?',
        opts: ['Diuresi reale = 600 mL (Drenato − Irrigato) · Target: rosa chiaro', 'Diuresi reale = 4.600 mL · Target: rosso vivo con coaguli', 'Diuresi reale = 2.000 mL · Target: torbido', 'Non si sottrae mai l’irrigazione'],
        ans: 0,
        explain: 'Diuresi reale = Volume drenato (2.600 mL) − Volume irrigato (2.000 mL) = 600 mL. Il colore target è rosa chiaro; se rosso vivo/coaguli aumentare lavaggio, verificare pervietà e avvisare il medico.',
        tip: 'Post-TURP 3 vie = Diuresi reale = Drenato − Irrigato · Colore target: ROSA CHIARO!'
      },
      {
        id: 'labch_u2', title: 'Scelta del Catetere & Regole di Sicurezza',
        drainedMl: 850, irrigMl: 0, bagColor: 'red', useIrrSlider: false,
        badge: 'Ematuria imponente + IPB',
        q: 'Devi scegliere il calibro in mm di un catetere 18 Fr e gestire un paziente con macroematuria/coaguli (Dufour/Folatex). Quale affermazione è esatta?',
        opts: ['18 Fr ≈ 6 mm (1 Fr = 0,33 mm); per ematuria/coaguli si usa catetere a 3 vie (Dufour/Folatex); urina visibile PRIMA di gonfiare il palloncino e MAI pinzare il catetere', '18 Fr = 18 mm; pinzare sempre il catetere ogni 2 ore', 'Si usa Nelaton 1 via a permanenza per 30 giorni', 'Gonfiare subito il palloncino a 5 cm dal meato'],
        ans: 0,
        explain: '1 Fr = 0,33 mm (18 Fr ≈ 6 mm). Il catetere Tiemann ha punta a gomito per IPB, Dufour/Folatex a 3 vie per coaguli/lavaggio. MAI pinzare il catetere e MAI gonfiare il palloncino senza fuoriuscita di urina.',
        tip: '1 Fr = 0,33 mm · Urina PRIMA del palloncino · MAI pinzare il catetere!'
      },
      {
        id: 'labch_u3', title: 'Decompressione Sicura nella Ritenzione Cronica (RUC)',
        drainedMl: 1400, irrigMl: 0, bagColor: 'yellow', useIrrSlider: false,
        badge: 'Globo 1.400 mL + Idronefrosi bilaterale',
        q: 'Un paziente con RUC e idroureteronefrosi bilaterale ha 1.400 mL in vescica. Come svuoti la vescica e cosa monitori nelle ore successive?',
        opts: ['Svuotare 1.400 mL tutti in 1 minuto e rimandare subito a casa', 'Svuotamento lento/frazionato (500–600 mL poi pausa 30 min) per prevenire emorragia ex-vacuo + ricovero con bilancio idrico stretto e controllo K⁺ per rischio poliuria post-disostruttiva', 'Rimuovere il catetere dopo 24 ore senza terapia', 'Non somministrare mai liquidi anche se urina 5 litri'],
        ans: 1,
        explain: 'Lo svuotamento frazionato previene la rottura venosa ex-vacuo; dopo decompressione di idronefrosi bilaterale i reni possono perdere litri di acqua e potassio (poliuria post-disostruttiva).',
        tip: 'RUC = Svuotamento frazionato 500–600 mL + Bilancio idrico e K⁺ per poliuria!'
      }
    ],
    ch_gen: [
      {
        id: 'labch_g1', title: 'Emergenza Post-Tiroidectomia (Calcemia vs Vie Aeree)',
        signs: [{ l: 'Intervento', v: 'Tiroidectomia totale' }, { l: 'Chvostek', v: 'POSITIVO!', a: true }, { l: 'Trousseau', v: 'Mano d’ostetrico!', a: true }, { l: 'Respiro', v: 'Stridore se bilat.', a: true }],
        q: 'Osserva il pannello post-tiroidectomia: Chvostek e Trousseau sono positivi. Cosa indicano e cosa indica invece uno stridore acuto subito dopo l’estubazione?',
        opts: ['Chvostek/Trousseau = ipocalcemia da ipoparatiroidismo (Calcio gluconato EV); stridore acuto = lesione bilaterale nervi laringei ricorrenti (chiusura glottide → re-intubazione/tracheostomia urgente!)', 'Entrambi indicano semplice mal di gola benigno', 'Trousseau indica iperkaliemia', 'Lo stridore acuto si tratta solo con ghiaccio'],
        ans: 0,
        explain: 'L’ipocalcemia da sofferenza paratiroidea compare a 24–48h (parestesie, Chvostek, Trousseau → calcio gluconato EV). La lesione bilaterale del ricorrente paralizza entrambe le corde vocali in chiusura.',
        tip: 'Chvostek/Trousseau = Ipocalcemia → Calcio EV · Stridore = Ricorrente bilaterale!'
      },
      {
        id: 'labch_g2', title: 'Diagnosi Differenziale Bilio-Pancreatica',
        signs: [{ l: 'Paz. A', v: 'Murphy + (< 72h)', a: true }, { l: 'Paz. B', v: 'Febbre + Ittero + Dolore', a: true }, { l: 'Paz. C', v: 'Ittero INDOLORE + Colecisti palp.' }, { l: 'Target', v: 'Scegli il percorso' }],
        q: 'Abbina correttamente i 3 quadri del pannello (Paz. A, B e C):',
        opts: ['A = Colecistite acuta (VLS entro 72h) · B = Colangite acuta (Triade di Charcot → ERCP) · C = Tumore testa pancreas (Segno di Courvoisier-Terrier)', 'A = Pancreatite · B = Ernia · C = Colecistite', 'Tutti e tre si trattano con sola dieta', 'B è sempre indolore'],
        ans: 0,
        explain: 'Murphy = colecistite acuta (VLS <72h); Triade di Charcot = colangite acuta (ERCP); ittero progressivo indolore + colecisti palpabile = Courvoisier-Terrier (testa pancreas).',
        tip: 'Murphy = Colecistite (≤72h) · Charcot = Colangite (ERCP) · Courvoisier = Pancreas testa!'
      },
      {
        id: 'labch_g3', title: 'Triage Chirurgico: Colon DX vs SX & AAA',
        signs: [{ l: 'Colon DX', v: 'Anemia + SOF+', a: true }, { l: 'Colon SX', v: 'Feci nastriformi / Occl.', a: true }, { l: 'AAA', v: 'Diametro 5,8 cm!', a: true }, { l: 'ABI', v: '0,46 (Ischemia!)', a: true }],
        q: 'In base ai dati del pannello, quale affermazione è corretta per il trattamento dell’AAA (5,8 cm) e l’interpretazione dell’ABI (0,46)?',
        opts: ['AAA 5,8 cm ha indicazione a trattamento chirurgico elettivo (soglia ≥ 5,0–5,5 cm, legge di Laplace T=P×r) e ABI 0,46 (< 0,5) indica ischemia periferica grave a rischio perdita d’arto', 'AAA 5,8 cm richiede solo dieta senza controllo pressorio', 'ABI 0,46 è un valore perfettamente normale', 'Solo AAA > 9 cm vanno trattati'],
        ans: 0,
        explain: 'Per la legge di Laplace (T = P × r), oltre 5–5,5 cm l’AAA ha indicazione a Open o EVAR; l’indice di Winsor (ABI) normale è 0,9–1,2 (<0,9 AOP, <0,5 ischemia critica).',
        tip: 'AAA ≥ 5,0–5,5 cm → Elettivo (Open/EVAR) · ABI < 0,5 = ISCHEMIA GRAVE!'
      }
    ],
    ch_orto: [
      {
        id: 'labch_o1', title: 'Diafanoscopio RX: 4 Segni Artrosi & Salter-Harris',
        signs: [{ l: 'RX Anca', v: 'Rima ↓ · Sclerosi · Geodi · Osteofiti', a: true }, { l: 'Bambino', v: 'Trauma fisi · RX negativa!', a: true }, { l: 'Esame', v: 'Richiesta RMN', a: true }, { l: 'Rischio', v: 'Epifisiodesi' }],
        q: 'Quale diagnosi confermano i 4 segni RX dell’anca e quale distacco epifisario di Salter-Harris può risultare invisibile alla RX richiedendo RMN?',
        opts: ['Coxartrosi · Salter-Harris Tipo V (lesione da compressione della fisi con grave rischio di epifisiodesi/arresto crescita)', 'Artrite settica · Salter-Harris Tipo I', 'Frattura a legno verde · Salter-Harris Tipo II', 'Scoliosi · Salter-Harris Tipo III'],
        ans: 0,
        explain: 'Riduzione rima articolare, sclerosi subcondrale, geodi e osteofiti sono i 4 segni RX dell’artrosi. Il Salter-Harris Tipo V da schiacciamento non si vede bene in RX e richiede RMN.',
        tip: 'Artrosi = Rima ↓ · Sclerosi · Geodi · Osteofiti · SH Tipo V = Serve RMN!'
      },
      {
        id: 'labch_o2', title: 'Emergenza Gesso & Nervi Periferici',
        signs: [{ l: 'Gesso', v: 'Dolore 9/10 + Parestesie!', a: true }, { l: 'Finestra', v: '4–6 ore', a: true }, { l: 'Omero', v: '3° distale diafisi', a: true }, { l: 'Mano', v: 'Cadente!', a: true }],
        q: 'Quale urgenza impone l’apertura immediata del gesso e quale nervo è lesionato nella frattura del 3° distale di diafisi omerale con mano cadente?',
        opts: ['Sindrome Compartimentale (aprire gesso + fasciotomia entro 4–6h contro Volkmann) · Nervo RADIALE', 'Trombosi venosa lieve · Nervo ulnare', 'Pseudoartrosi · Nervo mediano', 'Distorsione benigna · Nervo sciatico'],
        ans: 0,
        explain: 'La sindrome compartimentale è un’urgenza ischemica tempo-dipendente (4–6h); la diafisi omerale al 3° distale mette a rischio il nervo radiale (estensione polso/dita).',
        tip: 'Compartimentale = Apri gesso + Fasciotomia 4–6h · Omero 3° distale = Nervo RADIALE!'
      },
      {
        id: 'labch_o3', title: 'Rachide & Test Clinici Ortopedici',
        signs: [{ l: 'Test Adams', v: 'Gibbo dorsale!', a: true }, { l: 'RX Rachide', v: 'Angolo Cobb 32° · Risser 2', a: true }, { l: 'Sciatico', v: 'Irradiazione posteriore L5–S1' }, { l: 'Femorale', v: 'Irradiazione anteriore L3–L4' }],
        q: 'Con Test di Adams positivo (gibbo) e curva di Cobb 32° in accrescimento (Risser 2) qual è il trattamento, e quali due manovre distinguono sciatalgia da cruralgia?',
        opts: ['Scoliosi strutturata 20°–40° → Ortesi/corsetto correttivo + fisioterapia · Sciatalgia = Lasègue; Cruralgia = Wassermann', 'Atteggiamento scoliotico → nessun trattamento · Entrambe con Kocher', 'Chirurgia immediata sotto i 20° · Murphy e Charcot', 'Semplice tutore Velpeau · Ballottamento rotuleo'],
        ans: 0,
        explain: 'Adams positivo (gibbo) conferma scoliosi strutturata: 20°–40° in accrescimento = corsetto correttivo (>40° chirurgia). Lasègue = nervo sciatico (posteriore), Wassermann = nervo femorale (anteriore).',
        tip: 'Cobb 20–40° = Corsetto · Sciatalgia = LASÈGUE · Cruralgia = WASSERMANN!'
      }
    ],
    ch_preop: [
      {
        id: 'labch_pre1', title: 'Checklist Sign-In & Posizionamento Sicuro (AORN)',
        signs: [{ l: 'Sign-In', v: 'Identità · Lato · Consenso', a: true }, { l: 'Trendelenburg', v: 'NO shoulder braces!', a: true }, { l: 'Flank', v: 'No ascella · Braccio <90°', a: true }, { l: 'ERAS', v: 'Carboidrati -2h' }],
        q: 'Spunta i 4 controlli Sign-In e verifica i due posizionamenti sul simulatore: quale combinazione rispetta le raccomandazioni di sicurezza preoperatoria?',
        opts: ['Identità/lato/consenso/anticoagulanti verificati; Trendelenburg con antiscivolo dedicato e MAI shoulder braces; Flank con supporto toracico mai nell’ascella e braccio <90°', 'Usare shoulder braces stretti e saltare la verifica del lato', 'Purganti osmotici aggressivi + digiuno assoluto di 20 ore', 'Spostare liberamente il tavolo dopo il docking'],
        ans: 0,
        explain: 'Sign-In completo + corretto posizionamento pre-docking proteggono da errori di lato, lesioni del plesso brachiale e compressioni vascolo-nervose.',
        tip: 'Pre-Op = Sign-In 4/4 · NO shoulder braces · Flank no ascella & braccio <90°!'
      },
      {
        id: 'labch_pre2', title: 'Preparazione Oncologica: Testicolo & Masse Ossee',
        signs: [{ l: 'Testicolo', v: 'Giovane 24 aa · Nodulo', a: true }, { l: 'Fertilità', v: 'Crioconservazione PRIMA!', a: true }, { l: 'Massa ossea', v: 'RX → TC/RM → Biopsia', a: true }, { l: 'Divieto', v: 'MAI biopsia scrotale!', a: true }],
        q: 'Quali sono le due regole preoperatorie assolute prima di operare un sospetto tumore testicolare o una massa sospetta dell’osso/tessuti molli?',
        opts: ['Testicolo: crioconservazione seme PRIMA di ogni terapia e orchifunicolectomia inguinale (MAI biopsia scrotale); Massa ossea: MAI asportare senza RX/eco → TC/RM mdc → Biopsia', 'Biopsia scrotale subito e resezione immediata della massa senza RX', 'Crioconservazione solo a fine chemioterapia', 'Nessun imaging preoperatorio richiesto'],
        ans: 0,
        explain: 'La biopsia scrotale dissemina il tumore testicolare; asportare un sarcoma senza biopsia compromette il salvataggio d’arto.',
        tip: 'Pre-Op Oncologico = Seme PRIMA (no biopsia scrotale) · Masse osso: MAI senza biopsia!'
      },
      {
        id: 'labch_pre3', title: 'Priorità di Sala & Timing Tempo-Dipendenti',
        signs: [{ l: 'Urologia', v: 'Torsione < 6h · MIBC ≤ 90gg', a: true }, { l: 'Chir. Gen.', v: 'Colecistite VLS ≤ 72h', a: true }, { l: 'Ortopedia', v: 'Compartimentale 4–6h', a: true }, { l: 'Rischio', v: 'ASA 1–6 (+E)' }],
        q: 'In Holding hai 3 pazienti in lista urgente: quale ordine di finestre temporali critiche corrisponde esattamente alle linee guida?',
        opts: ['Sindrome compartimentale 4–6h · Torsione funicolo < 6h · Colecistite acuta VLS ≤ 72h (e cistectomia MIBC ≤ 90 giorni)', 'Tutte possono aspettare tranquillamente 2 settimane', 'Torsione entro 72h e colecistite entro 6 mesi', 'Il suffisso E nella scala ASA significa "Elettivo"'],
        ans: 0,
        explain: 'Sindrome compartimentale (4–6h) e torsione funicolo (<6h) sono emergenze ischemiche immediate; la colecistite si opera in VLS entro 72h; il suffisso E indica Emergency.',
        tip: 'Finestre Critiche = Compartimentale 4–6h · Torsione <6h · Colecistite ≤72h · ASA-E = Emergency!'
      }
    ],
    ch_sala: [
      {
        id: 'labch_s1', title: 'Emergency Undocking & Posizionamento Robotico',
        signs: [{ l: 'Tavolo S.O.', v: 'Trendelenburg spinto', a: true }, { l: 'Robot', v: 'Bracci connessi (Docked)', a: true }, { l: 'Evento', v: 'Emorragia improvvisa!', a: true }, { l: 'AORN', v: 'NO shoulder braces' }],
        q: 'Al tavolo operatorio robotico esplode un’emorragia che impone conversione open immediata. Quale sequenza rispetta l’Emergency Undocking in 5 passi?',
        opts: ['1) Chiamata chiara → 2) Stop energia & libera strumenti sotto visione → 3) Disconnetti bracci/porte → 4) Allontana carrello → 5) Tratta/converti open', 'Allontanare subito il carrello con gli strumenti ancora dentro', 'Muovere il tavolo operatorio prima di sganciare i bracci', 'Spegnere i monitor e aspettare'],
        ans: 0,
        explain: 'Rimuovere gli strumenti sotto visione e scollegare i bracci PRIMA di spostare il carrello evita lacerazioni d’organo fatali; in Trendelenburg usare antiscivolo dedicato e mai shoulder braces.',
        tip: 'Emergency Undocking = Chiama → Stop/Libera strumenti → Scollega bracci → Via carrello → Converti!'
      },
      {
        id: 'labch_s2', title: 'Ordine di Legatura Vascolare: Rene vs Feocromocitoma',
        signs: [{ l: 'Caso 1', v: 'Nefrectomia · Peduncolo renale', a: true }, { l: 'Caso 2', v: 'Surrenalectomia · Feocromocitoma', a: true }, { l: 'Rischio 1', v: 'Congestione/rottura rene' }, { l: 'Rischio 2', v: 'Scarica catecolamine!' }],
        q: 'Il primo chirurgo verifica la strategia vascolare al tavolo centrale per i due casi: qual è l’ordine ESATTO di legatura?',
        opts: ['Nefrectomia: PRIMA arteria poi vena · Feocromocitoma: PRIMA vena surrenalica principale poi arterie', 'In entrambi i casi prima la vena', 'In entrambi i casi prima l’arteria', 'Nessun ordine fa differenza'],
        ans: 0,
        explain: 'Nel rene legare prima la vena intrappola il flusso arterioso congestionando l’organo; nel feocromocitoma legare prima la vena blocca la scarica letale di adrenalina/noradrenalina.',
        tip: 'Rene = PRIMA ARTERIA · Feocromocitoma = PRIMA VENA!'
      },
      {
        id: 'labch_s3', title: 'Chirurgia Maggiore: Whipple, Colon & Damage Control',
        signs: [{ l: 'Whipple', v: '3 anastomosi (Pancreatico-digiuno!)', a: true }, { l: 'Colon SX', v: '≥12 linfonodi · Uretere SX & Milza', a: true }, { l: 'HIPEC', v: 'Chemio ipertermica 42°C' }, { l: 'Politrauma', v: 'Gustilo III → Fissatore Esterno', a: true }],
        q: 'Quale combinazione di controlli intraoperatori di sala è completamente corretta?',
        opts: ['Whipple: vigilare fistola pancreatica (rischio emorragia da erosione vascolare); Colon SX: proteggere uretere SX e capsula splenica; Politrauma/Gustilo III: fissatore esterno (DCO)', 'Whipple: nessuna anastomosi pancreatica; Colon SX: asportare sempre la milza; Gustilo III: gesso chiuso', 'HIPEC si fa a 10°C; bastano 2 linfonodi nel colon', 'Nel politrauma instabile si fa subito protesi totale'],
        ans: 0,
        explain: 'La pancreatico-digiunostomia è la più critica della Whipple; nel colon sinistro si proteggono uretere sinistro e milza (≥12 linfonodi); nel DCO / Gustilo III si stabilizza rapidamente con fissatore esterno.',
        tip: 'Whipple→Fistola pancreatica · Colon SX→Uretere SX/Milza · DCO/Gustilo III→Fissatore Esterno!'
      }
    ],
    ch_postop: [
      {
        id: 'labch_post1', title: 'Ispezione Drenaggi Chirurgici in Recovery Room',
        signs: [{ l: 'Rosso vivo', v: 'Emorragia + FC ↑!', a: true }, { l: 'Verdastro', v: 'Deiscenza biliare!', a: true }, { l: 'Torbido/Amilasi', v: 'Fistola Whipple!', a: true }, { l: 'Salivare', v: 'Mediastinite esofagea!', a: true }],
        q: 'Ispeziona i 4 flaconi di drenaggio sul simulatore: quale combinazione identifica correttamente le complicanze maggiori post-operatorie?',
        opts: ['Ematico vivo + tachicardia = emorragia post-op; Torbido/amilasi ↑ = fistola pancreatica (Whipple); Salivare/torbido intratoracico = deiscenza esofagea (mediastinite)', 'Tutti i drenaggi colorati sono normali e vanno solo pinzati', 'Il drenaggio verdastro indica sempre guarigione', 'La tachicardia non è mai un segno di emorragia'],
        ans: 0,
        explain: 'Monitorare colore, odore e volume orario dei drenaggi insieme ai parametri vitali (FC/PA) consente di intercettare precocemente emorragie e deiscenze anastomotiche.',
        tip: 'Drenaggi Recovery = Ematico+FC↑ (Emorragia) · Biliare · Pancreatico (Whipple) · Salivare (Mediastinite)!'
      },
      {
        id: 'labch_post2', title: 'Sign-Out SBAR, Vie Aeree & Post-Tiroidectomia',
        signs: [{ l: 'Sign-Out', v: 'SBAR strutturato', a: true }, { l: 'Trendelenburg', v: 'Rischio edema vie aeree!', a: true }, { l: 'Tiroidectomia', v: 'Stridore = Ricorrente bilat.!', a: true }, { l: 'Calcemia', v: 'Chvostek/Trousseau' }],
        q: 'In Recovery Room ricevi un paziente post-robotica e uno post-tiroidectomia. Quale sorveglianza immediata è prioritaria?',
        opts: ['Handover SBAR completo; vigilanza edema vie aeree dopo Trendelenburg; dopo tiroidectomia monitorare stridore (lesione bilaterale ricorrente → vie aeree!) e segni Chvostek/Trousseau (ipocalcemia → Calcio EV)', 'Ignorare lo stridore se il paziente è sveglio', 'Non eseguire consegne SBAR in Recovery Room', 'Rimuovere subito l’ossigeno e gli accessi venosi'],
        ans: 0,
        explain: 'Edema laringeo post-Trendelenburg e paralisi bilaterale delle corde vocali post-tiroidectomia sono emergenze immediate delle vie aeree al risveglio.',
        tip: 'Recovery Room = SBAR + Vie aeree (Edema / Stridore) + Calcemia post-tiroidectomia!'
      },
      {
        id: 'labch_post3', title: 'Gestione DPO, Dispositivi Urologici & Post-EVAR/Anca',
        signs: [{ l: 'DPO', v: 'Orari fissi / Elastomero', a: true }, { l: 'Prostatectomia', v: 'NO irrigaz. senza protocollo!', a: true }, { l: 'Anca', v: 'No accavallare + Alzawater' }, { l: 'EVAR', v: 'Polsi + Angio-TC (Endoleak)', a: true }],
        q: 'Quale affermazione sul post-operatorio in Recovery Room è COMPLETAMENTE corretta?',
        opts: ['DPO trattato a orari fissi (MAI solo al bisogno) + Triflow contro atelettasia; in prostatectomia radicale drenaggio libero senza irrigazioni non prescritte; post-anca no accavallare; post-EVAR polsi pedidi + follow-up Endoleak', 'Analgesia solo al bisogno e irrigazioni forzate in prostatectomia radicale', 'Dopo protesi d’anca incoraggiare ad accavallare le gambe', 'Dopo EVAR non serve mai controllare i polsi periferici'],
        ans: 0,
        explain: 'Analgesia a orari fissi, spirometria incentivante, protezione dell’anastomosi uretro-vescicale, postura anti-lussazione e controllo vascolare coprono tutte le aree della Recovery Room.',
        tip: 'DPO fisso + Triflow · Prostatectomia NO irrigaz. · Anca NO accavallare · EVAR = Polsi & Endoleak!'
      }
    ]
  };

  var URGENCY_DEBRIEF_DETAILS = {
    ch_u1: 'Calcolo ostruente + febbre e brividi = UROSEPSI tempo-dipendente: avvisa subito urologo/rianimatore per antibiotico EV e decompressione urgente (stent/nefrostomia).',
    ch_u2: 'Torsione del funicolo spermatico: emergenza chirurgica entro 6 ore! La clinica prevale: non ritardare mai la sala operatoria.',
    ch_u3: 'Nella Ritenzione Urinaria Cronica (RUC) con idronefrosi bilaterale, svuota lentamente (500–600 mL) contro emorragia ex-vacuo e monitora bilancio idrico + K⁺ per poliuria post-disostruttiva.',
    ch_u4: 'Diuresi reale = Drenato − Irrigato; confusione, bradicardia e Na⁺ basso dopo TURP monopolare segnalano Sindrome da TUR (iponatriemia acuta).',
    ch_g3: 'Chvostek e Trousseau post-tiroidectomia indicano ipocalcemia acuta da ipoparatiroidismo iatrogeno: somministrare Calcio gluconato EV subito!',
    ch_g4: 'Edema a mantellina, giugulari turgide e cianosi del distretto superiore indicano Sindrome della Vena Cava Superiore (emergenza medico-chirurgica!).',
    ch_g6: 'Triade di Charcot (febbre con brivido + ittero + dolore ipocondrio DX) = Colangite acuta: decompressione biliare urgente con ERCP!',
    ch_o6: 'Dolore violento refrattario e parestesie sotto gesso = Sindrome Compartimentale: apri SUBITO il gesso e prepara fasciotomia entro 4–6 ore per evitare Volkmann!',
    ch_s4: 'Emergency Undocking in 5 passi: 1) Chiamata chiara → 2) Stop energia/libera strumenti → 3) Scollega bracci → 4) Allontana carrello → 5) Converti open.'
  };

  window.TIROCINIO.registerSubject({
    id: 'chirurgia',
    active: true,
    year: 2,
    saveKey: 'nurse_quest_chirurgia_v1',
    title: 'Chirurgia',
    icon: '🔪',
    topics: 'Urologia, Chirurgia Generale, Ortopedia + Percorso Sala Operatoria in 3 stanze (Preoperatoria → Intraoperatoria con scialitica → Postoperatoria Recovery), 60 domande uniche, 32 urgenze reali, 6 minigiochi grafici ed EGA mirati.',
    exteriorTitle: 'OSPEDALE · CHIRURGIA',
    startRoom: 'ch_esterno',
    hallRoom: 'ch_hall',
    bossRoom: 'ch_boss',
    lodeRoom: null,
    defaultSheetId: 'ch_0',
    hasLode: false,
    hasEga: true,
    hasEcgLab: false,
    guideHtml:
      '<p style="margin-top:0;">Benvenuto in <strong>Chirurgia</strong>! Ecco i reparti e il <strong>percorso Sala Operatoria in 3 stanze</strong> collegati a questa Hall:</p>' +
      '<ul><li><strong>Sinistra:</strong> Urologia (<em>Uro Lab</em>) &amp; Ortopedia e Traumatologia (<em>Trauma Lab</em>)</li>' +
      '<li><strong>Destra:</strong> Chirurgia Generale (<em>Chir Lab</em>) &amp; <strong>Blocco Operatorio (3 stanze collegate):</strong> <em>Sala Preoperatoria (Holding)</em> → <em>Sala Intraoperatoria (tavolo centrale + scialitica)</em> → <em>Sala Postoperatoria (Recovery Room)</em></li>' +
      '<li><strong>In alto:</strong> Studio del Boss Clinico (Esame Finale 8 Round)</li></ul>' +
      '<p>Ogni stanza contiene domande uniche senza ripetizioni, urgenze reali, il proprio <strong>minigioco grafico interattivo</strong> con allerta automatica e l’<strong>Analizzatore EGA / Esami</strong> con confronto finale rispetto ai range normali!</p>',
    questions: QUESTIONS,
    wardQuestions: WARD_QUESTIONS,
    urgencies: URGENCIES,
    studySheets: STUDY_SHEETS,
    medals: MEDAL_LIST,
    rooms: ROOMS,
    beds: BED_PATIENTS,
    cce: CCE_DATA,
    ambientStaff: AMBIENT_STAFF,
    roamingPatients: ROAMING_PATIENTS,
    newPatientPool: NEW_PATIENT_POOL,
    urgencyDebriefDetails: URGENCY_DEBRIEF_DETAILS,
    egaCases: EGA_CASES,
    wardEgaCases: WARD_EGA_CASES,
    wardLabs: WARD_LABS,
    ecgCases: []
  });
})();

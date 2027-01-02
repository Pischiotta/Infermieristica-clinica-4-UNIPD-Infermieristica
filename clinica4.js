(function () {
  'use strict';

  var TILE = 32;

  var QUESTIONS = {
    /* ================= 1. COLON-RETTO & STOMIE (10) ================= */
    col_1: { id: 'col_1', area: 'Colon-Retto & Stomie', q: 'Paziente con ileostomia presenta arrossamento cutaneo peristomale. Qual è la corretta procedura di stoma care?', opts: ['Tecnica sterile, disinfezione con alcol e foro a filo', 'Tecnica pulita con acqua tiepida e sapone neutro, asciugatura tamponata e foro placca +1–2 mm con stoma-metro', 'Crema oleosa e foro placca +5–6 mm', 'Clorexidina alcolica e cambio placca una volta a settimana'], ans: 1, hint: 'La stomia non è sterile: proteggi la cute dagli enzimi ileali.', rat: 'Le feci dell’ileostomia sono liquide e ricche di enzimi proteolitici altamente irritanti.', reg: 'Stoma care in tecnica pulita con acqua tiepida e sapone neutro, tamponare e ritagliare foro +1–2 mm.', tip: 'Ileostomia = Tecnica PULITA + Acqua/Sapone neutro + Foro +1–2 mm!' },
    col_2: { id: 'col_2', area: 'Colon-Retto & Stomie', q: 'Qual è la differenza principale tra ileostomia e colostomia sigmoidea?', opts: ['L’ileostomia produce feci solide', 'La colostomia sigmoidea produce feci liquide continue', 'L’ileostomia produce feci liquide/enzimatiche irritanti; la colostomia sigmoidea feci formate', 'Nessuna differenza'], ans: 2, hint: 'Più è prossimale, più è liquida.', rat: 'Nel colon avviene il riassorbimento idrico.', reg: 'Ileostomia: sacca aperta svuotabile a 1/3–1/2 e monitoraggio elettroliti.', tip: 'Prossimale = Liquida/Irritante · Distale = Formata/Irrigabile.' },
    col_3: { id: 'col_3', area: 'Colon-Retto & Stomie', q: 'Uno stoma appare pallido, violaceo e freddo nel post-op precoce. Cosa sospetti?', opts: ['Normale edema', 'Ischemia/necrosi dello stoma: allertare subito il chirurgo', 'Ernia parastomale', 'Dermatite da contatto'], ans: 1, hint: 'Stoma vitale = roseo/rosso vivo e umido.', rat: 'Il colore violaceo/nero indica compromissione vascolare.', reg: 'Controllare la vitalità a ogni turno e avvisare subito il chirurgo.', tip: 'Rosso/Umido = OK · Violaceo/Nero = NECROSI!' },
    col_4: { id: 'col_4', area: 'Colon-Retto & Stomie', q: 'A domicilio, quando va svuotata la sacca di una stomia per evitare distacchi della placca?', opts: ['Quando è completamente piena', 'Quando è piena a 1/3 – 1/2 della sua capacità', 'Solo una volta al giorno la sera', 'Ogni 15 minuti'], ans: 1, hint: 'Il peso eccessivo stacca la placca dalla cute.', rat: 'Svuotare la sacca a 1/3–1/2 riduce la trazione sulla barriera cutanea e previene infiltrazioni.', reg: 'Educare paziente e familiare allo svuotamento precoce e al cambio placca regolare.', tip: 'Sacca stomia a domicilio = Svuota a 1/3 – 1/2!' },
    col_5: { id: 'col_5', area: 'Colon-Retto & Stomie', q: 'Un paziente con ileostomia ad alta portata (> 1500 ml/die) sviluppa sete intensa, oliguria e crampi muscolari. Quale complicanza temi prioritariamente?', opts: ['Iperidratazione da ritenzione', 'Disidratazione ipovolemica e squilibrio elettrolitico (iponatremia/ipokaliemia)', 'Occlusione biliare', 'Ipercalcemia acuta'], ans: 1, hint: 'Le feci ileali fanno perdere acqua, sodio e potassio.', rat: 'Un output ileostomico elevato provoca rapida perdita di liquidi ed elettroliti con rischio di IRA prerenale.', reg: 'Monitorare bilancio idrico, output stomale, creatinina ed elettroliti; reintegrare liquidi/sali su prescrizione.', tip: 'Ileostomia ad alta portata = Monitora bilancio idrico + Na⁺/K⁺ + creatinina!' },
    col_6: { id: 'col_6', area: 'Colon-Retto & Stomie', q: 'In 4ª giornata post-resezione colica il paziente presenta febbre 38.6°C, tachicardia 116 bpm, dolore addominale diffuso e drenaggio torbido/fecaloide. Cosa sospetti?', opts: ['Normale ripresa della peristalsi', 'Deiscenza anastomotica con peritonite: avvisare urgentemente il chirurgo', 'Stipsi da oppioidi', 'Semplice meteorismo'], ans: 1, hint: 'Febbre + tachicardia + drenaggio torbido/fecaloide è un’emergenza addominale.', rat: 'La deiscenza anastomotica è una complicanza maggiore con elevato rischio di sepsi e shock settico.', reg: 'Rilevare PV, mantenere digiuno, accesso EV pervio e avvisare subito il chirurgo.', tip: 'Tachicardia + Febbre + Drenaggio fecaloide = DEISCENZA ANASTOMOTICA!' },
    col_7: { id: 'col_7', area: 'Colon-Retto & Stomie', q: 'Paziente con stomia presenta improvvisa fuoriuscita prolungata di mucosa intestinale oltre 5 cm, edematosa e congesta. Come si chiama questa complicanza e cosa fai?', opts: ['Retrazione stomale — spingere forte con garze asciutte', 'Prolasso stomale — valutare colorito/vitalità, applicare impacchi umidi freschi se indicato e avvisare il chirurgo', 'Dermatite irritativa — usare pasta alcolica', 'Normale assestamento del presidio'], ans: 1, hint: 'La mucosa protrude eccessivamente all’esterno.', rat: 'Il prolasso può andare incontro a strozzamento o ischemia se la mucosa diventa violacea.', reg: 'Non forzare mai manualmente se dolente o ischemico; controllare vitalità e avvisare il medico.', tip: 'Prolasso stomale = Controlla vitalità mucosa + NON forzare + Avvisa chirurgo!' },
    col_8: { id: 'col_8', area: 'Colon-Retto & Stomie', q: 'Paziente con ileostomia riferisce crampi addominali violenti, vomito e arresto completo della fuoriuscita di feci e gas da 12 ore. Cosa sospetti?', opts: ['Diarrea infettiva', 'Occlusione / subocclusione intestinale (es. bolo alimentare): sospendere solidi e avvisare il medico', 'Normale pausa notturna dello stoma', 'Iperattività peristaltica benigna'], ans: 1, hint: 'Un’ileostomia normalmente non resta ferma per molte ore con dolore e vomito.', rat: 'Alimenti fibrosi non masticati bene o aderenze possono ostruire il lume ileale.', reg: 'Sospendere alimentazione, rilevare PV, valutare addome e stoma, allertare il medico.', tip: 'Ileostomia ferma + Crampi + Vomito = SOSPETTA OCCLUSIONE!' },
    col_9: { id: 'col_9', area: 'Colon-Retto & Stomie', q: 'Durante lo stoma care noti che la cute peristomale è ulcerata e la placca piana continua a staccarsi perché lo stoma è rientrato sotto il piano cutaneo. Quale presidio è indicato?', opts: ['Placca piana più larga di 1 cm', 'Sistema con placca convessa e pasta/anello barriera dopo valutazione stomaterapica', 'Solo garze e cerotto di carta', 'Nessuna placca per 48 ore'], ans: 1, hint: 'Serve una forma che spinga delicatamente fuori lo stoma.', rat: 'La convessità esercita una pressione peristomale controllata che fa protrudere lo stoma migliorando la tenuta.', reg: 'Valutare cute con Scala DET e verificare assenza di lesioni da pressione da convessità.', tip: 'Stoma retratto/piano = Placca CONVESSA + anello barriera!' },
    col_10: { id: 'col_10', area: 'Colon-Retto & Stomie', q: 'Quale indicazione dietetica è corretta nei primi tempi dopo confezionamento di un’ileostomia per ridurre ostruzioni e feci eccessivamente liquide?', opts: ['Abbondare con semi, bucce, sedano crudo e bibite gassate', 'Masticare molto bene, frazionare i pasti, idratarsi adeguatamente e introdurre fibre gradualmente', 'Bere solo 300 ml di acqua al giorno', 'Digiuno serale fisso'], ans: 1, hint: 'Pensa a idratazione e rischio di bolo fibroso.', rat: 'Alimenti molto fibrosi possono ostruire l’ileostomia; un’adeguata idratazione compensa le perdite.', reg: 'Educazione alimentare progressiva personalizzata con diario degli effluenti.', tip: 'Ileostomia = Mastica bene + Idratazione + Fibre graduali!' },

    /* ================= 2. BLOCCO OPERATORIO & ANESTESIA (10) ================= */
    blo_1: { id: 'blo_1', area: 'Blocco Operatorio', q: 'Durante un’anestesia epidurale con ago di Tuohy fuoriesce liquido limpido. Cosa significa e cosa si fa?', opts: ['Posizione corretta: iniettare anestetico', 'Puntura durale accidentale (liquor): fermarsi e rimuovere subito tutto', 'Passaggio in vena: aspirare 5 ml', 'Somministrare diuretici'], ans: 1, hint: 'Nello spazio epidurale non deve esserci liquor.', rat: 'La fuoriuscita di liquido limpido indica perforazione accidentale della dura madre.', reg: 'Interrompere subito, rimuovere ago/catetere e monitorare cefalea post-puntura durale e PV.', tip: 'Ago di Tuohy + Liquor limpido = Puntura durale → RIMUOVI TUTTO!' },
    blo_2: { id: 'blo_2', area: 'Blocco Operatorio', q: 'Al risveglio da anestesia generale bilanciata, qual è la sequenza corretta per l’estubazione sicura?', opts: ['Estubare con TOF al 60%', 'Decurarizzare per primo ed estubare solo con TOF ≥ 95%', 'Estubare appena apre gli occhi senza TOF', 'Altro bolo di curaro'], ans: 1, hint: 'Serve recupero neuromuscolare completo.', rat: 'Il blocco neuromuscolare residuo causa ipoventilazione e rischio ab ingestis.', reg: 'Decurarizzare per primo e verificare Train-Of-Four (TOF) ≥ 95%.', tip: 'Risveglio = Decurarizza per primo + TOF ≥ 95%!' },
    blo_3: { id: 'blo_3', area: 'Blocco Operatorio', q: 'Raccomandazione Ministeriale n. 2/2008: al conteggio finale in sala manca una garza. Cosa fai?', opts: ['Chiudi la ferita e annota', 'Avvisare subito il chirurgo, eseguire il riconteggio e fare RX in sala operatoria', 'Guarda solo il cestino', 'RMN dopo 48 ore'], ans: 1, hint: 'La garza ha un filo radiopaco al bario.', rat: 'Previene la ritenzione di materiale nel sito chirurgico (evento sentinella).', reg: 'Avvisare subito il chirurgo, ricontare in doppio ad alta voce e fare RX intraoperatoria.', tip: 'Manca 1 garza (Racc. 2/2008) = Avvisa → Riconta → RX in sala!' },
    blo_4: { id: 'blo_4', area: 'Blocco Operatorio', q: 'Nella Checklist Chirurgica OMS, quale fase avviene subito prima dell’incisione cutanea?', opts: ['Sign In', 'Time Out', 'Sign Out', 'Dimissione'], ans: 1, hint: 'Pausa condivisa di tutto il team prima del bisturi.', rat: 'Conferma identità, sito, lato e profilassi antibiotica prima dell’incisione.', reg: 'Fermare le attività non urgenti durante il Time Out.', tip: 'Sign In → Time Out (Incisione) → Sign Out.' },
    blo_5: { id: 'blo_5', area: 'Blocco Operatorio', q: 'Durante anestesia con alogenati/succinilcolina compare improvviso rialzo rapido di EtCO₂, rigidità del massetere, tachicardia e febbre. Quale emergenza sospetti e quale antidoto prepari?', opts: ['Ipotermia accidentale — coperta calda', 'Ipertermia Maligna — sospendere trigger, iperventilare con O₂ 100% e preparare Dantrolene EV', 'Crisi vagale — sola atropina', 'Allergia lieve — antistaminico orale'], ans: 1, hint: 'L’aumento precoce di EtCO₂ è un segno cardine.', rat: 'L’ipertermia maligna è una crisi ipermetabolica potenzialmente letale scatenata da alogenati e succinilcolina.', reg: 'Sospendere subito i gas anestetici, chiamare aiuto, raffreddare e somministrare Dantrolene.', tip: 'EtCO₂ ↑ + Rigidità + Febbre = IPERTERMIA MALIGNA → DANTROLENE!' },
    blo_6: { id: 'blo_6', area: 'Blocco Operatorio', q: 'In sala risveglio il paziente dopo oppioidi EV presenta FR 6 atti/min, miosi serrata e SpO₂ 86%. Quale farmaco antagonista prepari subito su prescrizione?', opts: ['Flumazenil', 'Naloxone', 'Protamina solfato', 'Vitamina K'], ans: 1, hint: 'Oppioidi → antagonista specifico.', rat: 'Gli oppioidi deprimono il centro respiratorio causando ipoventilazione e acidosi respiratoria.', reg: 'Stimolare il paziente, somministrare O₂ e preparare Naloxone EV titolato (Flumazenil è per benzodiazepine).', tip: 'Depressione da Oppioidi (miosi + bradipnea) = NALOXONE!' },
    blo_7: { id: 'blo_7', area: 'Blocco Operatorio', q: 'Subito dopo l’estubazione il paziente sviluppa stridore inspiratorio acuto, retrazioni giugulari e rapida desaturazione (laringospasmo). Qual è l’azione prioritaria?', opts: ['Attendere 10 minuti che passi da solo', 'Chiamare subito l’anestesista, applicare O₂ 100% a pressione positiva (CPAP/maschera) e preparare farmaci/materiale di reintubazione', 'Far bere un bicchiere d’acqua', 'Abbassare il letto in Trendelenburg'], ans: 1, hint: 'Le vie aeree sono ostruite a livello glottico.', rat: 'Il laringospasmo post-estubazione può evolvere rapidamente in ipossia severa ed edema polmonare a pressione negativa.', reg: 'Mantenere pervietà vie aeree (jaw thrust), ventilazione con O₂ 100% e supporto immediato anestesiologico.', tip: 'Laringospasmo = Anestesista SUBITO + O₂ 100% pressione positiva!' },
    blo_8: { id: 'blo_8', area: 'Blocco Operatorio', q: 'Quale accorgimento infermieristico previene le ustioni cutanee da elettrobisturi monopolare in sala operatoria?', opts: ['Posizionare la piastra neutra sopra una protesi metallica o cute bagnata', 'Applicare la piastra neutra ben adesa su una massa muscolare asciutta, priva di peli e lontana da protesi metalliche', 'Non usare mai la piastra neutra', 'Appoggiare il paziente direttamente al telaio metallico'], ans: 1, hint: 'La corrente deve disperdersi su un’ampia superficie uniforme.', rat: 'Scarsa aderenza, liquidi o metallo concentrano la densità di corrente causando ustioni termiche.', reg: 'Verificare integrità cutanea prima e dopo l’intervento e assenza di ristagni di soluzioni alcoliche.', tip: 'Piastra elettrobisturi = Cute asciutta, massa muscolare, lontana da metallo!' },
    blo_9: { id: 'blo_9', area: 'Blocco Operatorio', q: 'Perché la prevenzione dell’ipotermia perioperatoria (< 36°C) è fondamentale in Blocco Operatorio?', opts: ['Solo per il comfort soggettivo', 'L’ipotermia aumenta infezioni del sito chirurgico (SSI), sanguinamento, brivido con consumo di O₂ ed eventi cardiaci', 'Accelera il risveglio dai curari', 'Riduce il fabbisogno di analgesici'], ans: 1, hint: 'Pensa a coagulazione, immunità e metabolismo.', rat: 'La vasocostrizione da freddo riduce l’ossigenazione tissutale e altera la cascata coagulativa.', reg: 'Monitorare la temperatura centrale e utilizzare riscaldamento attivo ad aria forzata e fluidi riscaldati.', tip: 'Normotermia ≥ 36°C = Meno SSI, meno sanguinamento, meno brividi!' },
    blo_10: { id: 'blo_10', area: 'Blocco Operatorio', q: 'Durante un’anestesia spinale/subaracnoidea il paziente diventa improvvisamente ipoteso (PA 78/45 mmHg) e bradicardico (FC 48 bpm) con nausea. Qual è la causa più probabile?', opts: ['Blocco simpatico con vasodilatazione periferica e riduzione del ritorno venoso', 'Iperglicemia acuta', 'Eccesso di calcio sierico', 'Crisi ipertensiva reattiva'], ans: 0, hint: 'Il blocco neurassiale spegne il tono simpatico vascolare.', rat: 'La vasodilatazione venosa e arteriosa riduce precarico e gittata; il blocco alto può coinvolgere le fibre cardioacceleratrici.', reg: 'Rilevare PV, infondere fluidi EV, preparare vasopressori/atropina su indicazione anestesiologica e O₂.', tip: 'Spinale + PA giù + FC giù = Blocco simpatico → Fluidi + Vasopressori!' },

    /* ================= 3. SHOCK ROOM & EMERGENZE (10) ================= */
    shk_1: { id: 'shk_1', area: 'Shock Room & Emergenze', q: 'Trauma 70 kg: FC 132 bpm, PA 90/55 mmHg, confusione mentale, diuresi 10 ml/h. Classe di shock ATLS e prima linea?', opts: ['Classe I — sola osservazione', 'Classe II — solo plasma', 'Classe III — prima linea infusione di cristalloidi (e preparazione emocomponenti)', 'Classe IV — nessun fluido'], ans: 2, hint: 'Perdita stimata 30–40%: cedono i compensi.', rat: 'In Classe III (1500–2000 ml) compaiono FC > 120, calo PA, confusione e oliguria.', reg: '2 accessi venosi larghi + cristalloidi riscaldati predisponendo sangue.', tip: 'FC>120 + PA giù + Confusione + Diuresi 10 ml/h = Classe III → Cristalloidi!' },
    shk_2: { id: 'shk_2', area: 'Shock Room & Emergenze', q: 'Per una trasfusione/infusione urgente in emorragia acuta, quale accesso venoso garantisce la portata massima?', opts: ['CVC bilume in succlavia', 'Agocannula periferica 16G già posizionata (corta e larga)', 'Agocannula 24G', 'PICC'], ans: 1, hint: 'Legge di Poiseuille: conta il raggio⁴ e la lunghezza corta.', rat: 'Un’agocannula corta e di grosso calibro (14G–16G) offre molta meno resistenza di un CVC lungo.', reg: 'Preferire sempre 16G periferica per riempimento rapido.', tip: 'Emergenza emorragica: 16G corta BATTE il CVC!' },
    shk_3: { id: 'shk_3', area: 'Shock Room & Emergenze', q: 'Paziente con sospetta Embolia Polmonare (TEP): qual è il quadro EGA tipico nelle fasi iniziali?', opts: ['Acidosi respiratoria con ipercapnia', 'Ipossiemia con ipocapnia e alcalosi respiratoria', 'Alcalosi metabolica', 'EGA normale'], ans: 1, hint: 'La tachipnea riflessa fa eliminare CO₂.', rat: 'L’ostruzione polmonare genera ipossiemia e iperventilazione riflessa con lavaggio di CO₂.', reg: 'Distinguere TEP (alcalosi respiratoria) da oppioidi (acidosi respiratoria → Naloxone).', tip: 'TEP = Ipossiemia + Ipocapnia + Alcalosi respiratoria!' },
    shk_4: { id: 'shk_4', area: 'Shock Room & Emergenze', q: 'Un drenaggio chirurgico mostra una perdita ematica improvvisa > 100 ml/ora. Cosa fai?', opts: ['Clampare il tubo', 'Segnalare subito al medico, rilevare PV e controllare la ferita', 'Rimuovere il drenaggio', 'Aspettare 24 ore'], ans: 1, hint: 'È un segnale d’allarme emorragico.', rat: 'Oltre 100 ml/h di sangue rosso vivo indica probabile sanguinamento attivo.', reg: 'Monitorare quantità e qualità del drenato ogni ora.', tip: 'Drenaggio > 100 ml/h ematico = ALLARME EMORRAGIA!' },
    shk_5: { id: 'shk_5', area: 'Shock Room & Emergenze', q: 'Durante una trasfusione di emazie concentrate, dopo 10 minuti il paziente sviluppa brividi, febbre, dolore lombare, dispnea e ipotensione. Qual è la PRIMA azione immediata?', opts: ['Rallentare la goccia e proseguire', 'Interrompere IMMEDIATAMENTE la trasfusione, mantenere la vena pervia con fisiologica (nuovo deflussore) e avvisare subito il medico', 'Aumentare la velocità per finire prima', 'Rimuovere l’agocannula subito'], ans: 1, hint: 'Sospetta reazione trasfusionale emolitica acuta.', rat: 'Continuare l’infusione aggrava l’emolisi intravascolare, lo shock e la CID.', reg: 'Stop immediato, fisiologica con nuovo set, PV, verifica etichette/sacca e invio al centro trasfusionale.', tip: 'Reazione trasfusionale = STOP IMMEDIATO + Nuova linea con fisiologica + Medico!' },
    shk_6: { id: 'shk_6', area: 'Shock Room & Emergenze', q: 'Paziente traumatizzato toracico presenta dispnea ingravescente, assenza di murmure vescicolare a destra, turgore giugulare, deviazione tracheale e shock (PA 75/45). Cosa sospetti?', opts: ['Polmonite lobare', 'Pneumotorace iperteso (a valvola) — emergenza vitale che richiede decompressione immediata', 'Semplice contusione costale', 'Crisi d’ansia'], ans: 1, hint: 'Shock ostruttivo + turgore giugulare + silenzio respiratorio unilaterale.', rat: 'L’aria intrappolata nel cavo pleurico comprime mediastino e vene cave impedendo il ritorno venoso.', reg: 'Allertare immediatamente il medico per decompressione toracica urgente e drenaggio, O₂ ad alti flussi.', tip: 'Silenzio polmonare + Giugulari turgide + Shock = PNX IPERTESO!' },
    shk_7: { id: 'shk_7', area: 'Shock Room & Emergenze', q: 'Quale combinazione identifica la "Triade Letale" del trauma grave in Shock Room da prevenire attivamente?', opts: ['Ipertensione, bradicardia e febbre', 'Ipotermia, acidosi metabolica e coagulopatia', 'Ipoglicemia, iperkaliemia e alcalosi', 'Tachipnea, febbre e leucocitosi'], ans: 1, hint: 'Tre fattori che si auto-alimentano nell’emorragia massiva.', rat: 'Ipotermia e acidosi inibiscono i fattori della coagulazione peggiorando l’emorragia.', reg: 'Riscaldare paziente e fluidi, correggere ipoperfusione e attivare protocollo trasfusione massiva.', tip: 'Triade Letale = Ipotermia + Acidosi + Coagulopatia!' },
    shk_8: { id: 'shk_8', area: 'Shock Room & Emergenze', q: 'Subito dopo somministrazione di antibiotico EV il paziente sviluppa orticaria diffusa, broncospasmo, edema labiale e PA 76/44 mmHg. Qual è il farmaco salvavita di PRIMA scelta?', opts: ['Paracetamolo EV', 'Adrenalina (epinefrina) intramuscolo/EV secondo protocollo anafilassi', 'Solo antistaminico orale', 'Diuretico dell’ansa'], ans: 1, hint: 'Shock anafilattico: agire subito su vie aeree e tono vascolare.', rat: 'L’adrenalina contrasta vasodilatazione, broncospasmo ed edema della glottide in pochi minuti.', reg: 'Sospendere subito il farmaco sospetto, O₂, adrenalina immediata, fluidi EV e monitoraggio continuo.', tip: 'Shock Anafilattico = STOP farmaco + ADRENALINA subito!' },
    shk_9: { id: 'shk_9', area: 'Shock Room & Emergenze', q: 'Nella gestione di un drenaggio toracico collegato a valvola ad acqua, il tubo si sconnette accidentalmente dal sistema di raccolta. Cosa fai IMMEDIATAMENTE?', opts: ['Lasciare il tubo aperto all’aria per 5 minuti', 'Immergere l’estremità sterile in fisiologica sterile (valvola ad acqua di emergenza) o riconnettere sterilmente, mai clampare a lungo se c’è perdita aerea', 'Sfilare completamente il drenaggio', 'Aspirare con siringa da 50 ml'], ans: 1, hint: 'Bisogna impedire l’ingresso di aria in pleura evitando PNX iperteso.', rat: 'L’immersione in fisiologica ricrea istantaneamente una valvola unidirezionale sicura.', reg: 'Rilevare SpO₂/FR, avvisare subito il medico e ripristinare un circuito sterile chiuso.', tip: 'Sconnessione drenaggio toracico = Immersione in fisiologica sterile + PV!' },
    shk_10: { id: 'shk_10', area: 'Shock Room & Emergenze', q: 'Paziente con sepsi addominale presenta febbre 39.2°C, PA 82/50 mmHg, lattati 4.6 mmol/L e confusione. Quali azioni rientrano nel bundle della prima ora (Sepsis-3)?', opts: ['Aspettare l’esito delle emocolture prima di iniziare antibiotici', 'Emocolture prima dell’antibiotico (senza ritardarlo), lattati, antibiotico ad ampio spettro EV e cristalloidi 30 ml/kg se ipoteso/lattati ≥ 4', 'Solo antipiretico per bocca', 'Restrizione idrica assoluta'], ans: 1, hint: 'Ogni ora di ritardo dell’antibiotico aumenta la mortalità.', rat: 'Il riconoscimento precoce dello shock settico e il bundle entro 1 ora riducono drasticamente la mortalità.', reg: 'Eseguire emocolture, lattati, antibiotico rapido, fluidi EV e valutare vasopressori (noradrenalina) se PAM < 65 mmHg.', tip: 'Sepsi 1ª ora = Lattati + Emocolture + Antibiotico EV + Cristalloidi!' },

    /* ================= 4. PERCORSO ERAS & PRE-OP (10) ================= */
    era_1: { id: 'era_1', area: 'Percorso ERAS', q: 'Intervento elettivo di colon ore 10:00 in percorso ERAS. Quale tempistica è corretta?', opts: ['Digiuno da mezzanotte e lametta', 'Liquidi chiari fino alle 08:00 (2h prima), tricotomia con clipper, antibiotico alle 09:30 (30–60 min prima)', 'Liquidi fino alle 04:00', 'Colazione solida alle 09:00'], ans: 1, hint: 'Ricorda: 2 ore · clipper · 30–60 min.', rat: 'ERAS riduce lo stress metabolico, preserva la cute (MAI lametta) e copre l’incisione.', reg: 'Liquidi chiari fino a 2h prima; rialimentazione precoce post-op.', tip: 'ERAS 10:00 → Liquidi 08:00 · Clipper · Antibiotico 09:30!' },
    era_2: { id: 'era_2', area: 'Percorso ERAS', q: 'Un familiare chiede perché facciamo alzare presto dal letto il paziente operato (mobilizzazione precoce). Risposta corretta?', opts: ['Per liberare prima il letto', 'Riduce il rischio di TVP, complicanze polmonari e favorisce la ripresa intestinale', 'Solo per farlo stancare', 'È sconsigliata per 7 giorni'], ans: 1, hint: 'Pensa a circolo venoso, polmoni e peristalsi.', rat: 'La mobilizzazione precoce previene stasi venosa, atelettasie e ileo paralitico.', reg: 'Coinvolgere paziente e familiare nel piano di mobilizzazione sicura.', tip: 'Mobilizzazione precoce = Meno TVP, meno polmoniti, prima peristalsi!' },
    era_3: { id: 'era_3', area: 'Percorso ERAS', q: 'Quale scala si usa per valutare il dolore post-operatorio in un adulto vigile e orientato?', opts: ['Scala NRS (0–10)', 'Scala di Glasgow', 'Scala di Braden', 'Scala DET'], ans: 0, hint: 'Da 0 (nessun dolore) a 10 (peggior dolore).', rat: 'Il dolore è il quinto parametro vitale e va rivalutato 30–60 min dopo terapia.', reg: 'Documentare sempre NRS prima e dopo l’analgesico.', tip: 'Dolore adulto vigile = Scala NRS 0–10.' },
    era_4: { id: 'era_4', area: 'Percorso ERAS', q: 'Un familiare nota febbre a 37.8°C nelle prime 24 ore post-operatorie. Qual è la causa più frequente?', opts: ['Sempre sepsi grave immediata', 'Risposta infiammatoria chirurgica o atelettasia polmonare precoce (da monitorare)', 'Allergia alle lenzuola', 'Non va mai riferita'], ans: 1, hint: 'Nelle prime 24–48h spesso è fisiologica o legata a scarsa espansione polmonare.', rat: 'Valutare PV, respiro, ferita e diuresi; incoraggiare respirazione profonda e mobilizzazione.', reg: 'Monitorare l’andamento termico e segnalare febbre persistente > 48h.', tip: 'Febbre < 24–48h = Spesso atelettasia/risposta chirurgica → Monitora e fai respirare!' },
    era_5: { id: 'era_5', area: 'Percorso ERAS', q: 'In 1ª giornata post-op un paziente ERAS presenta nausea e vomito post-operatorio (PONV) con dolore NRS 7/10. Qual è l’approccio ERAS più appropriato?', opts: ['Somministrare solo morfina a dosi elevate senza antiemetici', 'Analgesia multimodale opioid-sparing + antiemetico prescritto (es. ondansetron) e rivalutazione NRS/idratazione', 'Posizionare subito un SNG di routine per 5 giorni', 'Sospendere tutti i farmaci'], ans: 1, hint: 'Gli oppioidi aumentano PONV e ileo paralitico.', rat: 'L’analgesia multimodale riduce il fabbisogno di oppioidi limitando PONV, sedazione e rallentamento intestinale.', reg: 'Valutare sempre dolore e nausea, somministrare antiemetico e rivalutare dopo 30–60 min.', tip: 'ERAS = Analgesia multimodale (risparmia oppioidi!) + Gestione PONV!' },
    era_6: { id: 'era_6', area: 'Percorso ERAS', q: 'Dopo rimozione del catetere vescicale in 1ª giornata post-op, il paziente dopo 7 ore non urina, riferisce dolore sovrapubico e agitazione. Cosa fai?', opts: ['Somministrare subito un diuretico EV', 'Valutare globo vescicale (palpazione/bladder scanner) e avvisare il medico per eventuale cateterismo estemporaneo', 'Dire al paziente di bere altri 2 litri subito', 'Ignorare fino al giorno dopo'], ans: 1, hint: 'La ritenzione urinaria post-operatoria (POUR) è frequente dopo anestesia.', rat: 'La sovradistensione vescicale provoca dolore intenso, tachicardia e danno detrusoriale.', reg: 'Verificare residuo vescicale con ecografo portatile (bladder scanner) prima di procedere al cateterismo.', tip: 'Mancata minzione post-op + dolore sovrapubico = Bladder scanner per GLOBO VESCICALE!' },
    era_7: { id: 'era_7', area: 'Percorso ERAS', q: 'Durante la prima mobilizzazione in piedi il paziente diventa pallido, sudato, accusa vertigini e PA scende da 125/75 a 88/54 mmHg. Cosa fai subito?', opts: ['Continuare la camminata in corridoio per farlo riprendere', 'Accompagnare subito il paziente seduto/supino a letto, sollevare leggermente gli arti, rilevare PV e idratare/avvisare se persiste', 'Dargli un caffè caldo in piedi', 'Sospendere la mobilizzazione per 10 giorni'], ans: 1, hint: 'È un’ipotensione ortostatica post-operatoria.', rat: 'La brusca riduzione del ritorno venoso può causare sincope e caduta traumatica.', reg: 'Mobilizzare gradualmente (seduto sul bordo del letto prima di alzarsi) verificando sintomi e PV.', tip: 'Ipotensione ortostatica = Riposiziona subito supino/seduto + Rileva PV!' },
    era_8: { id: 'era_8', area: 'Percorso ERAS', q: 'In 2ª giornata post-laparotomia il paziente presenta addome disteso e timpanico, assenza di borborigmi, nausea e vomito biliare. Quale complicanza sospetti?', opts: ['Ileo paralitico post-operatorio (o ostruzione): sospendere intake orale, avvisare medico e valutare SNG decompressivo', 'Normale effetto dello spirometro', 'Ipoglicemia reattiva', 'Atelettasia basale'], ans: 0, hint: 'Distensione addominale + vomito + silenzio peristaltico.', rat: 'L’ileo prolungato richiede riposo intestinale, bilancio idro-elettrolitico (K⁺!) e decompressione se vomito persistente.', reg: 'Monitorare distensione, vomito, elettroliti (ipokaliemia peggiora l’ileo) e dolore.', tip: 'Addome disteso + Vomito + No gas = ILEO PARALITICO → Stop OS + Medico + Elettroliti!' },
    era_9: { id: 'era_9', area: 'Percorso ERAS', q: 'Perché nel protocollo ERAS si somministra un carico orale di carboidrati (liquidi chiari) fino a 2 ore prima dell’intervento (nei pazienti idonei)?', opts: ['Per aumentare la fame post-operatoria', 'Riduce l’insulino-resistenza post-operatoria, preserva la massa magra e diminuisce sete e ansia pre-op', 'Per evitare di mettere l’accesso venoso', 'Per provocare diarrea pre-op'], ans: 1, hint: 'Il digiuno prolungato da mezzanotte aumenta lo stress catabolico.', rat: 'Il carico glucidico pre-op mantiene lo stato metabolico anabolico senza aumentare il rischio di aspirazione a 2 ore.', reg: 'Verificare sempre eventuali controindicazioni (es. gastroparesi grave/occlusione).', tip: 'Carico glucidico ERAS (fino a 2h prima) = Meno insulino-resistenza e meno stress!' },
    era_10: { id: 'era_10', area: 'Percorso ERAS', q: 'Qual è l’uso corretto dello spirometro incentivante nel post-operatorio per prevenire atelettasie?', opts: ['Soffiare forte dentro il boccaglio', 'Eseguire inspirazioni lente e profonde attraverso il boccaglio mantenendo la pallina/pistone sollevato per alcuni secondi, in posizione semiseduta', 'Usarlo solo una volta a settimana', 'Usarlo da supini piatti subito dopo pranzo'], ans: 1, hint: 'Serve a espandere gli alveoli inspirando profondamente.', rat: 'L’inspirazione lenta e sostenuta recluta gli alveoli basali riducendo atelettasie e polmoniti post-op.', reg: 'Associare a buon controllo del dolore e mobilizzazione precoce.', tip: 'Spirometro incentivante = INSPIRAZIONE lenta e profonda (NON soffiare!).' },

    /* ================= 5. ORTOPEDIA & TVP/TEP (10) ================= */
    ort_1: { id: 'ort_1', area: 'Ortopedia & TVP/TEP', q: 'In un paziente con frattura prossimale di femore, entro quante ore è raccomandato operare?', opts: ['Entro 48 ore', 'Entro 7 giorni', 'Dopo 2 settimane', 'Mai urgente'], ans: 0, hint: 'Riduce mortalità, TVP e delirium.', rat: 'L’intervento precoce abbatte complicanze da allettamento nell’anziano.', reg: 'Gestire dolore, idratazione e prevenzione delirium.', tip: 'Frattura di Femore = Operare entro 48 ORE!' },
    ort_2: { id: 'ort_2', area: 'Ortopedia & TVP/TEP', q: 'Qual è il nome esatto delle calze usate per la profilassi meccanica della TVP?', opts: ['Calze elastiche normali', 'Calze a compressione graduata (pressione massima alla caviglia, decrescente verso la coscia)', 'Benda stretta al ginocchio', 'Calze termiche'], ans: 1, hint: 'Usa la definizione precisa d’esame.', rat: 'La compressione graduata facilita il ritorno venoso profondo.', reg: 'Controllare integrità cutanea e assenza di arteriopatia grave.', tip: 'Mai "calze elastiche": dì CALZE A COMPRESSIONE GRADUATA!' },
    ort_3: { id: 'ort_3', area: 'Ortopedia & TVP/TEP', q: 'Quali sono le "5 P" della sindrome compartimentale acuta in un arto ingessato?', opts: ['Pain (dolore sproporzionato), Pallor, Paresthesia, Pulselessness, Paralysis', 'Pirosi, Prurito, Poliuria...', 'Polso lento, Pressione alta...', 'Pleurite, Polmonite...'], ans: 0, hint: 'Il segno precoce è il dolore intenso resistente agli analgesici.', rat: 'L’aumento pressorio nel compartimento causa ischemia muscolo-nervosa.', reg: 'Segnalare subito dolore ingravescente e parestesie.', tip: 'Sindrome compartimentale = 5 P (Pain è il campanello precoce!).' },
    ort_4: { id: 'ort_4', area: 'Ortopedia & TVP/TEP', q: 'In Recovery Room (regola 3+3+3), per quanto tempo minimo i PV devono essere stabili prima della dimissione?', opts: ['5 minuti', 'Almeno 30 minuti', '4 ore', 'Nessun minimo'], ans: 1, hint: '3 Testa/Respiro + 3 Stabilità + 3 Comfort.', rat: 'Esclude complicanze immediate post-estubazione.', reg: 'Verificare coscienza, PV stabili ≥ 30 min, assenza emorragie e normotermia.', tip: 'Recovery Room 3+3+3 = PV stabili ≥ 30 MINUTI!' },
    ort_5: { id: 'ort_5', area: 'Ortopedia & TVP/TEP', q: 'Un paziente con frattura di femore sviluppa a 36 ore dispnea improvvisa, confusione mentale acuta e petecchie congiuntivali/toraciche. Quale complicanza ortopedica temi?', opts: ['Semplice allergia cutanea', 'Sindrome da Embolia Adiposa (triade: insufficienza respiratoria, sintomi neurologici, petecchie)', 'Sindrome compartimentale', 'Gastrite acuta'], ans: 1, hint: 'Frattura ossa lunghe + ipossiemia + confusione + petecchie.', rat: 'Goccioline lipidiche midollari possono embolizzare polmoni, encefalo e microcircolo cutaneo nelle prime 24–72h.', reg: 'Somministrare O₂, monitorare SpO₂/stato neurologico e avvisare immediatamente il medico.', tip: 'Frattura femore + Dispnea + Confusione + Petecchie = EMBOLIA ADIPOSA!' },
    ort_6: { id: 'ort_6', area: 'Ortopedia & TVP/TEP', q: 'In 3ª giornata post-protesi d’anca il paziente riferisce dolore e tensione al polpaccio destro, che appare gonfio (+3 cm rispetto al sinistro), caldo e arrossato. Cosa NON devi fare e cosa fai?', opts: ['Massaggiare energicamente il polpaccio per sciogliere il gonfiore', 'NON massaggiare l’arto, tenere il paziente a riposo e avvisare subito il medico per sospetta TVP (eco-Doppler)', 'Far fare subito le scale', 'Togliere la profilassi anticoagulante di tua iniziativa'], ans: 1, hint: 'Un trombo venoso profondo può mobilizzarsi e causare TEP!', rat: 'Massaggiare un arto con TVP rischia di distaccare l’embolo verso il circolo polmonare.', reg: 'Misurare circonferenza, rilevare PV/SpO₂, riposo a letto e segnalazione medica urgente.', tip: 'Sospetta TVP (polpaccio gonfio/caldo) = MAI massaggiare + Riposo + Medico!' },
    ort_7: { id: 'ort_7', area: 'Ortopedia & TVP/TEP', q: 'Quali movimenti vanno evitati nel post-operatorio di protesi totale d’anca (accesso posteriore) per prevenire la lussazione della protesi?', opts: ['Flessione dell’anca > 90°, adduzione (incrociare le gambe) e intrarotazione', 'Estensione della caviglia', 'Respirazione profonda', 'Uso del cuscino abduttore'], ans: 0, hint: 'Ricorda i 3 divieti dell’anca protesizzata.', rat: 'Flessione eccessiva, gambe incrociate o rotazione interna spingono la testa femorale fuori dal cotile.', reg: 'Usare cuscino abduttore tra le ginocchia, sedute rialzate e alzawater.', tip: 'Protesi d’anca = NO flessione > 90°, NO incrociare le gambe, NO intrarotazione!' },
    ort_8: { id: 'ort_8', area: 'Ortopedia & TVP/TEP', q: 'Un paziente anziano ricoverato per frattura di femore diventa improvvisamente agitato, disorientato nel tempo/spazio e ha allucinazioni la sera (delirium acuto). Quale approccio infermieristico è prioritario?', opts: ['Contenzione fisica immediata al buio', 'Ricercare cause scatenanti (dolore, ipossia, globo vescicale, infezioni, disidratazione), riorientare con calma, garantire occhiali/apparecchi acustici e avvisare il medico', 'Ignorare perché è "normale demenza"', 'Sedare senza rilevare parametri'], ans: 1, hint: 'Il delirium ha esordio acuto e spesso una causa organica trattabile!', rat: 'Dolore non controllato, ipossia, ritenzione urinaria e disidratazione sono trigger classici del delirium post-op.', reg: 'Rilevare SpO₂, TC, glicemia, NRS, diuresi e applicare misure ambientali rassicuranti.', tip: 'Delirium acuto = Cerca cause (ipossia, dolore, globo, infezione) + Riorienta!' },
    ort_9: { id: 'ort_9', area: 'Ortopedia & TVP/TEP', q: 'Quale sede e tecnica sono corrette per la somministrazione sottocutanea di EBPM (es. enoxaparina) nella profilassi della TVP?', opts: ['Intramuscolo nel gluteo con aspirazione', 'Sottocute nell’addome antero-laterale (almeno 5 cm dall’ombelico), a 90° su plica cutanea, SENZA espellere la bolla d’aria e SENZA massaggiare', 'Endovena in bolo rapido', 'Sempre nello stesso punto del braccio'], ans: 1, hint: 'La bolla d’aria nella siringa preriempita ha uno scopo preciso.', rat: 'La bolla sigilla il farmaco nel sottocute riducendo lividi; massaggiare aumenta il rischio di ematoma.', reg: 'Alternare lato destro e sinistro dell’addome e controllare piastrine/sanguinamenti.', tip: 'EBPM s.c. = Addome 90°, NO espellere bolla, NO aspirare, NO massaggiare!' },
    ort_10: { id: 'ort_10', area: 'Ortopedia & TVP/TEP', q: 'In un paziente con gesso chiuso all’arto inferiore che riferisce dolore fortissimo non calmato dalla morfina, quale azione infermieristica è errata?', opts: ['Segnalare immediatamente all’ortopedico per bivalvare/aprire il gesso', 'Elevare l’arto ben sopra il livello del cuore e applicare ghiaccio stretto ritardando la chiamata al medico', 'Valutare sensibilità, calore, riempimento capillare e motilità delle dita', 'Rilevare parametri vitali'], ans: 1, hint: 'Nella sindrome compartimentale l’elevazione eccessiva riduce la perfusione arteriosa!', rat: 'Elevare troppo l’arto riduce la pressione di perfusione arteriosa peggiorando l’ischemia; serve apertura immediata del gesso/fasciotomia.', reg: 'Mantenere l’arto a livello del cuore e allertare con massima urgenza l’ortopedico.', tip: 'Sospetta sindrome compartimentale = Arto a livello cuore (NON troppo alto!) + Ortopedico SUBITO!' },

    /* ================= 6. SENOLOGIA & FERITE (10) ================= */
    sen_1: { id: 'sen_1', area: 'Senologia & Ferite', q: 'Dopo mastectomia destra con svuotamento ascellare, dove si eseguono prelievi e rilevazione della PA?', opts: ['Sull’arto destro', 'Prelievo a destra e PA a sinistra', 'Sia prelievo sia PA esclusivamente sull’arto sinistro (controlaterale)', 'Solo sull’arto inferiore'], ans: 2, hint: 'Lo svuotamento ascellare compromette il drenaggio linfatico destro.', rat: 'Compressioni e venipunture sul lato operato favoriscono linfedema cronico.', reg: 'Usare sempre l’arto controlaterale e apporre avviso.', tip: 'Svuotamento ascellare = MAI PA o prelievi sul braccio operato!' },
    sen_2: { id: 'sen_2', area: 'Senologia & Ferite', q: 'Dopo un colpo di tosse, paziente post-laparotomia presenta deiscenza con eviscerazione. Cosa fai IMMEDIATAMENTE?', opts: ['Garze asciutte e camminare', 'Reinserire le anse in addome', 'Posizione semi-Fowler, coprire le anse con teli sterili bagnati di fisiologica tiepida e chiamare il medico', 'Applicare ghiaccio'], ans: 2, hint: 'MAI reinserire i visceri e NON farli seccare.', rat: 'Semi-Fowler riduce la tensione; teli sterili umidi proteggono le anse da ischemia.', reg: 'Monitorare PV e allertare urgentemente il chirurgo.', tip: 'Eviscerazione = Semi-Fowler + Teli sterili bagnati + Medico SUBITO!' },
    sen_3: { id: 'sen_3', area: 'Senologia & Ferite', q: 'Quale segno su una ferita chirurgica al 4° giorno indica probabile infezione del sito chirurgico (SSI)?', opts: ['Bordi asciutti e ben accostati', 'Eritema ingravescente, calore, dolore pulsante, edema e secrezione purulenta', 'Lieve prurito da cicatrizzazione', 'Punti metallici intatti'], ans: 1, hint: 'I segni classici di flogosi + pus.', rat: 'La comparsa di essudato purulento ed eritema richiede valutazione medica e tampone se indicato.', reg: 'Eseguire medicazione in asepsi e documentare l’aspetto della ferita.', tip: 'SSI = Eritema + Calore + Dolore + Secrezione purulenta!' },
    sen_4: { id: 'sen_4', area: 'Senologia & Ferite', q: 'In 1ª giornata post-mastectomia noti improvviso gonfiore teso, ecchimosi estesa della parete toracica, dolore crescente e riempimento rapido del drenaggio Redon con sangue rosso vivo. Cosa sospetti?', opts: ['Semplice sieroma cronico', 'Ematoma post-operatorio in espansione / sanguinamento attivo: avvisare subito il chirurgo e monitorare PV', 'Linfedema tardivo', 'Normale riassorbimento dei punti'], ans: 1, hint: 'Tensione rapida + sangue vivo nel drenaggio nelle prime 24h.', rat: 'Un ematoma in rapida espansione può richiedere revisione chirurgica dell’emostasi.', reg: 'Rilevare PA/FC, verificare pervietà drenaggio, non rimuovere medicazione senza indicazione e chiamare il chirurgo.', tip: 'Gonfiore teso rapido + Sangue nel Redon = EMATOMA ATTIVO → Chirurgo subito!' },
    sen_5: { id: 'sen_5', area: 'Senologia & Ferite', q: 'Un drenaggio aspirativo chiuso tipo Redon/Jackson-Pratt perde improvvisamente il vuoto (soffietto completamente espanso) e non drena più. Cosa controlli?', opts: ['Niente, è meglio senza vuoto', 'Verificare integrità e connessioni del circuito, svuotare in asepsi se pieno, ripristinare la depressione se prescritto e segnalare se c’è perdita d’aria persistente', 'Iniettare aria nel drenaggio', 'Tagliare il tubo con le forbici'], ans: 1, hint: 'Il drenaggio chiuso lavora grazie alla pressione negativa.', rat: 'La perdita di vuoto favorisce accumulo di sangue/siero (ematoma/sieroma) nei tessuti.', reg: 'Controllare vuoto, quantità e qualità del drenato a ogni turno registrandolo in cartella.', tip: 'Drenaggio chiuso senza vuoto = Controlla circuito + Ripristina aspirazione in asepsi!' },
    sen_6: { id: 'sen_6', area: 'Senologia & Ferite', q: 'Quale educazione è fondamentale per prevenire il linfedema cronico del braccio dopo dissezione linfonodale ascellare?', opts: ['Sollevare pesi elevati subito e fare bagni bollenti', 'Proteggere la cute da tagli/punture/ustioni, evitare indumenti stretti o bracciali pressori sul lato operato ed eseguire esercizi dolci graduali', 'Tenere il braccio immobile in tasca per 6 mesi', 'Fare prelievi ematici mensili sul braccio operato'], ans: 1, hint: 'Ogni trauma, infezione o costrizione sovraccarica il circolo linfatico residuo.', rat: 'Microlesioni cutanee possono scatenare linfangite e linfedema cronico irreversibile.', reg: 'Fornire opuscolo educativo e segnalare precocemente senso di pesantezza o aumento di circonferenza.', tip: 'Prevenzione Linfedema = Proteggi cute + NO costrizioni/PA/prelievi + Esercizi dolci!' },
    sen_7: { id: 'sen_7', area: 'Senologia & Ferite', q: 'Nell’esecuzione di una medicazione sterile di una ferita chirurgica lineare chiusa, qual è la direzione corretta della detersione?', opts: ['Dalla cute circostante verso il centro della ferita', 'Dal centro (zona più pulita) verso l’esterno (zona meno pulita), usando ogni garza una sola volta', 'Con movimenti circolari avanti e indietro con la stessa garza', 'Solo con acqua di rubinetto non sterile'], ans: 1, hint: 'Principio base dell’asepsi: dal più pulito al più sporco.', rat: 'Passare dalla periferia verso la rima trasporta flora cutanea dentro l’incisione.', reg: 'Tecnica no-touch o guanti sterili, una garza per ogni passaggio.', tip: 'Medicazione ferita chiusa = Dal CENTRO (più pulito) verso l’ESTERNO, 1 garza per passaggio!' },
    sen_8: { id: 'sen_8', area: 'Senologia & Ferite', q: 'Quale caratteristica distingue un sieroma post-mastectomia da una ferita infetta (SSI)?', opts: ['Il sieroma è una raccolta fluida sottocutanea fluttuante di liquido limpido/sieroso senza febbre né pus; l’SSI presenta eritema caldo, dolore pulsante, pus e spesso febbre', 'Il sieroma dà sempre shock settico immediato', 'Non c’è alcuna differenza clinica', 'L’SSI non provoca mai eritema'], ans: 0, hint: 'Sieroma = siero/linfa; SSI = infezione purulenta.', rat: 'Il sieroma è frequente dopo dissezione ascellare e si monitora/aspira se teso; l’SSI richiede coltura e terapia mirata.', reg: 'Ispezionare sempre cute, temperatura locale, dolore e qualità del liquido.', tip: 'Sieroma = Raccolta sierosa fluttuante · SSI = Eritema + Calore + Pus + Febbre!' },
    sen_9: { id: 'sen_9', area: 'Senologia & Ferite', q: 'Una paziente sottoposta a mastectomia esprime angoscia guardando la medicazione e teme di non riconoscere più il proprio corpo. Qual è l’intervento infermieristico più appropriato?', opts: ['Minimizzare dicendo "l’importante è essere viva, non ci pensi"', 'Ascolto attivo ed empatico, validazione delle emozioni, rispetto dei tempi della paziente e coinvolgimento del supporto psiconcologico se desiderato', 'Mostrare la ferita a forza il giorno 0', 'Cambiare subito argomento'], ans: 1, hint: 'L’alterazione dell’immagine corporea è una diagnosi infermieristica chiave in senologia.', rat: 'Una relazione d’aiuto empatica migliora l’adattamento psicologico e l’aderenza al percorso terapeutico.', reg: 'Garantire privacy, ascolto non giudicante e continuità assistenziale multidisciplinare.', tip: 'Immagine corporea in Senologia = Ascolto empatico + Rispetto tempi + Supporto!' },
    sen_10: { id: 'sen_10', area: 'Senologia & Ferite', q: 'Qual è la regola per il primo cambio di una medicazione sterile su una ferita chirurgica chiusa per prima intenzione se è pulita e asciutta?', opts: ['Cambiarla ogni 4 ore nelle prime 24 ore', 'Mantenerla chiusa e intatta per le prime 24–48 ore (salvo sanguinamento, distacco o segni di infezione)', 'Rimuoverla definitivamente dopo 2 ore', 'Applicare sempre pomata antibiotica di routine'], ans: 1, hint: 'Nelle prime 24–48h si forma il sigillo di fibrina protettivo.', rat: 'Scoprire inutilmente la ferita nelle prime 24–48h aumenta il rischio di contaminazione esogena.', reg: 'Controllare esternamente la medicazione per trasudazione e sostituire subito solo se bagnata/staccata.', tip: 'Ferita chiusa pulita = NON scoprire nelle prime 24–48h (salvo sporca/bagnata)!' },

    /* ================= 7. APPROFONDIMENTI ★ (4) ================= */
    lod_1: { id: 'lod_1', area: 'Approfondimenti ★', q: 'Compenso respiratorio acuto di un’acidosi metabolica primitiva?', opts: ['Ipoventilazione', 'Iperventilazione compensatoria con riduzione della PaCO₂', 'Solo escrezione epatica', 'Nessun compenso'], ans: 1, hint: 'Il polmone elimina CO₂.', rat: 'Riducendo la PaCO₂ il pH tende a tornare verso la neutralità.', reg: 'Valutare sempre pH, PaCO₂ e HCO₃⁻ insieme.', tip: 'Acidosi metabolica → Iperventilazione (PaCO₂ scende!).' },
    lod_2: { id: 'lod_2', area: 'Approfondimenti ★', q: 'Cosa valuta la Scala DET e quando si usano le placche convesse?', opts: ['DET = dolore', 'DET valuta la cute peristomale; placche convesse per stomi retratti, piani o in pieghe', 'DET = quantità feci', 'Convesse vietate'], ans: 1, hint: 'Discoloration, Erosion, Tissue.', rat: 'La convessità fa protrudere lo stoma prevenendo infiltrazioni.', reg: 'Monitorare la cute da pressione.', tip: 'DET = Cute · Convesse = Retratti/Piani.' },
    lod_3: { id: 'lod_3', area: 'Approfondimenti ★', q: 'Triade elettrolitica della Refeeding Syndrome?', opts: ['Iper Na, Ca, Glu', 'Ipofosfatemia, ipokaliemia, ipomagnesiemia', 'Aumento di tutti', 'Solo iponatremia'], ans: 1, hint: 'L’insulina sposta 3 elettroliti nelle cellule.', rat: 'Crollo rapido di P, K, Mg alla ripresa nutrizionale.', reg: 'Ripresa graduale + tiamina + controllo elettroliti.', tip: 'Refeeding = Crollo P, K, Mg!' },
    lod_4: { id: 'lod_4', area: 'Approfondimenti ★', q: 'Differenza tra Sugammadex e Neostigmina nel risveglio?', opts: ['Sugammadex incapsula selettivamente rocuronio/vecuronio senza effetti muscarinici; Neostigmina richiede spesso atropina', 'Neostigmina è per oppioidi', 'Sugammadex è per BDZ', 'Identici'], ans: 0, hint: 'Incapsulante selettivo.', rat: 'Evita bradicardia muscarinica.', reg: 'Verificare comunque TOF ≥ 95%.', tip: 'Sugammadex = Rocuronio/Vecuronio · Neostigmina = + Atropina.' },

    /* ================= 8. BOSS CLINICO — 8 DOMANDE DEDICATE ================= */
    c4_boss_1: { id: 'c4_boss_1', area: 'Boss Clinico · Stomie', q: 'Quale tipo di stomia consente, in pazienti selezionati e su prescrizione medica, la tecnica dell’irrigazione per ottenere continenza temporanea?', opts: ['Ileostomia terminale', 'Colostomia sigmoidea/discendente sinistra', 'Urostomia sec. Bricker', 'Digiunostomia'], ans: 1, hint: 'Serve una derivazione distale con feci formate.', rat: 'Solo nel colon discendente/sigma le feci sono sufficientemente formate per beneficiare dell’irrigazione.', reg: 'Mai irrigare un’ileostomia o una colostomia trasversa/destra.', tip: 'Irrigazione stomale = SOLO Colostomia sinistra/sigmoidea!' },
    c4_boss_2: { id: 'c4_boss_2', area: 'Boss Clinico · Sala Operatoria', q: 'Nel posizionamento sul tavolo operatorio, qual è il principale rischio di un’iperabduzione del braccio > 90° sul reggibraccio?', opts: ['Frattura del femore', 'Lesione da stiramento del plesso brachiale', 'Trombosi della vena safena', 'Pneumotorace'], ans: 1, hint: 'Nervi della spalla e dell’arto superiore.', rat: 'L’abduzione oltre 90° stira le radici del plesso brachiale causando neuropatie post-op.', reg: 'Mantenere il braccio abdotto < 90° con palmo supinato e protezioni antidecubito.', tip: 'Posizionamento S.O. = Braccio < 90° per proteggere il PLESSO BRACHIALE!' },
    c4_boss_3: { id: 'c4_boss_3', area: 'Boss Clinico · Shock', q: 'Quale parametro di laboratorio riflette precocemente l’ipoperfusione tissutale e il metabolismo anaerobio nello shock (anche prima del crollo pressorio)?', opts: ['Bilirubina indiretta', 'Lattati arteriosi/venosi (> 2 mmol/L)', 'Colesterolo HDL', 'Gamma-GT'], ans: 1, hint: 'Senza ossigeno le cellule producono acido lattico.', rat: 'L’iperlattatemia indica ipoperfusione cellulare e la sua clearance guida l’efficacia della rianimazione.', reg: 'Valutare trend dei lattati, diuresi oraria e stato di coscienza.', tip: 'Ipoperfusione nello shock = LATTATI in salita!' },
    c4_boss_4: { id: 'c4_boss_4', area: 'Boss Clinico · ERAS', q: 'Secondo le linee guida ERAS, la preparazione intestinale meccanica (lassativi osmotici) di routine prima di chirurgia colica elettiva è:', opts: ['Obbligatoria per tutti i pazienti', 'Non più raccomandata di routine (salvo casi specifici come chirurgia rettale selezionata), per evitare disidratazione e squilibri', 'Sostituita dal digiuno di 72 ore', 'Eseguita solo dopo l’intervento'], ans: 1, hint: 'ERAS riduce gli interventi non basati su evidenze che disidratano il paziente.', rat: 'La preparazione meccanica routinaria aumenta disidratazione, squilibri elettrolitici e stress senza ridurre le deiscenze.', reg: 'Seguire il protocollo chirurgico specifico evitando disidratazione pre-op.', tip: 'ERAS = Niente preparazione intestinale di routine nel colon!' },
    c4_boss_5: { id: 'c4_boss_5', area: 'Boss Clinico · Ortopedia', q: 'Quale punteggio della scala di Aldrete modificata è tradizionalmente richiesto (insieme a PV stabili ≥ 30 min) per il trasferimento sicuro dalla Recovery Room al reparto?', opts: ['≥ 4/10', '≥ 9/10 (con nessun parametro a 0)', 'Esattamente 5/10', 'Non si usa in Recovery Room'], ans: 1, hint: 'Valuta attività motoria, respiro, circolo, coscienza e SpO₂.', rat: 'Aldrete ≥ 9/10 conferma recupero adeguato da anestesia generale/sedazione.', reg: 'Associare sempre a controllo dolore, nausea, normotermia e assenza sanguinamenti (3+3+3).', tip: 'Dimissione Recovery Room = Aldrete ≥ 9/10 + PV stabili ≥ 30 min!' },
    c4_boss_6: { id: 'c4_boss_6', area: 'Boss Clinico · Senologia', q: 'Quale fascia di temperatura della soluzione fisiologica va usata per bagnare i teli sterili in caso di eviscerazione addominale?', opts: ['Ghiacciata (4°C)', 'Tiepida (circa 37°C, temperatura corporea)', 'Bollente (> 60°C)', 'Non si usa fisiologica, ma alcol'], ans: 1, hint: 'Evita sia vasocostrizione ischemica sia ustione.', rat: 'La fisiologica sterile tiepida mantiene idratate e normotermiche le anse esposte prevenendo vasospasmo e ipotermia.', reg: 'Coprire delicatamente senza comprimere e monitorare PV fino all’ingresso in sala.', tip: 'Eviscerazione = Teli sterili con fisiologica TIEPIDA!' },
    c4_boss_7: { id: 'c4_boss_7', area: 'Boss Clinico · Sicurezza', q: 'Nella fase "Sign Out" della Checklist OMS (prima che il paziente lasci la sala operatoria), quale verifica infermieristica è obbligatoria?', opts: ['Solo il nome del chirurgo', 'Conteggio finale di garze/strumenti/aghi, corretta etichettatura dei campioni istologici e criticità per il post-operatorio', 'La tricotomia cutanea', 'La preparazione della colazione'], ans: 1, hint: 'È la chiusura del cerchio di sicurezza a fine intervento.', rat: 'Previene ritenzione di materiale, scambi di campioni anatomopatologici e handover incompleti.', reg: 'Confermare ad alta voce con tutto il team prima dell’uscita dalla sala.', tip: 'Sign Out = Conta finale + Etichettatura campioni + Criticità post-op!' },
    c4_boss_8: { id: 'c4_boss_8', area: 'Boss Clinico · Emergenze', q: 'Qual è la diuresi oraria minima target nell’adulto (70 kg) per considerare adeguata la perfusione renale durante rianimazione volemica?', opts: ['≥ 0,5 ml/kg/h (circa 35 ml/h)', '5 ml/h', '200 ml/h fissi', 'La diuresi non riflette la perfusione'], ans: 0, hint: 'Mezzo millilitro per chilo all’ora.', rat: 'Una diuresi ≥ 0,5 ml/kg/h nell’adulto è un indicatore clinico affidabile di perfusione d’organo adeguata.', reg: 'Rilevare diuresi oraria con urinometro nei pazienti instabili o in shock.', tip: 'Perfusione renale adulto = Diuresi ≥ 0,5 ml/kg/h!' }
  };

  var WARD_QUESTIONS = {
    colon: ['col_1', 'col_2', 'col_3', 'col_4', 'col_5', 'col_6', 'col_7', 'col_8', 'col_9', 'col_10'],
    blocco: ['blo_1', 'blo_2', 'blo_3', 'blo_4', 'blo_5', 'blo_6', 'blo_7', 'blo_8', 'blo_9', 'blo_10'],
    shock: ['shk_1', 'shk_2', 'shk_3', 'shk_4', 'shk_5', 'shk_6', 'shk_7', 'shk_8', 'shk_9', 'shk_10'],
    eras: ['era_1', 'era_2', 'era_3', 'era_4', 'era_5', 'era_6', 'era_7', 'era_8', 'era_9', 'era_10'],
    orto: ['ort_1', 'ort_2', 'ort_3', 'ort_4', 'ort_5', 'ort_6', 'ort_7', 'ort_8', 'ort_9', 'ort_10'],
    seno: ['sen_1', 'sen_2', 'sen_3', 'sen_4', 'sen_5', 'sen_6', 'sen_7', 'sen_8', 'sen_9', 'sen_10']
  };

  /* 36 Urgenze cliniche realistiche e distinte (6 per reparto) */
  var URGENCIES = {
    colon: [
      { id: 'u_col_1', bedIdx: 0, title: 'Ischemia acuta dello stoma (mucosa violacea)', vitals: [{ l: 'PA', v: '116/70' }, { l: 'FC', v: '102 bpm', a: true }, { l: 'Stoma', v: 'Violaceo/Freddo', a: true }], labs: 'Lattati 2.8 mmol/L · Stoma pallido-violaceo all’ispezione.', handover: '🚨 Allarme vascolare stomale: agisci subito!', qId: 'col_3' },
      { id: 'u_col_2', bedIdx: 2, title: 'Ileostomia ad alta portata (> 1800 ml/die) con ipovolemia', vitals: [{ l: 'PA', v: '92/58', a: true }, { l: 'FC', v: '118 bpm', a: true }, { l: 'Diuresi', v: '18 ml/h', a: true }], labs: 'Na⁺ 129 mEq/L · K⁺ 3.1 mEq/L · Creatinina 1.9 mg/dL.', handover: '🚨 Output ileostomico massivo e segni di disidratazione!', qId: 'col_5' },
      { id: 'u_col_3', bedIdx: 1, title: 'Sospetta deiscenza anastomotica con drenaggio fecaloide', vitals: [{ l: 'TC', v: '38.8 °C', a: true }, { l: 'FC', v: '122 bpm', a: true }, { l: 'PA', v: '96/60', a: true }], labs: 'WBC 18.400/µL · PCR 210 mg/L · Drenaggio addominale torbido.', handover: '🚨 Addome acuto e drenaggio fecaloide in 4ª giornata!', qId: 'col_6' },
      { id: 'u_col_4', bedIdx: 3, title: 'Prolasso acuto della mucosa stomale (> 6 cm)', vitals: [{ l: 'PA', v: '134/82' }, { l: 'FC', v: '96 bpm' }, { l: 'Stoma', v: 'Prolasso 6 cm', a: true }], labs: 'Paziente spaventato dopo colpo di tosse; mucosa edematosa.', handover: '🚨 Protrusione improvvisa della stomia!', qId: 'col_7' },
      { id: 'u_col_5', bedIdx: 0, title: 'Arresto ileostomia con crampi violenti e vomito', vitals: [{ l: 'PA', v: '110/68' }, { l: 'NRS', v: '8/10', a: true }, { l: 'Output', v: '0 ml da 12h', a: true }], labs: 'Addome disteso · Assenza completa di gas e feci nella sacca.', handover: '🚨 Sospetta occlusione intestinale!', qId: 'col_8' },
      { id: 'u_col_6', bedIdx: 2, title: 'Infiltrazione peristomale severa su stoma retratto', vitals: [{ l: 'PA', v: '124/76' }, { l: 'NRS', v: '6/10', a: true }, { l: 'Cute', v: 'Ulcerata (DET ↑)', a: true }], labs: 'Distacco ripetuto placca piana per retrazione sotto piano cutaneo.', handover: '🚨 Serve scelta corretta del presidio stomale!', qId: 'col_9' }
    ],
    blocco: [
      { id: 'u_blo_1', bedIdx: 0, title: 'Fuoriuscita di liquido limpido da ago di Tuohy', vitals: [{ l: 'PA', v: '112/68' }, { l: 'FC', v: '84 bpm' }, { l: 'Tuohy', v: 'Liquor limpido!', a: true }], labs: 'Procedura epidurale in corso: gocciolamento limpido continuo.', handover: '🚨 Sospetta puntura durale accidentale!', qId: 'blo_1' },
      { id: 'u_blo_2', bedIdx: 2, title: 'Blocco neuromuscolare residuo al risveglio (TOF 68%)', vitals: [{ l: 'SpO₂', v: '91% O₂', a: true }, { l: 'TOF', v: '68% (<95%)', a: true }, { l: 'EtCO₂', v: '52 mmHg', a: true }], labs: 'Respiro superficiale e debolezza muscolare prima dell’estubazione.', handover: '🚨 Rischio ipoventilazione post-curarizzazione!', qId: 'blo_2' },
      { id: 'u_blo_3', bedIdx: 1, title: 'Crisi di Ipertermia Maligna intraoperatoria', vitals: [{ l: 'EtCO₂', v: '78 mmHg!', a: true }, { l: 'TC', v: '39.6 °C', a: true }, { l: 'FC', v: '142 bpm', a: true }], labs: 'Rigidità del massetere e rapido rialzo EtCO₂ sotto alogenati.', handover: '🚨 Emergenza ipermetabolica in sala operatoria!', qId: 'blo_5' },
      { id: 'u_blo_4', bedIdx: 3, title: 'Depressione respiratoria da oppioidi in Recovery', vitals: [{ l: 'FR', v: '6 atti/m', a: true }, { l: 'SpO₂', v: '85% AA', a: true }, { l: 'Pupille', v: 'Miotiche', a: true }], labs: 'EGA: pH 7.28 · PaCO₂ 62 mmHg (acidosi respiratoria).', handover: '🚨 Sovradosaggio oppioidi: prepara l’antagonista!', qId: 'blo_6' },
      { id: 'u_blo_5', bedIdx: 2, title: 'Laringospasmo acuto post-estubazione', vitals: [{ l: 'SpO₂', v: '82%!', a: true }, { l: 'FC', v: '128 bpm', a: true }, { l: 'Respiro', v: 'Stridore acuto', a: true }], labs: 'Ostruzione glottica acuta con tirage sopragiugulare.', handover: '🚨 Emergenza vie aeree subito dopo estubazione!', qId: 'blo_7' },
      { id: 'u_blo_6', bedIdx: 0, title: 'Ipotensione e bradicardia severa post-spinale', vitals: [{ l: 'PA', v: '76/44', a: true }, { l: 'FC', v: '46 bpm', a: true }, { l: 'Stato', v: 'Nausea/Pallore', a: true }], labs: 'Anestesia subaracnoidea eseguita 8 minuti fa.', handover: '🚨 Blocco simpatico acuto in atto!', qId: 'blo_10' }
    ],
    shock: [
      { id: 'u_shk_1', bedIdx: 0, title: 'Shock Emorragico Classe III da politrauma', vitals: [{ l: 'PA', v: '86/52', a: true }, { l: 'FC', v: '134 bpm', a: true }, { l: 'Diuresi', v: '10 ml/h', a: true }], labs: 'Hb 7.5 g/dL · Lattati 4.5 mmol/L · Paziente confuso.', handover: '🚨 Crollo emodinamico: imposta la prima linea!', qId: 'shk_1' },
      { id: 'u_shk_2', bedIdx: 1, title: 'Dispnea acuta con EGA da sospetta TEP', vitals: [{ l: 'SpO₂', v: '87% AA', a: true }, { l: 'FR', v: '30 atti/m', a: true }, { l: 'FC', v: '120 bpm', a: true }], labs: 'EGA: pH 7.50 · PaO₂ 60 · PaCO₂ 28 · D-dimero 3800.', handover: '🚨 Interpreta subito il quadro EGA della TEP!', qId: 'shk_3' },
      { id: 'u_shk_3', bedIdx: 2, title: 'Reazione trasfusionale acuta durante EC', vitals: [{ l: 'TC', v: '39.0 °C', a: true }, { l: 'PA', v: '84/50', a: true }, { l: 'Sintomi', v: 'Brividi/Lombalgia', a: true }], labs: 'Trasfusione avviata da 10 minuti · Comparsa dispnea e agitazione.', handover: '🚨 Sospetta reazione emolitica trasfusionale!', qId: 'shk_5' },
      { id: 'u_shk_4', bedIdx: 3, title: 'Pneumotorace iperteso con shock ostruttivo', vitals: [{ l: 'PA', v: '74/42', a: true }, { l: 'SpO₂', v: '83% O₂', a: true }, { l: 'Torace', v: 'Silenzio DX', a: true }], labs: 'Turgore giugulare bilaterale + deviazione tracheale.', handover: '🚨 Emergenza toracica tempo-dipendente!', qId: 'shk_6' },
      { id: 'u_shk_5', bedIdx: 1, title: 'Shock anafilattico da antibiotico EV', vitals: [{ l: 'PA', v: '75/44', a: true }, { l: 'FC', v: '132 bpm', a: true }, { l: 'Vie aeree', v: 'Broncospasmo', a: true }], labs: 'Orticaria diffusa + edema labiale 3 min dopo infusione EV.', handover: '🚨 Anafilassi acuta: farmaco di prima scelta!', qId: 'shk_8' },
      { id: 'u_shk_6', bedIdx: 3, title: 'Sconnessione accidentale del drenaggio toracico', vitals: [{ l: 'SpO₂', v: '91% O₂', a: true }, { l: 'FR', v: '26 atti/m', a: true }, { l: 'Drenaggio', v: 'SCONNESSO!', a: true }], labs: 'Tubo toracico staccato dal raccordo della valvola ad acqua.', handover: '🚨 Impedisci l’ingresso d’aria in cavo pleurico!', qId: 'shk_9' }
    ],
    eras: [
      { id: 'u_era_1', bedIdx: 0, title: 'Dubbio urgente su tempistiche ERAS pre-intervento', vitals: [{ l: 'PA', v: '124/76' }, { l: 'FC', v: '76 bpm' }, { l: 'S.O.', v: 'Ore 10:00', a: true }], labs: 'Verifica digiuno liquidi, tricotomia e profilassi EV.', handover: '🚨 Applica la tempistica ERAS corretta!', qId: 'era_1' },
      { id: 'u_era_2', bedIdx: 2, title: 'PONV severo + dolore post-op NRS 7/10', vitals: [{ l: 'PA', v: '142/86', a: true }, { l: 'NRS', v: '7/10', a: true }, { l: 'PONV', v: 'Vomito attivo', a: true }], labs: 'Paziente in 1ª giornata con analgesia non ottimizzata.', handover: '🚨 Gestione ERAS di dolore e PONV!', qId: 'era_5' },
      { id: 'u_era_3', bedIdx: 1, title: 'Ritenzione urinaria acuta post-rimozione CV', vitals: [{ l: 'PA', v: '148/88', a: true }, { l: 'FC', v: '104 bpm', a: true }, { l: 'Minzione', v: 'Assente da 7h', a: true }], labs: 'Dolore sovrapubico teso e agitazione in 1ª giornata.', handover: '🚨 Sospetto globo vescicale post-operatorio!', qId: 'era_6' },
      { id: 'u_era_4', bedIdx: 1, title: 'Ipotensione ortostatica durante prima mobilizzazione', vitals: [{ l: 'PA', v: '86/52', a: true }, { l: 'FC', v: '112 bpm', a: true }, { l: 'Stato', v: 'Vertigini/Sudore', a: true }], labs: 'Calo pressorio brusco appena messo in piedi accanto al letto.', handover: '🚨 Previeni la sincope e la caduta!', qId: 'era_7' },
      { id: 'u_era_5', bedIdx: 3, title: 'Distensione addominale e vomito biliare (ileo)', vitals: [{ l: 'PA', v: '112/68' }, { l: 'FC', v: '106 bpm', a: true }, { l: 'Addome', v: 'Disteso/No gas', a: true }], labs: 'K⁺ 3.2 mEq/L · Assenza di borborigmi in 2ª giornata.', handover: '🚨 Quadro di ileo paralitico post-op!', qId: 'era_8' },
      { id: 'u_era_6', bedIdx: 3, title: 'Febbre 37.9°C con ipoventilazione basale in G1', vitals: [{ l: 'TC', v: '37.9 °C', a: true }, { l: 'SpO₂', v: '93% AA', a: true }, { l: 'Respiro', v: 'Superficiale', a: true }], labs: 'Ferita pulita e asciutta; scarsa espansione toracica.', handover: '🚨 Prevenzione e gestione dell’atelettasia precoce!', qId: 'era_10' }
    ],
    orto: [
      { id: 'u_ort_1', bedIdx: 0, title: 'Dolore sproporzionato + parestesie in arto ingessato', vitals: [{ l: 'NRS', v: '9/10!', a: true }, { l: 'FC', v: '112 bpm', a: true }, { l: 'Dita', v: 'Pallide/Parestesie', a: true }], labs: 'Dolore resistente agli oppioidi · Sospetta sindrome compartimentale.', handover: '🚨 Riconosci le 5 P e agisci subito!', qId: 'ort_3' },
      { id: 'u_ort_2', bedIdx: 2, title: 'Dispnea acuta + confusione + petecchie post-frattura femore', vitals: [{ l: 'SpO₂', v: '86% AA', a: true }, { l: 'FC', v: '124 bpm', a: true }, { l: 'Cute', v: 'Petecchie torace', a: true }], labs: 'Frattura femore da 36h · Comparsa improvvisa di stato confusionale.', handover: '🚨 Sospetta Sindrome da Embolia Adiposa!', qId: 'ort_5' },
      { id: 'u_ort_3', bedIdx: 3, title: 'Polpaccio gonfio, caldo e dolente in 3ª giornata', vitals: [{ l: 'PA', v: '132/80' }, { l: 'FC', v: '98 bpm', a: true }, { l: 'Polpaccio', v: '+3,5 cm caldo', a: true }], labs: 'Asimmetria netta dell’arto inferiore post-protesi d’anca.', handover: '🚨 Sospetta TVP: evita manovre pericolose!', qId: 'ort_6' },
      { id: 'u_ort_4', bedIdx: 3, title: 'Rischio lussazione protesi d’anca durante mobilizzazione', vitals: [{ l: 'PA', v: '126/78' }, { l: 'NRS', v: '4/10' }, { l: 'Postura', v: 'Gambe incrociate!', a: true }], labs: 'Paziente in 2ª giornata post-protesi d’anca sta flettendo troppo l’anca.', handover: '🚨 Correggi subito la postura anti-lussazione!', qId: 'ort_7' },
      { id: 'u_ort_5', bedIdx: 2, title: 'Delirium acuto serale nell’anziano con femore', vitals: [{ l: 'SpO₂', v: '91% AA', a: true }, { l: 'FC', v: '106 bpm', a: true }, { l: 'Stato', v: 'Agitato/Confuso', a: true }], labs: 'Disorientamento improvviso, globo vescicale sospetto e NRS 6/10.', handover: '🚨 Gestione sicura del delirium acuto!', qId: 'ort_8' },
      { id: 'u_ort_6', bedIdx: 0, title: 'Peggioramento ischemico sotto gesso chiuso', vitals: [{ l: 'NRS', v: '10/10!', a: true }, { l: 'Capillare', v: '> 4 sec', a: true }, { l: 'Arto', v: 'Teso/Freddo', a: true }], labs: 'Pressione intracompartimentale critica in sospetta evoluzione.', handover: '🚨 Evita errori di posizionamento e chiama subito!', qId: 'ort_10' }
    ],
    seno: [
      { id: 'u_sen_1', bedIdx: 0, title: 'Deiscenza di ferita con eviscerazione dopo tosse', vitals: [{ l: 'PA', v: '98/62', a: true }, { l: 'FC', v: '118 bpm', a: true }, { l: 'Ferita', v: 'EVISCERAZIONE!', a: true }], labs: 'Cedimento improvviso della laparotomia mediana.', handover: '🚨 Emergenza chirurgica immediata!', qId: 'sen_2' },
      { id: 'u_sen_2', bedIdx: 2, title: 'Infezione acuta del sito chirurgico (SSI) con febbre', vitals: [{ l: 'TC', v: '38.4 °C', a: true }, { l: 'FC', v: '102 bpm', a: true }, { l: 'Ferita', v: 'Eritema + Pus', a: true }], labs: 'WBC 15.200/µL · PCR 92 mg/L · Essudato purulento.', handover: '🚨 Riconosci e documenta subito la SSI!', qId: 'sen_3' },
      { id: 'u_sen_3', bedIdx: 1, title: 'Ematoma mammario in rapida espansione', vitals: [{ l: 'PA', v: '102/64', a: true }, { l: 'FC', v: '112 bpm', a: true }, { l: 'Redon', v: 'Sangue vivo ↑', a: true }], labs: 'Gonfiore teso rapido ed ecchimosi estesa in 1ª giornata.', handover: '🚨 Sospetto ematoma attivo post-mastectomia!', qId: 'sen_4' },
      { id: 'u_sen_4', bedIdx: 3, title: 'Perdita improvvisa del vuoto nel drenaggio Redon', vitals: [{ l: 'PA', v: '120/74' }, { l: 'FC', v: '78 bpm' }, { l: 'Redon', v: 'VUOTO PERSO!', a: true }], labs: 'Soffietto completamente espanso e tubo fermo.', handover: '🚨 Ripristina correttamente la gestione del drenaggio!', qId: 'sen_5' },
      { id: 'u_sen_5', bedIdx: 1, title: 'Rischio prelievo/PA sul braccio con svuotamento ascellare', vitals: [{ l: 'PA', v: 'Da rilevare' }, { l: 'Arto DX', v: 'VIETATO!', a: true }, { l: 'Linfonodi', v: 'Svuotati DX', a: true }], labs: 'Necessario emocromo urgente e controllo PA.', handover: '🚨 Proteggi l’arto dal linfedema!', qId: 'sen_1' },
      { id: 'u_sen_6', bedIdx: 2, title: 'Raccolta sierosa fluttuante ascellare (Sieroma vs SSI)', vitals: [{ l: 'TC', v: '36.6 °C' }, { l: 'PA', v: '124/76' }, { l: 'Ascella', v: 'Fluttuante', a: true }], labs: 'Cute non arrossata, assenza di febbre, raccolta fluida sottocutanea.', handover: '🚨 Distingui correttamente sieroma da SSI!', qId: 'sen_8' }
    ]
  };

  var STUDY_SHEETS = [
    { id: 'numeri', title: '00. Numeri d’Oro & Regole d’Esame', html: '<div class="study-card"><h3>Valori Numerici Chiave</h3><div class="table-wrap"><table class="clin-table"><tr><th>Parametro</th><th>Valore Esatto</th></tr><tr><td>Liquidi chiari pre-op (ERAS)</td><td>Fino a <strong>2 ore</strong> prima</td></tr><tr><td>Profilassi antibiotica EV</td><td><strong>30–60 minuti</strong> prima</td></tr><tr><td>Ritaglio placca stomia</td><td>Stoma-metro <strong>+1–2 mm</strong></td></tr><tr><td>Estubazione sicura (TOF)</td><td><strong>≥ 95%</strong></td></tr><tr><td>Allarme drenaggio ematico</td><td><strong>&gt; 100 ml/h</strong></td></tr><tr><td>Frattura di femore</td><td>Operare entro <strong>48 ore</strong></td></tr><tr><td>Recovery Room (3+3+3)</td><td>PV stabili ≥ <strong>30 minuti</strong> · Aldrete ≥ 9/10</td></tr><tr><td>Diuresi target adulto</td><td><strong>≥ 0,5 ml/kg/h</strong></td></tr></table></div></div>' },
    { id: 'colon', title: '01. Colon-Retto & Stomie', html: '<div class="study-card"><h3>Stoma Care &amp; Complicanze</h3><ul><li>Tecnica <strong>pulita</strong> con acqua tiepida e sapone neutro, foro <strong>+1–2 mm</strong>, svuotare sacca a <strong>1/3–1/2</strong>.</li><li>Stoma violaceo/freddo = ischemia/necrosi → chirurgo subito!</li><li>Alta portata (&gt;1500 ml/die) → monitora bilancio idrico ed elettroliti (Na⁺/K⁺).</li><li>Febbre + tachicardia + drenaggio fecaloide → sospetta <strong>deiscenza anastomotica</strong>.</li><li>Stoma retratto/piano → <strong>placca convessa</strong>; irrigazione solo in colostomia sinistra.</li></ul></div>' },
    { id: 'blocco', title: '02. Blocco Operatorio & Anestesia', html: '<div class="study-card"><h3>Sicurezza in Sala</h3><ul><li>Liquor da ago di Tuohy → puntura durale, <strong>rimuovere tutto</strong>.</li><li>Decurarizzare per primo → estubare con <strong>TOF ≥ 95%</strong>.</li><li>Garza mancante (Racc. 2/2008) → avvisa chirurgo, riconta, RX in sala.</li><li>EtCO₂ ↑ + rigidità + febbre → <strong>Ipertermia Maligna</strong> → <strong>Dantrolene</strong>.</li><li>Oppioidi (bradipnea + miosi) → <strong>Naloxone</strong>; Laringospasmo → O₂ 100% CPAP + anestesista.</li><li>Piastra elettrobisturi su cute asciutta/muscolo lontano da metallo; braccio &lt; 90° (plesso brachiale).</li></ul></div>' },
    { id: 'shock', title: '03. Shock Room & Emergenze', html: '<div class="study-card"><h3>Urgenze &amp; Shock</h3><ul><li>Shock Classe III (FC&gt;120, PA giù, confuso, diuresi 10 ml/h) → <strong>cristalloidi</strong> prima linea.</li><li>Trasfusione urgente → <strong>16G corta</strong> batte CVC. Reazione trasfusionale → <strong>STOP immediato</strong> + fisiologica su nuovo set.</li><li>TEP → ipossiemia + ipocapnia + <strong>alcalosi respiratoria</strong>.</li><li>PNX iperteso → silenzio respiratorio + turgore giugulare + shock.</li><li>Shock anafilattico → <strong>Adrenalina</strong> subito. Triade letale: <strong>ipotermia, acidosi, coagulopatia</strong>.</li></ul></div>' },
    { id: 'eras', title: '04. Percorso ERAS & Pre-Op', html: '<div class="study-card"><h3>ERAS &amp; Post-Op</h3><ul><li>Intervento 10:00 → liquidi chiari/carboidrati <strong>08:00</strong>, <strong>clipper</strong>, antibiotico <strong>09:30</strong>.</li><li>Analgesia multimodale opioid-sparing per ridurre PONV e ileo paralitico.</li><li>Ritenzione urinaria post-op → <strong>bladder scanner</strong>; ipotensione ortostatica → riposiziona supino + PV.</li><li>Spirometro incentivante → <strong>inspirazione</strong> lenta e profonda (mai soffiare).</li></ul></div>' },
    { id: 'orto', title: '05. Ortopedia & TVP/TEP', html: '<div class="study-card"><h3>Femore, TVP &amp; Complicanze</h3><ul><li>Femore → operare entro <strong>48 ore</strong>. Profilassi: <strong>calze a compressione graduata</strong> + EBPM s.c. (addome 90°, no bolla, no massaggio).</li><li>5 P sindrome compartimentale (Pain precoce; NON elevare troppo l’arto!).</li><li>Embolia adiposa → ipossiemia + confusione + <strong>petecchie</strong>.</li><li>Sospetta TVP → <strong>MAI massaggiare</strong> il polpaccio. Protesi anca → NO flessione &gt;90°, NO gambe incrociate.</li></ul></div>' },
    { id: 'seno', title: '06. Senologia, Ferite & 30 e Lode ★', html: '<div class="study-card" style="border-color:#fbbf24;"><h3 style="color:#fbbf24;">Senologia, Ferite &amp; Lode ★</h3><ul><li>Mastectomia destra + svuotamento → PA e prelievi SOLO a <strong>sinistra</strong>; prevenzione linfedema.</li><li>Eviscerazione → <strong>semi-Fowler</strong> + teli sterili bagnati di fisiologica <strong>tiepida</strong> + medico subito.</li><li>Ferita chiusa pulita: non scoprire nelle prime 24–48h; detersione dal centro verso l’esterno.</li><li>Lode ★: Compenso EGA, Scala DET/convesse, Refeeding (P, K, Mg), Sugammadex.</li></ul></div>' }
  ];

  var MEDAL_LIST = [
    { id: 'colon', name: 'Colon-Retto & Stomie', icon: '🩺' },
    { id: 'blocco', name: 'Blocco Operatorio', icon: '😷' },
    { id: 'shock', name: 'Shock Room & Emergenze', icon: '⚡' },
    { id: 'eras', name: 'Percorso ERAS', icon: '💚' },
    { id: 'orto', name: 'Ortopedia & TVP/TEP', icon: '🦴' },
    { id: 'seno', name: 'Senologia & Ferite', icon: '🎗️' }
  ];

  var ROOMS = {
    esterno: {
      name: 'PIAZZALE OSPEDALE CLINICA 4', isExterior: true,
      doors: [
        { x: 9, y: 5, to: 'hall', tx: 10, ty: 11, label: 'INGRESSO', color: '#0284c7' },
        { x: 10, y: 5, to: 'hall', tx: 10, ty: 11, label: 'INGRESSO', color: '#0284c7' }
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
    hall: {
      name: 'HALL CENTRALE',
      floor: '#f8fafc', floorAlt: '#e2e8f0', wall: '#334155', wallTop: '#475569',
      pc: { x: 4, y: 3, sheetId: 'numeri', label: 'PC Numeri d’Oro' },
      coffee: { x: 15, y: 3, label: 'Macchinetta del Caffè' },
      doors: [
        { x: 10, y: 1, to: 'boss', tx: 10, ty: 11, label: 'BOSS CLINICO', color: '#dc2626' },
        { x: 1, y: 3, to: 'colon', tx: 17, ty: 7, label: 'COLON', color: '#0d9488' },
        { x: 18, y: 3, to: 'blocco', tx: 2, ty: 7, label: 'BLOCCO', color: '#16a34a' },
        { x: 1, y: 7, to: 'shock', tx: 17, ty: 7, label: 'SHOCK', color: '#d97706' },
        { x: 18, y: 7, to: 'eras', tx: 2, ty: 7, label: 'ERAS', color: '#0284c7' },
        { x: 1, y: 11, to: 'orto', tx: 17, ty: 7, label: 'ORTO', color: '#7c3aed' },
        { x: 18, y: 11, to: 'seno', tx: 2, ty: 7, label: 'SENOLOGIA', color: '#ec4899' },
        { x: 10, y: 12, to: 'esterno', tx: 10, ty: 7, label: 'USCITA', color: '#16a34a' },
        { x: 14, y: 12, to: 'approfondimenti', tx: 10, ty: 2, label: 'APPROF. ★', color: '#eab308' }
      ],
      props: [
        { x: 9, y: 6, w: 3, h: 1, kind: 'reception', label: 'RECEPTION · INFO' },
        { x: 3, y: 2, kind: 'plant' }, { x: 16, y: 2, kind: 'plant' },
        { x: 5, y: 11, kind: 'chair' }, { x: 6, y: 11, kind: 'chair' },
        { x: 7, y: 2, kind: 'gel' }, { x: 12, y: 2, kind: 'gel' }
      ],
      npcs: [{ id: 'nicole_rec', name: 'Nicole', role: 'Assistente Reception', x: 10, y: 5, style: 'receptionist', isGuide: true, qs: [] }]
    },
    colon: {
      name: 'REPARTO COLON-RETTO & STOMIE',
      floor: '#ecfdf5', floorAlt: '#d1fae5', wall: '#0f766e', wallTop: '#14b8a6',
      medal: 'colon', medalName: 'Medaglia Colon-Retto',
      pc: { x: 7, y: 2, sheetId: 'colon', label: 'Postazione Inf. · PC Stomie' },
      labStation: { x: 10, y: 2, type: 'stoma', icon: '✂️', color: '#14b8a6', shortLabel: 'STOMA LAB', label: 'Stoma Lab · Stoma-Metro', subtitle: 'Minigioco Ritaglio Placca & Stoma Care' },
      egaMachine: { x: 13, y: 2, label: 'Analizzatore EGA / Elettroliti' },
      doors: [{ x: 18, y: 7, to: 'hall', tx: 2, ty: 3, label: 'HALL', color: '#334155' }],
      props: [
        { x: 5, y: 2, kind: 'cabinet' }, { x: 15, y: 2, kind: 'gel' }, { x: 16, y: 2, kind: 'bin' },
        { x: 3, y: 4, kind: 'bed' }, { x: 3, y: 9, kind: 'bed' }, { x: 15, y: 4, kind: 'bed' }, { x: 15, y: 10, kind: 'bed' },
        { x: 2, y: 4, kind: 'ecg' }, { x: 16, y: 4, kind: 'screen' },
        { x: 9, y: 11, kind: 'trolley' }, { x: 11, y: 11, kind: 'chair' }, { x: 12, y: 11, kind: 'chair' }
      ],
      npcs: [{ id: 'doc_stella', name: 'Dott.ssa Stella', role: 'Stomaterapista · Medaglia', x: 10, y: 5, style: 'stoma', qs: WARD_QUESTIONS.colon }]
    },
    blocco: {
      name: 'BLOCCO OPERATORIO & ANESTESIA',
      floor: '#f0fdf4', floorAlt: '#dcfce7', wall: '#166534', wallTop: '#22c55e',
      medal: 'blocco', medalName: 'Medaglia Blocco Operatorio',
      pc: { x: 7, y: 2, sheetId: 'blocco', label: 'Postazione Inf. · PC Blocco' },
      labStation: { x: 10, y: 2, type: 'sala', icon: '⏱️', color: '#22c55e', shortLabel: 'SALA LAB', label: 'Sala Lab · Monitor TOF & Checklist', subtitle: 'Minigioco Estubazione & Sicurezza S.O.' },
      egaMachine: { x: 13, y: 2, label: 'Analizzatore EGA / Coagulazione' },
      doors: [{ x: 1, y: 7, to: 'hall', tx: 17, ty: 3, label: 'HALL', color: '#334155' }],
      props: [
        { x: 5, y: 2, kind: 'cabinet' }, { x: 15, y: 2, kind: 'gel' }, { x: 16, y: 2, kind: 'bin' },
        { x: 4, y: 4, kind: 'optable' }, { x: 4, y: 10, kind: 'bed' }, { x: 16, y: 4, kind: 'bed' }, { x: 16, y: 10, kind: 'bed' },
        { x: 5, y: 4, kind: 'ecg' }, { x: 15, y: 4, kind: 'screen' },
        { x: 9, y: 11, kind: 'trolley' }, { x: 11, y: 11, kind: 'chair' }
      ],
      npcs: [{ id: 'doc_aurora', name: 'Dott.ssa Aurora', role: 'Anestesista · Medaglia', x: 10, y: 5, style: 'anesth', qs: WARD_QUESTIONS.blocco }]
    },
    shock: {
      name: 'SHOCK ROOM & EMERGENZE',
      floor: '#f8fafc', floorAlt: '#e2e8f0', wall: '#475569', wallTop: '#64748b',
      medal: 'shock', medalName: 'Medaglia Shock Room',
      pc: { x: 7, y: 2, sheetId: 'shock', label: 'Postazione Inf. · PC Shock' },
      labStation: { x: 10, y: 2, type: 'shock', icon: '⚡', color: '#f59e0b', shortLabel: 'SHOCK LAB', label: 'Shock Lab · ATLS & Agocannule', subtitle: 'Minigioco Classi Shock & Portata EV' },
      egaMachine: { x: 13, y: 2, label: 'Analizzatore EGA / Lattati' },
      doors: [{ x: 18, y: 7, to: 'hall', tx: 2, ty: 7, label: 'HALL', color: '#334155' }],
      props: [
        { x: 5, y: 2, kind: 'cabinet' }, { x: 15, y: 2, kind: 'gel' }, { x: 16, y: 2, kind: 'crash' },
        { x: 3, y: 4, kind: 'bed' }, { x: 3, y: 9, kind: 'bed' }, { x: 15, y: 4, kind: 'bed' }, { x: 15, y: 10, kind: 'bed' },
        { x: 2, y: 4, kind: 'ecg' }, { x: 2, y: 9, kind: 'ecg' },
        { x: 9, y: 11, kind: 'trolley' }, { x: 11, y: 11, kind: 'screen' }, { x: 12, y: 11, kind: 'chair' }
      ],
      npcs: [{ id: 'doc_orione', name: 'Dr. Orione', role: 'Medico d’Urgenza · Medaglia', x: 10, y: 5, style: 'surgeon', qs: WARD_QUESTIONS.shock }]
    },
    eras: {
      name: 'PERCORSO ERAS & PRE-OPERATORIA',
      floor: '#f0f9ff', floorAlt: '#e0f2fe', wall: '#0369a1', wallTop: '#38bdf8',
      medal: 'eras', medalName: 'Medaglia ERAS',
      pc: { x: 7, y: 2, sheetId: 'eras', label: 'Postazione Inf. · PC ERAS' },
      labStation: { x: 10, y: 2, type: 'eras', icon: '🕒', color: '#38bdf8', shortLabel: 'ERAS LAB', label: 'ERAS Lab · Timeline Pre-Op & NRS', subtitle: 'Minigioco Tempistiche & Post-Op ERAS' },
      egaMachine: { x: 13, y: 2, label: 'Analizzatore Esami / Elettroliti' },
      doors: [{ x: 1, y: 7, to: 'hall', tx: 17, ty: 7, label: 'HALL', color: '#334155' }],
      props: [
        { x: 5, y: 2, kind: 'cabinet' }, { x: 15, y: 2, kind: 'gel' }, { x: 16, y: 2, kind: 'bin' },
        { x: 4, y: 4, kind: 'bed' }, { x: 4, y: 10, kind: 'bed' }, { x: 16, y: 4, kind: 'bed' }, { x: 16, y: 10, kind: 'bed' },
        { x: 5, y: 4, kind: 'screen' }, { x: 15, y: 10, kind: 'ecg' },
        { x: 9, y: 11, kind: 'trolley' }, { x: 11, y: 11, kind: 'chair' }, { x: 12, y: 11, kind: 'chair' }
      ],
      npcs: [{ id: 'doc_nicole_c4', name: 'Dott.ssa Nicole', role: 'Case Manager ERAS · Medaglia', x: 10, y: 5, style: 'stoma', qs: WARD_QUESTIONS.eras }]
    },
    orto: {
      name: 'ORTOPEDIA & PROFILASSI TVP/TEP',
      floor: '#fffbeb', floorAlt: '#fef3c7', wall: '#92400e', wallTop: '#d97706',
      medal: 'orto', medalName: 'Medaglia Ortopedia',
      pc: { x: 7, y: 2, sheetId: 'orto', label: 'Postazione Inf. · PC Ortopedia' },
      labStation: { x: 10, y: 2, type: 'orto', icon: '🦴', color: '#d97706', shortLabel: 'ORTO LAB', label: 'Orto Lab · Check 5 P & TVP', subtitle: 'Minigioco Gesso, Protesi & Profilassi' },
      egaMachine: { x: 13, y: 2, label: 'Analizzatore Emocromo / D-Dimero' },
      doors: [{ x: 18, y: 7, to: 'hall', tx: 2, ty: 11, label: 'HALL', color: '#334155' }],
      props: [
        { x: 5, y: 2, kind: 'cabinet' }, { x: 15, y: 2, kind: 'gel' }, { x: 16, y: 2, kind: 'bin' },
        { x: 3, y: 4, kind: 'bed' }, { x: 3, y: 9, kind: 'bed' }, { x: 15, y: 4, kind: 'bed' }, { x: 15, y: 10, kind: 'bed' },
        { x: 2, y: 4, kind: 'screen' }, { x: 16, y: 4, kind: 'ecg' },
        { x: 9, y: 11, kind: 'trolley' }, { x: 11, y: 11, kind: 'chair' }, { x: 12, y: 11, kind: 'chair' }
      ],
      npcs: [{ id: 'doc_sirio', name: 'Dr. Sirio', role: 'Ortopedico · Medaglia', x: 10, y: 5, style: 'surgeon', qs: WARD_QUESTIONS.orto }]
    },
    seno: {
      name: 'CHIRURGIA SENOLOGICA & FERITE',
      floor: '#fdf2f8', floorAlt: '#fce7f3', wall: '#9d174d', wallTop: '#ec4899',
      medal: 'seno', medalName: 'Medaglia Senologia & Ferite',
      pc: { x: 7, y: 2, sheetId: 'seno', label: 'Postazione Inf. · PC Senologia' },
      labStation: { x: 10, y: 2, type: 'seno', icon: '🩹', color: '#ec4899', shortLabel: 'FERITE LAB', label: 'Ferite Lab · Redon & Linfedema', subtitle: 'Minigioco Ferite, Drenaggi & Arto Protetto' },
      egaMachine: { x: 13, y: 2, label: 'Analizzatore Emocromo / PCR' },
      doors: [{ x: 1, y: 7, to: 'hall', tx: 17, ty: 11, label: 'HALL', color: '#334155' }],
      props: [
        { x: 5, y: 2, kind: 'cabinet' }, { x: 15, y: 2, kind: 'gel' }, { x: 16, y: 2, kind: 'bin' },
        { x: 4, y: 4, kind: 'bed' }, { x: 4, y: 10, kind: 'bed' }, { x: 16, y: 4, kind: 'bed' }, { x: 16, y: 10, kind: 'bed' },
        { x: 5, y: 4, kind: 'screen' }, { x: 15, y: 10, kind: 'ecg' },
        { x: 9, y: 11, kind: 'trolley' }, { x: 11, y: 11, kind: 'chair' }, { x: 12, y: 11, kind: 'chair' }
      ],
      npcs: [{ id: 'doc_luna', name: 'Dott.ssa Luna', role: 'Senologa · Medaglia', x: 10, y: 5, style: 'stoma', qs: WARD_QUESTIONS.seno }]
    },
    approfondimenti: {
      name: 'SALA APPROFONDIMENTI ★ (30 E LODE)',
      floor: '#1e3a8a', floorAlt: '#1e40af', wall: '#172554', wallTop: '#3b82f6',
      pc: { x: 10, y: 3, sheetId: 'seno', label: 'PC Approfondimenti ★' },
      doors: [{ x: 10, y: 1, to: 'hall', tx: 14, ty: 11, label: 'HALL', color: '#334155' }],
      props: [{ x: 3, y: 2, kind: 'plant' }, { x: 16, y: 2, kind: 'plant' }, { x: 5, y: 10, kind: 'chair' }, { x: 14, y: 10, kind: 'chair' }],
      npcs: [{ id: 'doc_galassia', name: 'Tutor Galassia', role: 'Esame Lode ★ (4 Casi)', x: 10, y: 7, style: 'anesth', isLode: true, qs: ['lod_1', 'lod_2', 'lod_3', 'lod_4'] }]
    },
    boss: {
      name: 'STUDIO DEL BOSS CLINICO',
      floor: '#78350f', floorAlt: '#92400e', wall: '#451a03', wallTop: '#b45309',
      doors: [{ x: 10, y: 12, to: 'hall', tx: 10, ty: 2, label: 'HALL', color: '#334155' }],
      props: [{ x: 3, y: 2, kind: 'plant' }, { x: 16, y: 2, kind: 'plant' }],
      npcs: [{ id: 'boss', name: 'BOSS CLINICO', role: 'Esame Finale (8 Round)', x: 10, y: 5, style: 'boss', isBoss: true, qs: ['c4_boss_1', 'c4_boss_2', 'c4_boss_3', 'c4_boss_4', 'c4_boss_5', 'c4_boss_6', 'c4_boss_7', 'c4_boss_8'] }]
    }
  };

  var AMBIENT_STAFF = {
    esterno: [{ id: 'amb_ext_1', name: 'Passante', role: 'Visitatore', style: 'visitor', speed: 0.36, wps: [[5, 11], [15, 11]], wpIdx: 0, x: 5 * TILE, y: 11 * TILE, dir: 'right', msg: 'Buono studio! Entra dalle porte scorrevoli per iniziare il tuo turno.' }],
    hall: [
      { id: 'amb_oss_1', name: 'OSS Stefano', role: 'Operatore Socio-Sanitario', style: 'oss', speed: 0.38, wps: [[4, 8], [7, 8], [7, 10], [4, 10]], wpIdx: 0, x: 4 * TILE, y: 8 * TILE, dir: 'right', msg: 'Ricorda: stoma care sempre in tecnica pulita con acqua tiepida e sapone neutro!' },
      { id: 'amb_res_1', name: 'Dr. Andrea', role: 'Specializzando Chirurgia', style: 'resident', speed: 0.40, wps: [[8, 3], [12, 3], [12, 4], [8, 4]], wpIdx: 0, x: 8 * TILE, y: 3 * TILE, dir: 'down', msg: 'Ogni reparto ora ha il proprio Minigioco Lab, le missioni Esami/EGA e 10 domande uniche!' }
    ],
    colon: [{ id: 'amb_col_1', name: 'OSS Zefiro', role: 'Supporto Reparto', style: 'oss', speed: 0.36, wps: [[6, 9], [12, 9]], wpIdx: 0, x: 6 * TILE, y: 9 * TILE, dir: 'right', msg: 'Prova lo STOMA LAB in alto: puoi calibrare il foro della placca con lo stoma-metro!' }],
    blocco: [{ id: 'amb_blo_1', name: 'Inf. Elia', role: 'Strumentista', style: 'nurse', speed: 0.36, wps: [[6, 9], [12, 9]], wpIdx: 0, x: 6 * TILE, y: 9 * TILE, dir: 'right', msg: 'Controlliamo sempre il conteggio garze: Raccomandazione Ministeriale n. 2/2008!' }],
    shock: [{ id: 'amb_shk_1', name: 'Inf. Milo', role: 'Infermiere Shock Room', style: 'nurse', speed: 0.38, wps: [[6, 9], [12, 9]], wpIdx: 0, x: 6 * TILE, y: 9 * TILE, dir: 'right', msg: 'Nel SHOCK LAB puoi confrontare le portate delle agocannule e le classi ATLS!' }],
    eras: [{ id: 'amb_era_1', name: 'Inf. Gaia', role: 'Infermiera ERAS', style: 'nurse', speed: 0.36, wps: [[6, 9], [12, 9]], wpIdx: 0, x: 6 * TILE, y: 9 * TILE, dir: 'right', msg: 'Nel percorso ERAS niente lametta: sempre tricotomia con clipper!' }],
    orto: [{ id: 'amb_ort_1', name: 'Inf. Teo', role: 'Infermiere Recovery', style: 'nurse', speed: 0.36, wps: [[6, 9], [12, 9]], wpIdx: 0, x: 6 * TILE, y: 9 * TILE, dir: 'right', msg: 'In Recovery Room applichiamo sempre la regola 3+3+3 (PV stabili ≥ 30 min).' }],
    seno: [{ id: 'amb_sen_1', name: 'OSS Iris', role: 'Supporto Senologia', style: 'oss', speed: 0.36, wps: [[6, 9], [12, 9]], wpIdx: 0, x: 6 * TILE, y: 9 * TILE, dir: 'right', msg: 'Abbiamo appeso il cartello di precauzione sul lato operato della paziente.' }]
  };

  var ROAMING_PATIENTS = {
    hall: [
      { id: 'pat_hall_1', name: 'Sig. Leo Stellari', role: 'Paziente in pre-ricovero', style: 'patient', speed: 0.35, runSpeed: 1.8, wps: [[5, 5], [7, 5], [7, 7]], wpIdx: 0, x: 5 * TILE, y: 5 * TILE, dir: 'down', state: 'roam', bubble: '', bubbleTimer: 0, asked: false, doctorTarget: { x: 10 * TILE, y: 3 * TILE }, qId: 'era_1', altQIds: ['era_9', 'col_10', 'sen_6'], intro: 'Scusi infermiere! Domani mi operano al colon alle 10:00 in percorso ERAS. Fino a che ora posso bere liquidi chiari?' },
      { id: 'fam_hall_1', name: 'Familiare Solis', role: 'Familiare preoccupato', style: 'visitor', speed: 0.34, runSpeed: 1.8, wps: [[13, 8], [16, 8], [16, 10]], wpIdx: 0, x: 13 * TILE, y: 8 * TILE, dir: 'left', state: 'roam', bubble: '', bubbleTimer: 0, asked: false, doctorTarget: { x: 10 * TILE, y: 3 * TILE }, qId: 'era_2', altQIds: ['ort_7', 'sen_9', 'blo_9'], intro: 'Scusi! Perché volete già far alzare dal letto mia madre così presto dopo l’intervento?' }
    ],
    colon: [
      { id: 'pat_col_1', name: 'Sig.ra Maya Vento', role: 'Paziente Stomizzata', style: 'patient2', speed: 0.34, runSpeed: 1.75, wps: [[6, 7], [12, 7]], wpIdx: 0, x: 6 * TILE, y: 7 * TILE, dir: 'right', state: 'roam', bubble: '', bubbleTimer: 0, asked: false, doctorTarget: { x: 10 * TILE, y: 5 * TILE }, qId: 'col_1', altQIds: ['col_10', 'col_9'], intro: 'Mi brucia la pelle attorno all’ileostomia! Come devo lavarla e quanto largo taglio il foro?' },
      { id: 'fam_col_1', name: 'Familiare Vento', role: 'Familiare (Domicilio)', style: 'visitor', speed: 0.33, runSpeed: 1.75, wps: [[7, 8], [12, 8]], wpIdx: 0, x: 12 * TILE, y: 8 * TILE, dir: 'left', state: 'roam', bubble: '', bubbleTimer: 0, asked: false, doctorTarget: { x: 10 * TILE, y: 5 * TILE }, qId: 'col_4', altQIds: ['col_2', 'col_5'], intro: 'Quando torneremo a casa, a che livello dobbiamo svuotare la sacca della stomia per non farla staccare?' }
    ],
    blocco: [
      { id: 'pat_blo_1', name: 'Sig. Alex Brezza', role: 'In attesa di intervento', style: 'patient', speed: 0.34, runSpeed: 1.75, wps: [[7, 7], [12, 7]], wpIdx: 0, x: 7 * TILE, y: 7 * TILE, dir: 'right', state: 'roam', bubble: '', bubbleTimer: 0, asked: false, doctorTarget: { x: 10 * TILE, y: 5 * TILE }, qId: 'blo_4', altQIds: ['blo_8', 'blo_9'], intro: 'Qual è quella pausa di sicurezza che fate tutti insieme ad alta voce prima del bisturi?' },
      { id: 'fam_blo_1', name: 'Familiare Brezza', role: 'Familiare in attesa', style: 'visitor', speed: 0.33, runSpeed: 1.75, wps: [[7, 8], [12, 8]], wpIdx: 0, x: 12 * TILE, y: 8 * TILE, dir: 'left', state: 'roam', bubble: '', bubbleTimer: 0, asked: false, doctorTarget: { x: 10 * TILE, y: 5 * TILE }, qId: 'blo_2', altQIds: ['blo_3', 'blo_6'], intro: 'Come fate a essere sicuri che il paziente respiri bene da solo prima di togliere il tubo al risveglio?' }
    ],
    shock: [
      { id: 'fam_shk_1', name: 'Familiare Cristalli', role: 'Familiare in Shock Room', style: 'visitor', speed: 0.34, runSpeed: 1.75, wps: [[6, 7], [12, 7]], wpIdx: 0, x: 6 * TILE, y: 7 * TILE, dir: 'right', state: 'roam', bubble: '', bubbleTimer: 0, asked: false, doctorTarget: { x: 10 * TILE, y: 5 * TILE }, qId: 'shk_2', altQIds: ['shk_7', 'shk_10'], intro: 'Serve una trasfusione urgentissima! Non è meglio usare un catetere centrale invece di quella cannula sul braccio?' },
      { id: 'pat_shk_1', name: 'Sig.ra Zoe Onda', role: 'Paziente con Drenaggio', style: 'patient2', speed: 0.33, runSpeed: 1.75, wps: [[7, 8], [12, 8]], wpIdx: 0, x: 12 * TILE, y: 8 * TILE, dir: 'left', state: 'roam', bubble: '', bubbleTimer: 0, asked: false, doctorTarget: { x: 10 * TILE, y: 5 * TILE }, qId: 'shk_4', altQIds: ['shk_9', 'shk_5'], intro: 'Il sacchetto del mio drenaggio si sta riempiendo di sangue rosso vivo molto in fretta (> 100 ml/h), cosa si fa?' }
    ],
    eras: [
      { id: 'fam_era_1', name: 'Familiare Fioralba', role: 'Familiare (Febbre post-op)', style: 'visitor', speed: 0.34, runSpeed: 1.75, wps: [[7, 7], [12, 7]], wpIdx: 0, x: 7 * TILE, y: 7 * TILE, dir: 'right', state: 'roam', bubble: '', bubbleTimer: 0, asked: false, doctorTarget: { x: 10 * TILE, y: 5 * TILE }, qId: 'era_4', altQIds: ['era_9', 'era_10'], intro: 'Il paziente è stato operato ieri e ha 37.8°C di febbre! È subito una sepsi grave o può essere altro?' },
      { id: 'pat_era_1', name: 'Sig. Sam Fioralba', role: 'Paziente Post-op', style: 'patient', speed: 0.33, runSpeed: 1.75, wps: [[7, 8], [12, 8]], wpIdx: 0, x: 12 * TILE, y: 8 * TILE, dir: 'left', state: 'roam', bubble: '', bubbleTimer: 0, asked: false, doctorTarget: { x: 10 * TILE, y: 5 * TILE }, qId: 'era_3', altQIds: ['era_5', 'era_6'], intro: 'Con quale scala numerica mi chiedete di valutare il mio dolore dopo l’intervento?' }
    ],
    orto: [
      { id: 'pat_ort_1', name: 'Sig. Noah Quercia', role: 'Paziente Ortopedia', style: 'patient', speed: 0.34, runSpeed: 1.75, wps: [[6, 7], [12, 7]], wpIdx: 0, x: 6 * TILE, y: 7 * TILE, dir: 'right', state: 'roam', bubble: '', bubbleTimer: 0, asked: false, doctorTarget: { x: 10 * TILE, y: 5 * TILE }, qId: 'ort_1', altQIds: ['ort_7', 'ort_9'], intro: 'Mi sono rotto il femore ieri: entro quante ore è raccomandato operarmi?' },
      { id: 'fam_ort_1', name: 'Familiare Quercia', role: 'Familiare (Calze TVP)', style: 'visitor', speed: 0.33, runSpeed: 1.75, wps: [[7, 8], [12, 8]], wpIdx: 0, x: 12 * TILE, y: 8 * TILE, dir: 'left', state: 'roam', bubble: '', bubbleTimer: 0, asked: false, doctorTarget: { x: 10 * TILE, y: 5 * TILE }, qId: 'ort_2', altQIds: ['ort_4', 'ort_6'], intro: 'Come si chiamano esattamente le calze bianche antitrombo che avete messo al paziente?' }
    ],
    seno: [
      { id: 'pat_sen_1', name: 'Sig.ra Nina Coralli', role: 'Post-op Mastectomia DX', style: 'patient2', speed: 0.34, runSpeed: 1.75, wps: [[7, 7], [12, 7]], wpIdx: 0, x: 7 * TILE, y: 7 * TILE, dir: 'right', state: 'roam', bubble: '', bubbleTimer: 0, asked: false, doctorTarget: { x: 10 * TILE, y: 5 * TILE }, qId: 'sen_1', altQIds: ['sen_6', 'sen_9'], intro: 'Mi hanno operata al seno destro con svuotamento ascellare: su quale braccio misurate pressione e prelievi?' },
      { id: 'fam_sen_1', name: 'Familiare Coralli', role: 'Familiare (Ferita)', style: 'visitor', speed: 0.33, runSpeed: 1.75, wps: [[7, 8], [12, 8]], wpIdx: 0, x: 12 * TILE, y: 8 * TILE, dir: 'left', state: 'roam', bubble: '', bubbleTimer: 0, asked: false, doctorTarget: { x: 10 * TILE, y: 5 * TILE }, qId: 'sen_3', altQIds: ['sen_7', 'sen_10'], intro: 'Quali segnali sulla ferita chirurgica ci devono far sospettare un’infezione?' }
    ]
  };

  var BED_PATIENTS = {
    colon: [
      { x: 3, y: 4, name: 'Letto 1 — Sig. Andrea Stellari', role: 'Post-op Colon · Ileostomia', bedStyle: 'normal', hair: '#475569', qId: 'col_3', note: 'Controlla la vitalità della mucosa: roseo/rosso vivo e umido.' },
      { x: 3, y: 9, name: 'Letto 2 — Sig.ra Nicole Alba', role: 'Colostomia Sigmoidea', bedStyle: 'normal', hair: '#92400e', qId: 'col_2', note: 'Differenza di effluenti tra ileostomia e colostomia.' },
      { x: 15, y: 4, name: 'Letto 3 — Sig. Stefano Prati', role: 'Stoma Care Peristomale', bedStyle: 'normal', hair: '#1e293b', qId: 'col_1', note: 'Cute arrossata: ricorda tecnica pulita e foro +1–2 mm.' },
      { x: 15, y: 10, name: 'Letto 4 — Sig.ra Chloe Marea', role: 'Educazione Domiciliare', bedStyle: 'normal', hair: '#cbd5e1', qId: 'col_4', note: 'Quando svuotare la sacca per evitare distacchi della placca.' }
    ],
    blocco: [
      { x: 4, y: 4, name: 'Letto 1 — Tavolo S.O.', role: 'Epidurale Ago di Tuohy', bedStyle: 'or', hair: '#3b2416', qId: 'blo_1', note: 'Telo chirurgico sterile: attenzione a liquido limpido da ago di Tuohy.' },
      { x: 4, y: 10, name: 'Letto 2 — Sig. Liam Argento', role: 'Conta Garze & Sicurezza', bedStyle: 'oxygen', hair: '#475569', qId: 'blo_3', note: 'Raccomandazione Ministeriale n. 2/2008.' },
      { x: 16, y: 4, name: 'Letto 3 — Sig.ra Mia Gemma', role: 'Risveglio & TOF', bedStyle: 'oxygen', hair: '#7c2d12', qId: 'blo_2', note: 'Decurarizzare per primo ed estubare solo con TOF ≥ 95%.' },
      { x: 16, y: 10, name: 'Letto 4 — Sig. Omar Raggi', role: 'Checklist OMS · Time Out', bedStyle: 'or', hair: '#0f172a', qId: 'blo_4', note: 'Verifica ad alta voce prima dell’incisione cutanea.' }
    ],
    shock: [
      { x: 3, y: 4, name: 'Letto 1 — Sig. Ivan Scintilla', role: 'Politrauma · O₂ terapia', bedStyle: 'oxygen', hair: '#1e293b', qId: 'shk_1', note: 'FC 132, PA 90/55, confusione, diuresi 10 ml/h: classe ATLS?' },
      { x: 3, y: 9, name: 'Letto 2 — Sig.ra Lara Nuvola', role: 'Sospetta TEP · Monitor EGA', bedStyle: 'oxygen', hair: '#b45309', qId: 'shk_3', note: 'Valuta il quadro EGA tipico nelle fasi iniziali di TEP.' },
      { x: 15, y: 4, name: 'Letto 3 — Sig. Erik Cometa', role: 'Emorragia · Accesso 16G', bedStyle: 'oxygen', hair: '#64748b', qId: 'shk_2', note: 'Legge di Poiseuille: 16G periferica corta batte il CVC!' },
      { x: 15, y: 10, name: 'Letto 4 — Sig.ra Vera Lago', role: 'Drenaggio Toracico', bedStyle: 'oxygen', hair: '#451a03', qId: 'shk_4', note: 'Perdita ematica improvvisa > 100 ml/h: allarme emorragia!' }
    ],
    eras: [
      { x: 4, y: 4, name: 'Letto 1 — Sig.ra Greta Solis', role: 'Pre-op Colon ore 10:00', bedStyle: 'normal', hair: '#7c2d12', qId: 'era_1', note: 'Verifica tempistiche liquidi, clipper e profilassi antibiotica.' },
      { x: 4, y: 10, name: 'Letto 2 — Sig. Hugo Selva', role: 'Post-op G1 · Mobilizzazione', bedStyle: 'normal', hair: '#334155', qId: 'era_2', note: 'Mobilizzazione precoce per prevenire TVP e atelettasie.' },
      { x: 16, y: 4, name: 'Letto 3 — Sig.ra Nora Brina', role: 'Controllo Dolore NRS', bedStyle: 'normal', hair: '#cbd5e1', qId: 'era_3', note: 'Rivalutare il dolore con scala NRS 0–10.' },
      { x: 16, y: 10, name: 'Letto 4 — Sig. Amos Fiamma', role: 'Febbre 37.8°C in G1', bedStyle: 'normal', hair: '#1e293b', qId: 'era_4', note: 'Monitorare PV, respiro e incoraggiare respirazione profonda.' }
    ],
    orto: [
      { x: 3, y: 4, name: 'Letto 1 — Sig. Axel Pietraluce', role: 'Frattura Femore · Tutore', bedStyle: 'cast', hair: '#475569', qId: 'ort_3', note: 'Valutare sempre le 5 P per escludere sindrome compartimentale!' },
      { x: 3, y: 9, name: 'Letto 2 — Sig.ra Alba Smeraldi', role: 'Recovery Room 3+3+3', bedStyle: 'normal', hair: '#cbd5e1', qId: 'ort_4', note: 'Tempo minimo di stabilità dei PV prima della dimissione.' },
      { x: 15, y: 4, name: 'Letto 3 — Sig. Bruno Girasoli', role: 'Frattura Prossimale Femore', bedStyle: 'cast', hair: '#78350f', qId: 'ort_1', note: 'Intervento chirurgico raccomandato entro 48 ore.' },
      { x: 15, y: 10, name: 'Letto 4 — Sig.ra Eva Perla', role: 'Profilassi TVP · Calze', bedStyle: 'cast', hair: '#3b2416', qId: 'ort_2', note: 'Calze a compressione graduata (massima alla caviglia).' }
    ],
    seno: [
      { x: 4, y: 4, name: 'Letto 1 — Sig.ra Nicole Cielo', role: 'Post-laparotomia · Tosse', bedStyle: 'drain', hair: '#7c2d12', qId: 'sen_2', note: 'Gestione immediata di deiscenza con eviscerazione.' },
      { x: 4, y: 10, name: 'Letto 2 — Sig.ra Cleo Azzurri', role: 'Mastectomia DX · Flebo', bedStyle: 'drain', hair: '#1e293b', qId: 'sen_1', note: 'Precauzioni sull’arto dopo svuotamento ascellare.' },
      { x: 16, y: 4, name: 'Letto 3 — Sig.ra Dora Nebbia', role: 'Ferita Chirurgica G4', bedStyle: 'drain', hair: '#b45309', qId: 'sen_3', note: 'Riconoscere i segni di infezione del sito chirurgico (SSI).' },
      { x: 16, y: 10, name: 'Letto 4 — Sig.ra Viola Arco', role: 'Drenaggio & Medicazione', bedStyle: 'drain', hair: '#64748b', qId: 'sen_7', note: 'Valutare qualità del drenato e asepsi della medicazione.' }
    ]
  };

  var CCE_DATA = {
    colon: [
      { bed: 'Letto 1', patient: 'Sig. Andrea Stellari (68 anni)', dx: 'Adenocarcinoma del colon ascendente', op: 'Emicolectomia destra con ileostomia di protezione', day: '1ª giornata post-op', vitals: [{ l: 'PA', v: '124/76 mmHg' }, { l: 'FC', v: '84 bpm' }, { l: 'SpO₂', v: '97% AA' }, { l: 'TC', v: '36.9 °C' }, { l: 'NRS', v: '3/10' }, { l: 'Stoma', v: 'Violaceo/Freddo', a: true }], labs: 'Hb 10.6 g/dL · WBC 10.400/µL · Na⁺ 136 · K⁺ 3.8 · PCR 48 mg/L', devices: 'CVP 18G SX · CV a dimora · Sacca ileostomia aperta · Drenaggio 30 ml/24h.', handover: 'Mucosa stomale pallida/violacea e fredda: sospetta ischemia/necrosi, allertare il chirurgo.' },
      { bed: 'Letto 2', patient: 'Sig.ra Nicole Alba (72 anni)', dx: 'Neoplasia del sigma stenosante', op: 'Resezione anteriore del retto con colostomia sigmoidea', day: '3ª giornata post-op', vitals: [{ l: 'PA', v: '132/80 mmHg' }, { l: 'FC', v: '74 bpm' }, { l: 'SpO₂', v: '98% AA' }, { l: 'TC', v: '36.6 °C' }, { l: 'Effluente', v: 'Feci formate' }], labs: 'Hb 11.4 g/dL · WBC 7.900/µL · Creatinina 0.9 mg/dL', devices: 'CVP 20G tappato · Sacca colostomia a fondo chiuso.', handover: 'Stoma roseo e umido. Feci formate coerenti con derivazione sigmoidea.' },
      { bed: 'Letto 3', patient: 'Sig. Stefano Prati (61 anni)', dx: 'Rettocolite ulcerosa refrattaria', op: 'Proctocolectomia con ileostomia terminale', day: '2ª giornata post-op', vitals: [{ l: 'PA', v: '118/72 mmHg' }, { l: 'FC', v: '88 bpm' }, { l: 'SpO₂', v: '98% AA' }, { l: 'Cute perist.', v: 'Eritema diffuso', a: true }], labs: 'Hb 11.0 g/dL · Na⁺ 134 mEq/L · K⁺ 3.5 mEq/L', devices: 'CVP 18G · Cristalloidi 1000 ml/die · Sacca ileostomia aperta.', handover: 'Stoma care in tecnica PULITA (acqua tiepida e sapone neutro), tampone e foro +1–2 mm.' },
      { bed: 'Letto 4', patient: 'Sig.ra Chloe Marea (66 anni)', dx: 'Diverticolite perforata', op: 'Intervento di Hartmann (colostomia terminale)', day: '5ª giornata post-op', vitals: [{ l: 'PA', v: '128/78 mmHg' }, { l: 'FC', v: '72 bpm' }, { l: 'SpO₂', v: '98% AA' }, { l: 'Sacca', v: 'Piena a 1/2', a: true }], labs: 'Hb 11.8 g/dL · WBC 6.800/µL · PCR 12 mg/L', devices: 'Presidio 2 pezzi con placca piana.', handover: 'Dimissione protetta: rinforzare svuotamento sacca a 1/3 – 1/2.' }
    ],
    blocco: [
      { bed: 'Letto 1', patient: 'Paziente Tavolo S.O. (59 anni)', dx: 'Resezione epatica programmata', op: 'Posizionamento cateterino epidurale toracico', day: 'Intra-operatorio', vitals: [{ l: 'PA', v: '115/70 mmHg' }, { l: 'FC', v: '78 bpm' }, { l: 'SpO₂', v: '99% O₂' }, { l: 'Ago Tuohy', v: 'Liquor limpido!', a: true }], labs: 'INR 1.02 · PLT 235.000/µL · aPTT 29 sec', devices: 'CVP 16G · Monitor ECG/NIBP/SpO₂ · Kit epidurale.', handover: 'Liquido limpido da ago di Tuohy: puntura durale accidentale → fermarsi e rimuovere tutto!' },
      { bed: 'Letto 2', patient: 'Sig. Liam Argento (64 anni)', dx: 'Laparotomia per aderenze', op: 'Lisi aderenziale in chiusura di parete', day: 'Fine intervento', vitals: [{ l: 'PA', v: '122/74 mmHg' }, { l: 'FC', v: '76 bpm' }, { l: 'SpO₂', v: '99% IOT' }, { l: 'Conta garze', v: 'MANCA 1 GARZA', a: true }], labs: 'Perdite ematiche stimate 180 ml · EGA nella norma', devices: 'Tubo endotracheale · 2 CVP 18G · Coperta termica.', handover: 'Racc. Min. n. 2/2008: avvisare subito chirurgo, doppio riconteggio e RX in sala.' },
      { bed: 'Letto 3', patient: 'Sig.ra Mia Gemma (52 anni)', dx: 'Colecistectomia videolaparoscopica', op: 'Anestesia generale bilanciata (risveglio)', day: 'Risveglio S.O.', vitals: [{ l: 'PA', v: '126/78 mmHg' }, { l: 'FC', v: '82 bpm' }, { l: 'SpO₂', v: '99% O₂' }, { l: 'TOF', v: '82% (< 95%)', a: true }], labs: 'TOF 82% · EtCO₂ 37 mmHg', devices: 'Tubo endotracheale · Antagonista curaro pronto.', handover: 'NON estubare: decurarizzare per primo e attendere TOF ≥ 95%.' },
      { bed: 'Letto 4', patient: 'Sig. Omar Raggi (70 anni)', dx: 'Ernioplastica inguinale destra', op: 'Preparazione pre-incisione', day: 'Pre-incisione', vitals: [{ l: 'PA', v: '134/82 mmHg' }, { l: 'FC', v: '70 bpm' }, { l: 'Checklist OMS', v: 'TIME OUT', a: true }], labs: 'Profilassi EV 35 min fa · Sito marcato a DX', devices: 'CVP 18G · Piastra elettrobisturi.', handover: 'Fermare attività non urgenti ed eseguire Time Out ad alta voce.' }
    ],
    shock: [
      { bed: 'Letto 1', patient: 'Sig. Ivan Scintilla (41 anni, 70 kg)', dx: 'Politrauma stradale con emoperitoneo', op: 'Stabilizzazione in Shock Room', day: 'Accesso PS', vitals: [{ l: 'PA', v: '90/55 mmHg', a: true }, { l: 'FC', v: '132 bpm', a: true }, { l: 'Diuresi', v: '10 ml/h', a: true }, { l: 'Stato', v: 'Confuso', a: true }], labs: 'Hb 7.8 g/dL · Lattati 4.2 mmol/L · BE -7.5', devices: '2 CVP 16G · O₂ reservoir 12 L/min · Cristalloidi riscaldati.', handover: 'Shock Emorragico ATLS Classe III: cristalloidi prima linea + preparazione emocomponenti.' },
      { bed: 'Letto 2', patient: 'Sig.ra Lara Nuvola (69 anni)', dx: 'Dispnea acuta post-protesi anca', op: 'Sospetta Embolia Polmonare (TEP)', day: 'Urgenza', vitals: [{ l: 'PA', v: '108/66 mmHg' }, { l: 'FC', v: '118 bpm', a: true }, { l: 'SpO₂', v: '88% AA', a: true }, { l: 'FR', v: '28 atti/m', a: true }], labs: 'EGA: pH 7.49 · PaO₂ 62 · PaCO₂ 29 · D-dimero 3.400', devices: 'O₂ Venturi 40% · CVP 18G · Angio-TC richiesta.', handover: 'EGA tipico di TEP: ipossiemia + ipocapnia + alcalosi respiratoria.' },
      { bed: 'Letto 3', patient: 'Sig. Erik Cometa (55 anni)', dx: 'Emorragia digestiva superiore attiva', op: 'Rianimazione volemica urgente', day: 'Urgenza', vitals: [{ l: 'PA', v: '88/52 mmHg', a: true }, { l: 'FC', v: '126 bpm', a: true }, { l: 'Diuresi', v: '15 ml/h', a: true }], labs: 'Hb 7.2 g/dL · Lattati 3.8 mmol/L · 2 sacche EC in arrivo', devices: 'CVP 16G corta + CVC bilume.', handover: 'Usare CVP 16G corta per portata massima (Legge di Poiseuille).' },
      { bed: 'Letto 4', patient: 'Sig.ra Vera Lago (63 anni)', dx: 'Post-toracotomia con drenaggio pleurico', op: 'Monitoraggio post-operatorio TI', day: '0ª giornata', vitals: [{ l: 'PA', v: '102/64 mmHg' }, { l: 'FC', v: '112 bpm', a: true }, { l: 'Drenaggio', v: '140 ml/h ematico!', a: true }], labs: 'Hb scesa da 11.2 a 9.4 g/dL in 2 ore', devices: 'Drenaggio toracico ad acqua · CVP 16G.', handover: 'Perdita > 100 ml/h ematica: ALLARME EMORRAGIA. Non clampare; chiamare subito il medico.' }
    ],
    eras: [
      { bed: 'Letto 1', patient: 'Sig.ra Greta Solis (58 anni)', dx: 'Neoplasia colon sinistro elettiva', op: 'Intervento ore 10:00 (ERAS)', day: 'Pre-operatorio', vitals: [{ l: 'PA', v: '126/78 mmHg' }, { l: 'FC', v: '72 bpm' }, { l: 'Orario S.O.', v: '10:00' }], labs: 'Hb 12.6 g/dL · Glicemia 94 mg/dL · ASA II', devices: 'CVP 18G · Carico glucidico fino alle 08:00 · Clipper.', handover: 'ERAS 10:00: liquidi 08:00, clipper, antibiotico 09:30.' },
      { bed: 'Letto 2', patient: 'Sig. Hugo Selva (65 anni)', dx: 'Resezione colica laparoscopica', op: 'Emicolectomia SX (ERAS)', day: '1ª giornata', vitals: [{ l: 'PA', v: '128/76 mmHg' }, { l: 'FC', v: '78 bpm' }, { l: 'NRS', v: '2/10' }], labs: 'Hb 11.9 g/dL · Canalizzato ai gas', devices: 'CV rimosso · Dieta semiliquida tollerata.', handover: 'Mobilizzazione precoce per prevenire TVP, atelettasie e ileo.' },
      { bed: 'Letto 3', patient: 'Sig.ra Nora Brina (60 anni)', dx: 'Laparotomia ginecologica', op: 'Isterectomia laparotomica', day: '1ª giornata', vitals: [{ l: 'PA', v: '138/84 mmHg' }, { l: 'FC', v: '92 bpm' }, { l: 'NRS', v: '6/10', a: true }], labs: 'Hb 11.2 g/dL · Funzione renale normale', devices: 'CVP 20G · Analgesia multimodale EV.', handover: 'Rivalutare NRS 0–10 dopo 30–60 minuti dalla terapia.' },
      { bed: 'Letto 4', patient: 'Sig. Amos Fiamma (67 anni)', dx: 'Resezione gastrica parziale', op: 'Gastroresezione (ERAS)', day: '1ª giornata (20h)', vitals: [{ l: 'PA', v: '124/76 mmHg' }, { l: 'TC', v: '37.8 °C', a: true }, { l: 'SpO₂', v: '95% AA' }], labs: 'Hb 11.5 g/dL · Ferita asciutta', devices: 'CVP 18G · Spirometro incentivante.', handover: 'Febbricola < 24h: spesso atelettasia/risposta chirurgica. Monitora e fai inspirare profondamente.' }
    ],
    orto: [
      { bed: 'Letto 1', patient: 'Sig. Axel Pietraluce (49 anni)', dx: 'Frattura chiusa tibia e perone DX', op: 'Gesso femoro-podalico', day: '0ª giornata (8h)', vitals: [{ l: 'PA', v: '142/88 mmHg' }, { l: 'NRS', v: '9/10!', a: true }, { l: 'Dita piede', v: 'Parestesie/Pallore', a: true }], labs: 'Dolore sproporzionato resistente agli oppioidi', devices: 'CVP 18G · Gesso chiuso arto DX.', handover: 'ALLARME 5 P: sospetta sindrome compartimentale acuta! Chiamare subito l’ortopedico.' },
      { bed: 'Letto 2', patient: 'Sig.ra Alba Smeraldi (74 anni)', dx: 'Artroprotesi ginocchio SX', op: 'Osservazione Recovery Room', day: 'Post-op immediato', vitals: [{ l: 'PA', v: '130/78 mmHg' }, { l: 'SpO₂', v: '97% AA' }, { l: 'Stabilità PV', v: '35 minuti' }], labs: 'Aldrete modificata 10/10 · Ferita asciutta', devices: 'CVP 18G · Drenaggio articolare 40 ml.', handover: 'Regola 3+3+3 soddisfatta (PV stabili ≥ 30 min): dimissibile in reparto.' },
      { bed: 'Letto 3', patient: 'Sig. Bruno Girasoli (81 anni)', dx: 'Frattura pertrocanterica femore SX', op: 'In attesa di osteosintesi', day: 'Pre-op (18h)', vitals: [{ l: 'PA', v: '136/80 mmHg' }, { l: 'FC', v: '84 bpm' }, { l: 'Target S.O.', v: 'Entro 48 ore', a: true }], labs: 'Hb 10.9 g/dL · Creatinina 1.1 mg/dL', devices: 'CVP 18G · EBPM · Prevenzione delirium.', handover: 'Operare frattura di femore entro 48 ore.' },
      { bed: 'Letto 4', patient: 'Sig.ra Eva Perla (76 anni)', dx: 'Protesi totale d’anca DX', op: 'Profilassi tromboembolica', day: '2ª giornata', vitals: [{ l: 'PA', v: '128/76 mmHg' }, { l: 'FC', v: '74 bpm' }, { l: 'NRS', v: '2/10' }], labs: 'Polpacci soffici non dolenti', devices: 'Calze a compressione graduata · Cuscino abduttore · EBPM s.c.', handover: 'Evitare flessione >90°, adduzione e intrarotazione.' }
    ],
    seno: [
      { bed: 'Letto 1', patient: 'Sig.ra Nicole Cielo (62 anni)', dx: 'Laparotomia mediana xifo-pubica', op: 'Post-op con forte tosse', day: '3ª giornata', vitals: [{ l: 'PA', v: '104/66 mmHg' }, { l: 'FC', v: '110 bpm', a: true }, { l: 'Ferita', v: 'EVISCERAZIONE!', a: true }], labs: 'Sensazione di cedimento improvviso della ferita', devices: 'CVP 18G · Teli sterili + fisiologica tiepida.', handover: 'Semi-Fowler + teli sterili bagnati tiepidi + medico subito (MAI reinserire!).' },
      { bed: 'Letto 2', patient: 'Sig.ra Cleo Azzurri (54 anni)', dx: 'Carcinoma mammario DX', op: 'Mastectomia DX + svuotamento ascellare', day: '1ª giornata', vitals: [{ l: 'PA (SX)', v: '122/74 mmHg' }, { l: 'FC', v: '76 bpm' }, { l: 'Arto DX', v: 'VIETATO PA/PRELIEVI', a: true }], labs: 'Emocromo eseguito su arto superiore SINISTRO', devices: 'CVP 20G SX · Drenaggio Redon 45 ml.', handover: 'PA, prelievi e accessi SOLO sull’arto controlaterale sinistro.' },
      { bed: 'Letto 3', patient: 'Sig.ra Dora Nebbia (57 anni)', dx: 'Quadrantectomia mammaria SX', op: 'Controllo ferita chirurgica', day: '4ª giornata', vitals: [{ l: 'TC', v: '38.1 °C', a: true }, { l: 'FC', v: '88 bpm' }, { l: 'Ferita', v: 'Eritema + Pus', a: true }], labs: 'WBC 13.800/µL · PCR 76 mg/L', devices: 'Medicazione sterile in asepsi.', handover: 'Quadro compatibile con Infezione del Sito Chirurgico (SSI).' },
      { bed: 'Letto 4', patient: 'Sig.ra Viola Arco (61 anni)', dx: 'Ricostruzione mammaria', op: 'Monitoraggio drenaggio e ferita', day: '2ª giornata', vitals: [{ l: 'PA', v: '120/74 mmHg' }, { l: 'TC', v: '36.5 °C' }, { l: 'Drenaggio', v: '35 ml/24h' }], labs: 'Hb 11.4 g/dL · Elettroliti normali', devices: 'Drenaggio Redon in aspirazione · Reggiseno post-op.', handover: 'Controllo vuoto Redon e medicazione dal centro verso l’esterno.' }
    ]
  };

  var NEW_PATIENT_POOL = {
    colon: [
      { bedData: { shortName: 'Sig.ra Cora Stellari', role: 'Post-op Colectomia · Ileostomia', bedStyle: 'normal', hair: '#9a3412', qId: 'col_5', note: 'Nuovo ingresso: monitorare portata ileostomica e bilancio elettrolitico.' }, cceData: { patient: 'Sig.ra Cora Stellari (64 anni)', dx: 'Neoplasia colon trasverso', op: 'Colectomia con ileostomia', day: 'Nuovo ingresso', vitals: [{ l: 'PA', v: '122/76' }, { l: 'FC', v: '80 bpm' }, { l: 'Stoma', v: 'Roseo/Umido' }], labs: 'Hb 11.3 · Na⁺ 138 · K⁺ 4.0', devices: 'CVP 18G · Sacca aperta.', handover: 'Stoma vitale; monitorare output orario.' } },
      { bedData: { shortName: 'Sig. Diego Nuvoletti', role: 'Colostomia Terminale · G1', bedStyle: 'normal', hair: '#334155', qId: 'col_9', note: 'Nuovo ingresso: controllare aderenza placca e cute peristomale.' }, cceData: { patient: 'Sig. Diego Nuvoletti (71 anni)', dx: 'Carcinoma retto inferiore', op: 'Resezione secondo Miles', day: 'Nuovo ingresso', vitals: [{ l: 'PA', v: '128/78' }, { l: 'FC', v: '76 bpm' }, { l: 'SpO₂', v: '97%' }], labs: 'Hb 10.9 · Crea 0.95', devices: 'CVP 18G · Sacca trasparente.', handover: 'Controllo colorito stoma a ogni turno.' } }
    ],
    blocco: [
      { bedData: { shortName: 'Sig. Denis Solis', role: 'Nuovo Ingresso S.O. · Risveglio', bedStyle: 'oxygen', hair: '#475569', qId: 'blo_6', note: 'Nuovo ingresso: sorveglianza respiro, TOF e normotermia.' }, cceData: { patient: 'Sig. Denis Solis (56 anni)', dx: 'Colecistite acuta', op: 'Colecistectomia VLS', day: 'Nuovo ingresso', vitals: [{ l: 'PA', v: '124/76' }, { l: 'SpO₂', v: '99% O₂' }, { l: 'TOF', v: '96%' }], labs: 'EGA nei limiti', devices: 'CVP 18G · Monitoraggio TOF.', handover: 'Verificare sempre TOF ≥ 95% prima dell’estubazione.' } },
      { bedData: { shortName: 'Sig.ra Iris Vento', role: 'Pre-incisione · Checklist OMS', bedStyle: 'or', hair: '#7c2d12', qId: 'blo_8', note: 'Nuovo ingresso: verificare piastra elettrobisturi e Time Out.' }, cceData: { patient: 'Sig.ra Iris Vento (48 anni)', dx: 'Ernia ombelicale', op: 'Plastica con rete', day: 'Nuovo ingresso', vitals: [{ l: 'PA', v: '118/72' }, { l: 'FC', v: '70 bpm' }], labs: 'Hb 12.8 · Profilassi ok', devices: 'CVP 18G · Piastra neutra.', handover: 'Conferma Time Out ad alta voce.' } }
    ],
    shock: [
      { bedData: { shortName: 'Sig. Raul Cristalli', role: 'Nuovo Accesso · Trauma Torace', bedStyle: 'oxygen', hair: '#1e293b', qId: 'shk_7', note: 'Nuovo ingresso: prevenire triade letale e monitorare PV.' }, cceData: { patient: 'Sig. Raul Cristalli (37 anni)', dx: 'Trauma toraco-addominale', op: 'Stabilizzazione Shock Room', day: 'Nuovo ingresso', vitals: [{ l: 'PA', v: '116/72' }, { l: 'FC', v: '96 bpm' }, { l: 'SpO₂', v: '96% O₂' }], labs: 'Hb 11.6 · Lattati 1.8', devices: '2 CVP 16G · O₂ 6 L/min.', handover: 'Mantenere normotermia e accessi 16G.' } },
      { bedData: { shortName: 'Sig.ra Lara Brezza', role: 'Nuovo Accesso · Sepsi/Drenaggio', bedStyle: 'oxygen', hair: '#b45309', qId: 'shk_10', note: 'Nuovo ingresso: monitorare lattati, drenaggio e bundle sepsi.' }, cceData: { patient: 'Sig.ra Lara Brezza (60 anni)', dx: 'Pneumotorace drenato', op: 'Drenaggio toracico', day: 'Nuovo ingresso', vitals: [{ l: 'PA', v: '124/76' }, { l: 'SpO₂', v: '97% O₂' }], labs: 'RX: polmone riespanso', devices: 'Drenaggio ad acqua · CVP 18G.', handover: 'Monitorare perdite orarie e valvola ad acqua.' } }
    ],
    eras: [
      { bedData: { shortName: 'Sig. Igor Onda', role: 'Nuovo Ingresso · Percorso ERAS', bedStyle: 'normal', hair: '#334155', qId: 'era_9', note: 'Nuovo ingresso: carico glucidico fino a 2h prima e clipper.' }, cceData: { patient: 'Sig. Igor Onda (62 anni)', dx: 'Polipo colon discendente', op: 'Resezione VLS (ERAS)', day: 'Nuovo ingresso', vitals: [{ l: 'PA', v: '126/78' }, { l: 'FC', v: '74 bpm' }], labs: 'Hb 13.1 · Glicemia 90', devices: 'CVP 18G.', handover: 'Seguire protocollo ERAS completo.' } },
      { bedData: { shortName: 'Sig.ra Alma Gemma', role: 'Nuovo Ingresso · Mobilizzazione', bedStyle: 'normal', hair: '#7c2d12', qId: 'era_10', note: 'Nuovo ingresso: spirometro incentivante e mobilizzazione graduale.' }, cceData: { patient: 'Sig.ra Alma Gemma (59 anni)', dx: 'Sigmoidectomia VLS', op: 'Post-op ERAS', day: 'Nuovo ingresso', vitals: [{ l: 'PA', v: '122/74' }, { l: 'NRS', v: '2/10' }], labs: 'Hb 11.7 · WBC 8.100', devices: 'CVP 20G.', handover: 'Incoraggiare inspirazioni profonde allo spirometro.' } }
    ],
    orto: [
      { bedData: { shortName: 'Sig. Enzo Quercia', role: 'Nuovo Ingresso · Frattura Femore', bedStyle: 'cast', hair: '#64748b', qId: 'ort_8', note: 'Nuovo ingresso: S.O. entro 48h e prevenzione delirium.' }, cceData: { patient: 'Sig. Enzo Quercia (79 anni)', dx: 'Frattura femore DX', op: 'Preparazione endoprotesi', day: 'Nuovo ingresso', vitals: [{ l: 'PA', v: '134/78' }, { l: 'SpO₂', v: '97%' }], labs: 'Hb 11.4 · INR 1.04', devices: 'CVP 18G · Calze a compressione graduata.', handover: 'Operare entro 48h e monitorare stato cognitivo.' } },
      { bedData: { shortName: 'Sig.ra Rita Argento', role: 'Nuovo Ingresso · Gesso & 5 P', bedStyle: 'cast', hair: '#3b2416', qId: 'ort_9', note: 'Nuovo ingresso: sorveglianza neurovascolare e profilassi EBPM.' }, cceData: { patient: 'Sig.ra Rita Argento (53 anni)', dx: 'Frattura caviglia SX', op: 'Apparecchio gessato', day: 'Nuovo ingresso', vitals: [{ l: 'PA', v: '124/76' }, { l: 'NRS', v: '2/10' }], labs: 'Dita roseo-calde', devices: 'Gesso SX · EBPM s.c.', handover: 'Sorveglianza 5 P e tecnica EBPM addominale.' } }
    ],
    seno: [
      { bedData: { shortName: 'Sig.ra Nadia Coralli', role: 'Nuovo Ingresso · Post-op Senologia', bedStyle: 'drain', hair: '#7c2d12', qId: 'sen_6', note: 'Nuovo ingresso: prevenzione linfedema e controllo Redon.' }, cceData: { patient: 'Sig.ra Nadia Coralli (55 anni)', dx: 'Carcinoma mammario DX', op: 'Mastectomia DX + ascellare', day: 'Nuovo ingresso', vitals: [{ l: 'PA (SX)', v: '120/74' }, { l: 'TC', v: '36.5°C' }], labs: 'Hb 12.0 · Coag ok', devices: 'CVP 20G SX · Redon 25 ml.', handover: 'PA/prelievi solo a sinistra; educazione anti-linfedema.' } },
      { bedData: { shortName: 'Sig.ra Dafne Perla', role: 'Nuovo Ingresso · Medicazione', bedStyle: 'drain', hair: '#1e293b', qId: 'sen_10', note: 'Nuovo ingresso: gestione ferita chiusa prime 24–48h.' }, cceData: { patient: 'Sig.ra Dafne Perla (60 anni)', dx: 'Quadrantectomia mammaria', op: 'Controllo post-op', day: 'Nuovo ingresso', vitals: [{ l: 'PA', v: '124/76' }, { l: 'TC', v: '36.6°C' }], labs: 'Hb 11.8 · WBC 7.400', devices: 'Medicazione asciutta.', handover: 'Non scoprire nelle prime 24–48h se pulita e asciutta.' } }
    ]
  };

  /* Missioni EGA / Esami del Sangue mirate ai valori più importanti di OGNI reparto di Clinica 4 */
  var WARD_EGA_CASES = {
    colon: [
      {
        id: 'c4_ega_col1', bedIdx: 2, reqType: 'venoso', isDanger: true, focus: 'elettroliti e rene in ileostomia ad alta portata',
        title: 'Ileostomia ad Alta Portata · Disidratazione & Elettroliti',
        summary: 'Na⁺ 127 mEq/L · K⁺ 2,9 mEq/L · Creatinina 2,1 mg/dL · Hb 14,8 g/dL',
        params: [
          { name: 'Na⁺ (Sodio)', measured: '127 mEq/L', range: '135 – 145 mEq/L', status: 'low' },
          { name: 'K⁺ (Potassio)', measured: '2,9 mEq/L', range: '3,5 – 5,0 mEq/L', status: 'crit' },
          { name: 'Creatinina', measured: '2,1 mg/dL', range: '0,6 – 1,2 mg/dL', status: 'high' },
          { name: 'Emoglobina', measured: '14,8 g/dL', range: '12,0 – 17,5 g/dL', status: 'ok' }
        ],
        explanation: 'Iponatremia, ipokaliemia severa e creatinina in rialzo da disidratazione per output ileostomico elevato: richiede reidratazione EV e reintegro elettrolitico urgente.'
      },
      {
        id: 'c4_ega_col2', bedIdx: 0, reqType: 'venoso', isDanger: true, focus: 'indici di flogosi e lattati post-resezione colica',
        title: 'Sospetta Deiscenza Anastomotica · Flogosi & Lattati',
        summary: 'WBC 19.200/µL · PCR 225 mg/L · Lattati 3,9 mmol/L · Hb 9,8 g/dL',
        params: [
          { name: 'Globuli Bianchi (WBC)', measured: '19.200 /µL', range: '4.000 – 10.000 /µL', status: 'crit' },
          { name: 'PCR', measured: '225 mg/L', range: '< 5 mg/L', status: 'crit' },
          { name: 'Lattati', measured: '3,9 mmol/L', range: '0,5 – 2,0 mmol/L', status: 'high' },
          { name: 'Emoglobina (Hb)', measured: '9,8 g/dL', range: '12,0 – 16,0 g/dL', status: 'low' }
        ],
        explanation: 'Spiccata leucocitosi, PCR altissima e iperlattatemia in 4ª giornata post-op indicano alta probabilità di deiscenza anastomotica/sepsi addominale.'
      },
      {
        id: 'c4_ega_col3', bedIdx: 1, reqType: 'venoso', isDanger: false, focus: 'controllo elettroliti e flogosi post-colostomia',
        title: 'Controllo Post-Op Colostomia · Decorso Regolare',
        summary: 'Na⁺ 139 mEq/L · K⁺ 4,1 mEq/L · Creatinina 0,9 mg/dL · WBC 7.600/µL',
        params: [
          { name: 'Na⁺ (Sodio)', measured: '139 mEq/L', range: '135 – 145 mEq/L', status: 'ok' },
          { name: 'K⁺ (Potassio)', measured: '4,1 mEq/L', range: '3,5 – 5,0 mEq/L', status: 'ok' },
          { name: 'Creatinina', measured: '0,9 mg/dL', range: '0,6 – 1,2 mg/dL', status: 'ok' },
          { name: 'Globuli Bianchi (WBC)', measured: '7.600 /µL', range: '4.000 – 10.000 /µL', status: 'ok' }
        ],
        explanation: 'Elettroliti, funzione renale e globuli bianchi tutti perfettamente nei limiti fisiologici.'
      }
    ],
    blocco: [
      {
        id: 'c4_ega_blo1', bedIdx: 2, reqType: 'arterioso', isDanger: true, focus: 'EGA post-risveglio da anestesia/oppioidi',
        title: 'EGA Risveglio · Acidosi Respiratoria da Ipoventilazione',
        summary: 'pH 7,25 · PaCO₂ 66 mmHg · HCO₃⁻ 25 mEq/L · PaO₂ 61 mmHg',
        params: [
          { name: 'pH arterioso', measured: '7,25', range: '7,35 – 7,45', status: 'crit' },
          { name: 'PaCO₂', measured: '66 mmHg', range: '35 – 45 mmHg', status: 'crit' },
          { name: 'HCO₃⁻', measured: '25 mEq/L', range: '22 – 26 mEq/L', status: 'ok' },
          { name: 'PaO₂', measured: '61 mmHg', range: '80 – 100 mmHg', status: 'low' }
        ],
        explanation: 'Acidosi respiratoria acuta scompensata da depressione respiratoria post-oppioidi/blocco residuo: serve supporto ventilatorio, controllo TOF o Naloxone!'
      },
      {
        id: 'c4_ega_blo2', bedIdx: 0, reqType: 'venoso', isDanger: true, focus: 'coagulazione pre-procedura epidurale',
        title: 'Coagulazione Pre-Epidurale · Rischio Ematoma Spinale',
        summary: 'INR 2,4 · PLT 48.000/µL · aPTT 54 sec · Hb 12,4 g/dL',
        params: [
          { name: 'INR', measured: '2,4', range: '0,8 – 1,2', status: 'crit' },
          { name: 'Piastrine (PLT)', measured: '48.000 /µL', range: '150.000 – 450.000 /µL', status: 'crit' },
          { name: 'aPTT', measured: '54 sec', range: '25 – 36 sec', status: 'high' },
          { name: 'Emoglobina (Hb)', measured: '12,4 g/dL', range: '12,0 – 16,0 g/dL', status: 'ok' }
        ],
        explanation: 'Grave coagulopatia e piastrinopenia (<75–80k): controindicazione assoluta al posizionamento di catetere epidurale per rischio di ematoma spinale!'
      },
      {
        id: 'c4_ega_blo3', bedIdx: 3, reqType: 'arterioso', isDanger: false, focus: 'EGA di controllo in sala risveglio',
        title: 'EGA Post-Estubazione · Scambi Normali',
        summary: 'pH 7,41 · PaCO₂ 38 mmHg · HCO₃⁻ 24 mEq/L · PaO₂ 95 mmHg',
        params: [
          { name: 'pH arterioso', measured: '7,41', range: '7,35 – 7,45', status: 'ok' },
          { name: 'PaCO₂', measured: '38 mmHg', range: '35 – 45 mmHg', status: 'ok' },
          { name: 'HCO₃⁻', measured: '24 mEq/L', range: '22 – 26 mEq/L', status: 'ok' },
          { name: 'PaO₂', measured: '95 mmHg', range: '80 – 100 mmHg', status: 'ok' }
        ],
        explanation: 'Scambi gassosi ed equilibrio acido-base ottimali: paziente idoneo al monitoraggio ordinario in Recovery.'
      }
    ],
    shock: [
      {
        id: 'c4_ega_shk1', bedIdx: 0, reqType: 'arterioso', isDanger: true, focus: 'EGA e lattati in shock emorragico',
        title: 'Shock Emorragico · Acidosi Lattica & Anemia Acuta',
        summary: 'pH 7,22 · Lattati 5,6 mmol/L · BE -9,2 · Hb 6,8 g/dL',
        params: [
          { name: 'pH arterioso', measured: '7,22', range: '7,35 – 7,45', status: 'crit' },
          { name: 'Lattati', measured: '5,6 mmol/L', range: '0,5 – 2,0 mmol/L', status: 'crit' },
          { name: 'Base Excess (BE)', measured: '-9,2 mEq/L', range: '-2 a +2 mEq/L', status: 'low' },
          { name: 'Emoglobina (Hb)', measured: '6,8 g/dL', range: '13,5 – 17,5 g/dL', status: 'crit' }
        ],
        explanation: 'Severa anemia acuta con acidosi metabolica lattica da ipoperfusione tissutale: rianimazione volemica e trasfusione immediata!'
      },
      {
        id: 'c4_ega_shk2', bedIdx: 1, reqType: 'arterioso', isDanger: true, focus: 'EGA e D-dimero in sospetta TEP',
        title: 'Sospetta TEP · Ipossiemia + Alcalosi Respiratoria',
        summary: 'pH 7,51 · PaO₂ 56 mmHg · PaCO₂ 27 mmHg · D-dimero 4.200 ng/mL',
        params: [
          { name: 'pH arterioso', measured: '7,51', range: '7,35 – 7,45', status: 'high' },
          { name: 'PaO₂', measured: '56 mmHg', range: '80 – 100 mmHg', status: 'crit' },
          { name: 'PaCO₂', measured: '27 mmHg', range: '35 – 45 mmHg', status: 'low' },
          { name: 'D-dimero', measured: '4.200 ng/mL', range: '< 500 ng/mL', status: 'crit' }
        ],
        explanation: 'Quadro classico di embolia polmonare acuta: ipossiemia severa, ipocapnia e alcalosi respiratoria con D-dimero elevatissimo.'
      },
      {
        id: 'c4_ega_shk3', bedIdx: 2, reqType: 'arterioso', isDanger: false, focus: 'EGA post-stabilizzazione in Shock Room',
        title: 'Controllo Post-Stabilizzazione · Valori nella Norma',
        summary: 'pH 7,39 · Lattati 1,1 mmol/L · PaO₂ 92 mmHg · Hb 12,9 g/dL',
        params: [
          { name: 'pH arterioso', measured: '7,39', range: '7,35 – 7,45', status: 'ok' },
          { name: 'Lattati', measured: '1,1 mmol/L', range: '0,5 – 2,0 mmol/L', status: 'ok' },
          { name: 'PaO₂', measured: '92 mmHg', range: '80 – 100 mmHg', status: 'ok' },
          { name: 'Emoglobina (Hb)', measured: '12,9 g/dL', range: '12,0 – 16,0 g/dL', status: 'ok' }
        ],
        explanation: 'Clearance completa dei lattati, ossigenazione ed emoglobina stabili.'
      }
    ],
    eras: [
      {
        id: 'c4_ega_era1', bedIdx: 3, reqType: 'venoso', isDanger: true, focus: 'elettroliti in sospetto ileo paralitico',
        title: 'Ileo Paralitico Post-Op · Ipokaliemia Severa',
        summary: 'K⁺ 2,7 mEq/L · Na⁺ 132 mEq/L · Magnesio 1,2 mg/dL · PCR 68 mg/L',
        params: [
          { name: 'K⁺ (Potassio)', measured: '2,7 mEq/L', range: '3,5 – 5,0 mEq/L', status: 'crit' },
          { name: 'Na⁺ (Sodio)', measured: '132 mEq/L', range: '135 – 145 mEq/L', status: 'low' },
          { name: 'Magnesio (Mg²⁺)', measured: '1,2 mg/dL', range: '1,7 – 2,4 mg/dL', status: 'low' },
          { name: 'PCR', measured: '68 mg/L', range: '< 5 mg/L', status: 'high' }
        ],
        explanation: 'Ipokaliemia severa e ipomagnesiemia paralizzano ulteriormente la motilità intestinale ed espongono ad aritmie: correzione elettrolitica EV monitorata!'
      },
      {
        id: 'c4_ega_era2', bedIdx: 0, reqType: 'venoso', isDanger: false, focus: 'profilo nutrizionale e glicemico pre-ERAS',
        title: 'Profilo Pre-Operatorio ERAS · Idoneo',
        summary: 'Hb 13,2 g/dL · Albumina 4,1 g/dL · Glicemia 96 mg/dL · K⁺ 4,2 mEq/L',
        params: [
          { name: 'Emoglobina (Hb)', measured: '13,2 g/dL', range: '12,0 – 16,0 g/dL', status: 'ok' },
          { name: 'Albumina', measured: '4,1 g/dL', range: '3,5 – 5,0 g/dL', status: 'ok' },
          { name: 'Glicemia', measured: '96 mg/dL', range: '70 – 100 mg/dL', status: 'ok' },
          { name: 'K⁺ (Potassio)', measured: '4,2 mEq/L', range: '3,5 – 5,0 mEq/L', status: 'ok' }
        ],
        explanation: 'Ottimo stato nutrizionale, normoglicemia ed emoglobina nei limiti: pronto per il percorso ERAS.'
      }
    ],
    orto: [
      {
        id: 'c4_ega_ort1', bedIdx: 0, reqType: 'venoso', isDanger: true, focus: 'CPK e funzione renale in sospetta sindrome compartimentale',
        title: 'Sindrome Compartimentale · Rabdomiolisi (CPK ↑↑)',
        summary: 'CPK 6.800 U/L · K⁺ 5,9 mEq/L · Creatinina 1,9 mg/dL · Hb 10,8 g/dL',
        params: [
          { name: 'CPK (Creatinchinasi)', measured: '6.800 U/L', range: '30 – 200 U/L', status: 'crit' },
          { name: 'K⁺ (Potassio)', measured: '5,9 mEq/L', range: '3,5 – 5,0 mEq/L', status: 'crit' },
          { name: 'Creatinina', measured: '1,9 mg/dL', range: '0,6 – 1,2 mg/dL', status: 'high' },
          { name: 'Emoglobina (Hb)', measured: '10,8 g/dL', range: '13,5 – 17,5 g/dL', status: 'low' }
        ],
        explanation: 'CPK altissime con iperkaliemia e danno renale indicano necrosi muscolare/rabdomiolisi da sindrome compartimentale: urgenza ortopedica immediata!'
      },
      {
        id: 'c4_ega_ort2', bedIdx: 2, reqType: 'arterioso', isDanger: true, focus: 'EGA in sospetta embolia adiposa da frattura femore',
        title: 'Frattura Femore · Ipossiemia Acuta (Embolia Adiposa)',
        summary: 'PaO₂ 54 mmHg · pH 7,47 · PLT 92.000/µL · Hb 8,9 g/dL',
        params: [
          { name: 'PaO₂', measured: '54 mmHg', range: '80 – 100 mmHg', status: 'crit' },
          { name: 'pH arterioso', measured: '7,47', range: '7,35 – 7,45', status: 'high' },
          { name: 'Piastrine (PLT)', measured: '92.000 /µL', range: '150.000 – 450.000 /µL', status: 'low' },
          { name: 'Emoglobina (Hb)', measured: '8,9 g/dL', range: '13,5 – 17,5 g/dL', status: 'low' }
        ],
        explanation: 'Ipossiemia severa con calo di piastrine ed emoglobina in frattura di femore è altamente suggestiva di sindrome da embolia adiposa.'
      },
      {
        id: 'c4_ega_ort3', bedIdx: 3, reqType: 'venoso', isDanger: false, focus: 'controllo emocromo e piastrine sotto EBPM',
        title: 'Controllo Post-Protesi & EBPM · Nella Norma',
        summary: 'Hb 12,3 g/dL · PLT 240.000/µL · Creatinina 0,9 mg/dL · INR 1,05',
        params: [
          { name: 'Emoglobina (Hb)', measured: '12,3 g/dL', range: '12,0 – 16,0 g/dL', status: 'ok' },
          { name: 'Piastrine (PLT)', measured: '240.000 /µL', range: '150.000 – 450.000 /µL', status: 'ok' },
          { name: 'Creatinina', measured: '0,9 mg/dL', range: '0,6 – 1,2 mg/dL', status: 'ok' },
          { name: 'INR', measured: '1,05', range: '0,8 – 1,2', status: 'ok' }
        ],
        explanation: 'Emocromo stabile e piastrine nella norma (esclusa piastrinopenia da eparina HIT).'
      }
    ],
    seno: [
      {
        id: 'c4_ega_sen1', bedIdx: 1, reqType: 'venoso', isDanger: true, focus: 'emocromo urgente in sospetto ematoma post-mastectomia',
        title: 'Ematoma Post-Mastectomia · Calo Emoglobina Acuto',
        summary: 'Hb 7,9 g/dL · Hct 24% · PLT 198.000/µL · INR 1,10',
        params: [
          { name: 'Emoglobina (Hb)', measured: '7,9 g/dL', range: '12,0 – 16,0 g/dL', status: 'crit' },
          { name: 'Ematocrito (Hct)', measured: '24 %', range: '36 – 46 %', status: 'crit' },
          { name: 'Piastrine (PLT)', measured: '198.000 /µL', range: '150.000 – 450.000 /µL', status: 'ok' },
          { name: 'INR', measured: '1,10', range: '0,8 – 1,2', status: 'ok' }
        ],
        explanation: 'Crollo acuto di Hb ed Hct coerente con sanguinamento attivo/ematoma espansivo: allertare subito il chirurgo (prelievo eseguito sul braccio controlaterale!).'
      },
      {
        id: 'c4_ega_sen2', bedIdx: 2, reqType: 'venoso', isDanger: true, focus: 'indici infiammatori in sospetta SSI',
        title: 'Infezione Sito Chirurgico (SSI) · Indici Flogosi Alti',
        summary: 'WBC 16.400/µL · PCR 118 mg/L · Procalcitonina 2,4 ng/mL · Hb 12,1 g/dL',
        params: [
          { name: 'Globuli Bianchi (WBC)', measured: '16.400 /µL', range: '4.000 – 10.000 /µL', status: 'high' },
          { name: 'PCR', measured: '118 mg/L', range: '< 5 mg/L', status: 'crit' },
          { name: 'Procalcitonina (PCT)', measured: '2,4 ng/mL', range: '< 0,5 ng/mL', status: 'crit' },
          { name: 'Emoglobina (Hb)', measured: '12,1 g/dL', range: '12,0 – 16,0 g/dL', status: 'ok' }
        ],
        explanation: 'Marcato incremento di WBC, PCR e procalcitonina conferma infezione batterica del sito chirurgico con coinvolgimento sistemico.'
      },
      {
        id: 'c4_ega_sen3', bedIdx: 3, reqType: 'venoso', isDanger: false, focus: 'controllo emocromo e flogosi post-op senologia',
        title: 'Controllo Post-Op Senologia · Stabile',
        summary: 'Hb 12,4 g/dL · WBC 7.100/µL · PCR 4 mg/L · PLT 260.000/µL',
        params: [
          { name: 'Emoglobina (Hb)', measured: '12,4 g/dL', range: '12,0 – 16,0 g/dL', status: 'ok' },
          { name: 'Globuli Bianchi (WBC)', measured: '7.100 /µL', range: '4.000 – 10.000 /µL', status: 'ok' },
          { name: 'PCR', measured: '4 mg/L', range: '< 5 mg/L', status: 'ok' },
          { name: 'Piastrine (PLT)', measured: '260.000 /µL', range: '150.000 – 450.000 /µL', status: 'ok' }
        ],
        explanation: 'Nessun segno di anemia o infezione: decorso post-operatorio regolare.'
      }
    ]
  };

  /* Minigiochi Interattivi dedicati a OGNI reparto di Clinica 4 */
  var WARD_LABS = {
    colon: [
      { id: 'lab_col_1', title: 'Ritaglio Placca Ileostomia (28 mm)', stomaMm: 28, idealSlider: 30, stomaColor: '#ef4444', aspect: 'Roseo/Umido', skin: 'Lieve eritema', q: 'Lo stoma misura 28 mm di diametro. Quale diametro devi ritagliare sulla placca con lo stoma-metro (puoi testarlo con lo slider!)?', opts: ['26 mm (più stretto)', '29–30 mm (+1–2 mm rispetto allo stoma)', '36 mm (+8 mm)', '40 mm (largo fisso)'], ans: 1, explain: 'Il foro deve superare il diametro dello stoma di soli 1–2 mm (29–30 mm): troppo stretto traumatizza la mucosa, troppo largo espone la cute agli enzimi ileali.', tip: 'Stoma-metro = Diametro stoma + 1–2 mm!' },
      { id: 'lab_col_2', title: 'Ispezione Vitalità Stoma (32 mm)', stomaMm: 32, idealSlider: 33, stomaColor: '#4c1d95', aspect: 'Violaceo/Freddo!', skin: 'Edematosa', q: 'Osserva lo stoma sul monitor in 1ª giornata: appare violaceo scuro e freddo al tatto. Quale azione scegli?', opts: ['Applicare crema lenitiva e rivalutare domani', 'Allertare IMMEDIATAMENTE il chirurgo per sospetta ischemia/necrosi stomale', 'Stringere il foro a 30 mm', 'Lavare con alcol denaturato'], ans: 1, explain: 'Lo stoma vitale deve essere roseo/rosso vivo e umido; il colore violaceo/nerastro indica compromissione vascolare.', tip: 'Stoma violaceo/freddo = Emergenza vascolare → Chirurgo SUBITO!' },
      { id: 'lab_col_3', title: 'Stoma Retratto in Piega Cutanea (24 mm)', stomaMm: 24, idealSlider: 25, stomaColor: '#dc2626', aspect: 'Piano/Retratto', skin: 'Ulcerata (DET ↑)', q: 'Lo stoma (24 mm) è retratto sotto il piano cutaneo con infiltrazioni continue. Quale combinazione scegli?', opts: ['Placca piana foro 32 mm', 'Placca convessa (foro 25–26 mm) + anello barriera + detersione con acqua tiepida e sapone neutro', 'Solo garze sterili e cerotto', 'Clorexidina alcolica e placca piana'], ans: 1, explain: 'La convessità aiuta lo stoma retratto a protrudere impedendo il passaggio di feci sotto la placca.', tip: 'Stoma retratto = Placca CONVESSA + Foro +1–2 mm + Tecnica pulita!' }
    ],
    blocco: [
      { id: 'lab_blo_1', title: 'Valutazione Risveglio — TOF 64%', tofPct: 64, tofBars: [100, 82, 71, 64], phase: 'Fine intervento', badge: 'Blocco residuo!', q: 'Il monitor neuromuscolare mostra TOF al 64%. Il paziente muove leggermente gli occhi: puoi estubarlo adesso?', opts: ['Sì, basta che apra gli occhi', 'NO: occorre prima decurarizzare e attendere recupero completo con TOF ≥ 95%', 'Sì, dando un altro bolo di curaro', 'Sì, se la PA è normale'], ans: 1, explain: 'Con TOF < 95% persiste blocco neuromuscolare residuo con alto rischio di ipoventilazione e aspirazione.', tip: 'Estubazione sicura = Decurarizza per primo + TOF ≥ 95%!' },
      { id: 'lab_blo_2', title: 'Monitor Risveglio — TOF 98%', tofPct: 98, tofBars: [100, 99, 98, 98], phase: 'Post-Sugammadex', badge: 'Recupero neuromuscolare', q: 'Dopo antagonizzazione selettiva con Sugammadex, il monitor segna TOF 98%, respiro valido e riflessi presenti. Cosa confermi?', opts: ['Il blocco residuo è ancora grave', 'Il recupero neuromuscolare è completo (≥ 95%): estubazione sicura possibile', 'Serve sempre atropina con Sugammadex', 'Bisogna aspettare 6 ore'], ans: 1, explain: 'Sugammadex incapsula selettivamente rocuronio/vecuronio senza effetti muscarinici; con TOF ≥ 95% e respiro autonomo si può estubare.', tip: 'TOF ≥ 95% + Respiro valido = Estubazione sicura!' },
      { id: 'lab_blo_3', title: 'Sign Out — Discrepanza Conta Garze', tofPct: 96, tofBars: [100, 98, 97, 96], phase: 'Sign Out', badge: 'MANCA 1 GARZA!', q: 'Al termine dell’intervento il conteggio finale segnala 1 garza laparotomica mancante. Sequenza corretta (Racc. Min. n. 2/2008)?', opts: ['Chiudere la ferita e scrivere in cartella', 'Avvisare subito il chirurgo, eseguire riconteggio ad alta voce/ispezione e fare RX in sala operatoria', 'Controllare solo il cestino dei rifiuti', 'Attendere una TC tra 3 giorni'], ans: 1, explain: 'Le garze chirurgiche hanno filo radiopaco al bario proprio per essere rilevate con RX intraoperatoria prima della chiusura.', tip: 'Garza mancante = Avvisa chirurgo → Riconta → RX in sala!' }
    ],
    shock: [
      { id: 'lab_shk_1', title: 'Scelta Accesso in Emorragia Massiva', vitals: [{ l: 'PA', v: '84/48', a: true }, { l: 'FC', v: '136 bpm', a: true }, { l: 'Hb', v: '6,9 g/dL', a: true }], q: 'Osserva il grafico di Poiseuille: quale accesso già in sede garantisce il riempimento volemico/trasfusione più veloce?', opts: ['Agocannula periferica 16G corta (o 14G)', 'Agocannula 22G blu', 'CVC lungo 20 cm bilume', 'PICC'], ans: 0, explain: 'Per la Legge di Poiseuille la portata cresce con raggio⁴ e inversamente alla lunghezza: una 14G/16G corta batte nettamente un CVC lungo.', tip: 'Emergenza emorragica = 14G/16G corta BATTE il CVC!' },
      { id: 'lab_shk_2', title: 'Stadiazione ATLS al Monitor', vitals: [{ l: 'PA', v: '90/55', a: true }, { l: 'FC', v: '132 bpm', a: true }, { l: 'Diuresi', v: '10 ml/h', a: true }, { l: 'Stato', v: 'Confuso', a: true }], q: 'In base ai parametri sul monitor (adulto 70 kg), quale classe ATLS e prima linea riconosci?', opts: ['Classe I — sola osservazione', 'Classe II — soli colloidi', 'Classe III (30–40%) — cristalloidi riscaldati + preparazione emocomponenti', 'Classe IV — nessun fluido'], ans: 2, explain: 'FC > 120, calo PA, oliguria severa e stato confusionale definiscono lo Shock Emorragico di Classe III.', tip: 'FC>120 + PA giù + Confuso + Diuresi 10 ml/h = Classe III!' },
      { id: 'lab_shk_3', title: 'Prevenzione Triade Letale del Trauma', vitals: [{ l: 'TC', v: '34,8 °C', a: true }, { l: 'pH', v: '7,21', a: true }, { l: 'INR', v: '1,9', a: true }], q: 'I tre parametri in allarme sul monitor rappresentano la "Triade Letale" del trauma grave. Quali sono?', opts: ['Ipertensione, febbre, alcalosi', 'Ipotermia, acidosi metabolica e coagulopatia', 'Ipoglicemia, ipernatremia, bradicardia', 'Febbre, leucocitosi, edema'], ans: 1, explain: 'Riscaldare fluidi/paziente, ripristinare la perfusione e correggere la coagulopatia interrompe il circolo vizioso letale.', tip: 'Triade Letale = Ipotermia + Acidosi + Coagulopatia!' }
    ],
    eras: [
      { id: 'lab_era_1', title: 'Calcolo Orari ERAS (Intervento ore 10:00)', opTime: '10:00', badge: 'Calcola liquidi, tricotomia e antibiotico', q: 'L’intervento elettivo è fissato alle 10:00. Quale piano pre-operatorio rispetta la timeline ERAS?', opts: ['Digiuno da mezzanotte + lametta + ATB alle 07:00', 'Liquidi chiari fino alle 08:00 · Clipper · Antibiotico EV alle 09:30', 'Solidi fino alle 09:00 · Lametta', 'Liquidi solo fino alle 04:00'], ans: 1, explain: 'Liquidi chiari/carico glucidico fino a 2h prima (08:00), tricotomia solo con clipper e profilassi EV 30–60 min prima (09:30).', tip: 'ERAS 10:00 → Liquidi 08:00 · Clipper · ATB 09:30!' },
      { id: 'lab_era_2', title: 'Calcolo Orari ERAS (Intervento ore 14:00)', opTime: '14:00', badge: 'Paziente in lista pomeridiana', q: 'Intervento alle 14:00: fino a che ora il paziente può assumere liquidi chiari e quando va somministrata la profilassi antibiotica?', opts: ['Liquidi fino alle 12:00 (-2h) e antibiotico tra le 13:00 e le 13:30 (-30/60 min)', 'Digiuno totale dalla sera prima', 'Liquidi fino alle 13:50 e antibiotico dopo l’intervento', 'Solidi alle 12:00'], ans: 0, explain: 'La regola temporale ERAS è sempre relativa all’ora di incisione: -6h solidi, -2h liquidi chiari, -30/60 min antibiotico EV.', tip: 'Sempre -2h liquidi chiari · -30/60 min profilassi EV!' },
      { id: 'lab_era_3', title: 'Rivalutazione Dolore & Spirometro', opTime: 'Post-Op G1', badge: 'NRS 6/10 · Atelettasia precoce', q: 'In 1ª giornata post-op somministri analgesia multimodale per NRS 6/10. Quando rivaluti NRS e come istruisci allo spirometro?', opts: ['Rivaluti NRS dopo 30–60 min · Spirometro: INSPIRAZIONI lente e profonde', 'Non rivaluti NRS · Spirometro: soffiare forte', 'Rivaluti dopo 12 ore', 'Sospendi la mobilizzazione per 5 giorni'], ans: 0, explain: 'Il dolore va rivalutato 30–60 min dopo terapia; lo spirometro incentivante recluta gli alveoli tramite inspirazione lenta e profonda.', tip: 'Rivaluta NRS a 30–60 min + Spirometro = INSPIRA (non soffiare)!' }
    ],
    orto: [
      { id: 'lab_ort_1', title: 'Check 5 P — Arto Ingessato Critico', signs: [{ l: 'Pain', v: 'NRS 9/10!', a: true }, { l: 'Pallor', v: 'Dita pallide', a: true }, { l: 'Paresthesia', v: 'Formicolii ++', a: true }, { l: 'Refill', v: '4,5 sec', a: true }], q: 'Dolore sproporzionato resistente agli analgesici + pallore + parestesie sotto gesso chiuso. Condotta corretta?', opts: ['Elevare l’arto molto in alto e attendere 6 ore', 'Arto a livello del cuore (NON troppo alto) e chiamare con massima urgenza l’ortopedico per aprire/bivalvare il gesso', 'Applicare un bendaggio ancora più stretto', 'Solo impacco caldo'], ans: 1, explain: 'Elevare eccessivamente l’arto riduce la pressione di perfusione arteriosa aggravando l’ischemia compartimentale.', tip: '5 P positive = Arto a livello cuore + Ortopedico SUBITO!' },
      { id: 'lab_ort_2', title: 'Check Post-Protesi d’Anca', signs: [{ l: 'Protesi', v: 'Anca DX G2' }, { l: 'Polpaccio', v: '+3,5 cm caldo!', a: true }, { l: 'Dolore', v: 'Tensione locale', a: true }, { l: 'SpO₂', v: '97% AA' }], q: 'Il polpaccio destro appare gonfio, caldo e dolente. Quale manovra è ASSOLUTAMENTE VIETATA?', opts: ['Misurare la circonferenza', 'Massaggiare il polpaccio (rischio distacco trombo ed embolia polmonare!)', 'Tenere il paziente a riposo', 'Avvisare subito il medico'], ans: 1, explain: 'Nella sospetta TVP massaggiare l’arto può mobilizzare il trombo causando una TEP fatale.', tip: 'Sospetta TVP = MAI massaggiare + Riposo + Medico!' },
      { id: 'lab_ort_3', title: 'Dimissione Recovery Room (3+3+3)', signs: [{ l: 'Aldrete', v: '10 / 10' }, { l: 'Stabilità PV', v: '35 minuti' }, { l: 'NRS', v: '2 / 10' }, { l: 'TC', v: '36,5 °C' }], q: 'I parametri sono stabili da 35 minuti con Aldrete 10/10, normotermia e dolore controllato. Soddisfa i criteri di dimissione?', opts: ['Sì: Aldrete ≥ 9/10 e PV stabili ≥ 30 minuti (regola 3+3+3)', 'No: servono almeno 6 ore fisse', 'No: servono almeno 2 ore di ipotermia', 'Non esistono criteri in Recovery'], ans: 0, explain: 'Aldrete modificata ≥ 9/10 e parametri vitali stabili da almeno 30 minuti confermano dimissibilità sicura in reparto.', tip: 'Recovery Room = Aldrete ≥ 9/10 + PV stabili ≥ 30 min!' }
    ],
    seno: [
      { id: 'lab_sen_1', title: 'Arto Protetto Post-Mastectomia DX', opSide: 'DX', wound: 'Pulita/Asciutta', drain: 'Redon 35 ml · Vuoto OK', temp: '36,6 °C', q: 'La paziente ha subito mastectomia DESTRA con svuotamento ascellare. Dove posizioni il bracciale PA e fai il prelievo?', opts: ['Entrambi sull’arto destro', 'Esclusivamente sull’arto SINISTRO (controlaterale)', 'Prelievo a destra e PA a sinistra', 'Su entrambi indifferentemente'], ans: 1, explain: 'Compressioni e venipunture sul lato con dissezione ascellare scatenano linfedema cronico.', tip: 'Svuotamento ascellare = MAI PA né prelievi sul lato operato!' },
      { id: 'lab_sen_2', title: 'Ispezione Ferita G4 — Eritema & Pus', opSide: 'SX', wound: 'Eritema caldo + Pus!', drain: 'Rimosso', temp: '38,2 °C', q: 'Ferita chirurgica arrossata, calda, dolente con secrezione purulenta e febbre 38,2°C. Come la classifichi e come detergi una ferita chiusa?', opts: ['Semplice sieroma · Detersione dall’esterno verso il centro', 'Sospetta Infezione del Sito Chirurgico (SSI) · Detersione in asepsi dal centro (più pulito) verso l’esterno', 'Normale cicatrizzazione', 'Eviscerazione'], ans: 1, explain: 'Eritema, calore, dolore pulsante, pus e febbre identificano SSI; in asepsi si procede sempre dalla zona più pulita verso quella meno pulita.', tip: 'SSI = Eritema+Calore+Pus · Medicazione dal CENTRO verso l’ESTERNO!' },
      { id: 'lab_sen_3', title: 'Allarme Drenaggio Redon — Perdita Vuoto', opSide: 'DX', wound: 'Lieve gonfiore', drain: 'SOFFIETTO ESPANSO!', temp: '36,7 °C', q: 'Il drenaggio aspirativo chiuso Redon ha perso il vuoto e non drena più. Qual è l’intervento corretto?', opts: ['Iniettare aria nel tubo', 'Verificare connessioni del circuito, svuotare in asepsi se pieno e ripristinare la pressione negativa (segnalando se persiste perdita d’aria)', 'Tagliare il tubo', 'Lasciarlo senza vuoto per giorni'], ans: 1, explain: 'Un drenaggio chiuso senza vuoto favorisce l’accumulo di sangue/siero (ematoma/sieroma) nei tessuti.', tip: 'Redon senza vuoto = Controlla circuito + Ripristina aspirazione in asepsi!' }
    ]
  };

  var URGENCY_DEBRIEF_DETAILS = {
    col_3: 'Uno stoma vitale è roseo/rosso vivo e umido. Se appare violaceo, scuro o freddo siamo davanti a ischemia/necrosi: va avvisato immediatamente il chirurgo.',
    col_5: 'Un’ileostomia ad alta portata (>1500 ml/die) provoca rapida disidratazione e perdita di Na⁺/K⁺ con rischio di IRA prerenale.',
    col_6: 'Febbre, tachicardia, addome dolente e drenaggio torbido/fecaloide sono segni tipici di deiscenza anastomotica: emergenza chirurgica.',
    blo_1: 'La fuoriuscita di liquido limpido dall’ago di Tuohy indica puntura durale accidentale (liquor): fermarsi e rimuovere subito tutto.',
    blo_2: 'Prima di estubare occorre sempre decurarizzare per primo e verificare TOF ≥ 95%.',
    blo_5: 'L’ipertermia maligna si manifesta precocemente con rapido aumento di EtCO₂ e rigidità: sospendi gli agenti trigger e prepara Dantrolene EV.',
    blo_6: 'La depressione respiratoria da oppioidi (bradipnea + miosi) si tratta con supporto respiratorio e Naloxone (non Flumazenil).',
    shk_1: 'FC > 120, PA giù, confusione e diuresi 10 ml/h = Shock Classe III ATLS: cristalloidi in prima linea preparando emocomponenti.',
    shk_3: 'Nella TEP iniziale la tachipnea riflessa lava via CO₂: EGA tipico = ipossiemia + ipocapnia + alcalosi respiratoria.',
    shk_5: 'Alla comparsa di febbre, brividi, lombalgia o ipotensione in trasfusione si INTERROMPE IMMEDIATAMENTE la sacca mantenendo la vena con fisiologica su nuovo deflussore.',
    shk_6: 'Silenzio respiratorio unilaterale + turgore giugulare + shock = pneumotorace iperteso: emergenza da decompressione immediata.',
    shk_8: 'Nello shock anafilattico il farmaco salvavita di prima scelta è l’Adrenalina, dopo aver interrotto subito il farmaco sospetto.',
    sen_2: 'In caso di eviscerazione: semi-Fowler, teli sterili bagnati di fisiologica tiepida (MAI reinserire!) e chirurgo subito.'
  };

  window.TIROCINIO.registerSubject({
    id: 'clinica4',
    active: true,
    year: 2,
    saveKey: 'nurse_quest_v2_clean',
    title: 'Infermieristica Clinica 4',
    icon: '🩺',
    topics: 'Area chirurgica: 6 reparti con Minigioco Lab dedicato, Missioni Esami/EGA con confronto range, 72 domande senza ripetizioni & 36 urgenze reali.',
    exteriorTitle: 'OSPEDALE CLINICA 4',
    startRoom: 'esterno',
    hallRoom: 'hall',
    bossRoom: 'boss',
    lodeRoom: 'approfondimenti',
    defaultSheetId: 'numeri',
    hasLode: true,
    hasEga: true,
    hasEcgLab: false,
    guideHtml:
      '<p style="margin-top:0;">Benvenuto in <strong>Infermieristica Clinica 4</strong>! Ecco i 6 reparti specialistici collegati a questa Hall:</p>' +
      '<ul><li><strong>Sinistra:</strong> Colon-Retto (Stoma Lab), Shock Room (Shock Lab), Ortopedia (Orto Lab)</li>' +
      '<li><strong>Destra:</strong> Blocco Operatorio (Sala Lab), Percorso ERAS (ERAS Lab), Senologia (Ferite Lab)</li>' +
      '<li><strong>In basso a destra:</strong> Sala Approfondimenti ★ (30 e Lode)</li>' +
      '<li><strong>In alto:</strong> Studio del Boss Clinico (Esame Finale)</li></ul>' +
      '<p>In ogni reparto troverai <strong>10 domande uniche</strong>, <strong>6 urgenze reali</strong>, un <strong>Minigioco Lab dedicato</strong> e l’<strong>Analizzatore EGA/Esami</strong> con confronto diretto tra valori misurati e range normali!</p>',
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
    wardEgaCases: WARD_EGA_CASES,
    wardLabs: WARD_LABS
  });
})();

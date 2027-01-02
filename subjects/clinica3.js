(function () {
  'use strict';

  var TILE = 32;

  var QUESTIONS = {
    /* ================= 1. STROKE UNIT & ICTUS (10) ================= */
    c3_n1: { id: 'c3_n1', area: 'Stroke Unit', q: 'Entro quante ore dall’esordio dell’ictus ischemico è indicata la trombolisi sistemica con r-tPA?', opts: ['1 ora', '4,5 ore', '12 ore', '24 ore'], ans: 1, hint: 'Linee guida ISA-AII / SPREAD.', rat: 'Oltre le 4,5h aumenta significativamente il rischio di trasformazione emorragica.', reg: 'Dosaggio 0,9 mg/kg (max 90 mg): 10% in bolo EV, resto in infusione di 1 ora.', tip: 'r-tPA ictus ischemico ≤ 4,5 ore!' },
    c3_n2: { id: 'c3_n2', area: 'Stroke Unit', q: 'Quali parametri monitora il protocollo infermieristico FeSS nelle prime 72 ore in Stroke Unit?', opts: ['PA, INR, Creatinina', 'Febbre (>37,5°C), Glicemia e Deglutizione (Swallow-test)', 'Peso, albumina e sodio', 'TOF e scala NRS'], ans: 1, hint: 'Fever, Sugar, Swallowing.', rat: 'Il trial QASC ha dimostrato riduzione di mortalità e disabilità gestendo attivamente febbre, iperglicemia e disfagia.', reg: 'Eseguire swallow-test validato prima di somministrare qualsiasi cibo, liquido o farmaco orale.', tip: 'FeSS = Febbre · Glicemia · Deglutizione!' },
    c3_n3: { id: 'c3_n3', area: 'Stroke Unit', q: 'Paziente ricoverato per ictus acuto chiede un bicchiere d’acqua prima che sia stato eseguito lo screening della deglutizione. Cosa fai?', opts: ['Gli dai acqua naturale con cannuccia', 'Mantieni il digiuno assoluto per bocca (NPO) fino al completamento dello swallow-test validato', 'Gli dai acqua frizzante a sorsi grandi', 'Gli fai prendere solo le compresse con poca acqua'], ans: 1, hint: 'La disfagia silente post-ictus è ad altissimo rischio ab ingestis.', rat: 'Anche piccoli sorsi d’acqua possono causare aspirazione silente e polmonite ab ingestis.', reg: 'Mantenere NPO (inclusi farmaci orali) fino a screening deglutitorio positivo.', tip: 'Ictus acuto = NPO assoluto finché non supera lo SWALLOW-TEST!' },
    c3_n4: { id: 'c3_n4', area: 'Stroke Unit', q: 'In un paziente con ictus ischemico ed edema cerebrale perilesionale, quale inclinazione della testata del letto favorisce il drenaggio venoso riducendo la PIC?', opts: ['0° completamente piatto', '25–30° con capo in asse neutro (evitando rotazioni/flessioni del collo)', 'Trendelenburg -15°', '90° rigido'], ans: 1, hint: 'Favorisce il deflusso giugulare senza compromettere la perfusione cerebrale.', rat: 'Sollevare la testata a 25–30° mantenendo il collo allineato riduce la pressione intracranica.', reg: 'Evitare compressioni giugulari, tosse, stipsi e ipossiemia.', tip: 'Edema cerebrale / PIC = Testa letto 25–30° + Collo in asse!' },
    c3_n5: { id: 'c3_n5', area: 'Stroke Unit', q: 'Durante l’infusione di trombolisi EV con r-tPA il paziente sviluppa improvvisamente cefalea violenta, vomito, peggioramento neurologico e picco ipertensivo. Cosa fai IMMEDIATAMENTE?', opts: ['Continui l’infusione fino al termine della sacca', 'Interrompi SUBITO l’infusione di r-tPA, allerti immediatamente il neurologo e prepari per TC encefalo urgente', 'Somministri solo paracetamolo orale', 'Metti il paziente seduto e aspetti 30 minuti'], ans: 1, hint: 'È il quadro classico della trasformazione emorragica cerebrale!', rat: 'Cefalea acuta e deterioramento neurologico durante r-tPA indicano probabile emorragia intracranica.', reg: 'Stop immediato r-tPA, rileva PV/GCS/pupille, chiama medico e TC encefalo urgente.', tip: 'Peggioramento durante r-tPA = STOP INFUSIONE + Neurologo + TC urgente!' },
    c3_n6: { id: 'c3_n6', area: 'Stroke Unit', q: 'Quale soglia pressoria deve essere raggiunta PRIMA di iniziare la trombolisi EV con r-tPA nell’ictus ischemico?', opts: ['PA < 185/110 mmHg (e mantenuta < 180/105 durante/dopo)', 'PA < 110/70 mmHg', 'PA < 240/140 mmHg', 'La PA non va controllata prima della trombolisi'], ans: 0, hint: 'Pressione troppo alta fa sanguinare; troppo bassa riduce la penombra ischemica.', rat: 'Valori ≥ 185/110 mmHg aumentano drasticamente il rischio di emorragia cerebrale post-r-tPA.', reg: 'Monitorare la PA ogni 15 minuti nelle prime 2 ore di trombolisi.', tip: 'Pre-r-tPA = PA < 185/110 mmHg (poi < 180/105)!' },
    c3_n7: { id: 'c3_n7', area: 'Stroke Unit', q: 'Paziente con ictus dell’emisfero destro presenta eminegligenza spaziale sinistra (neglect) ed emiplegia sinistra. Quale intervento infermieristico è corretto?', opts: ['Posizionare il comodino sempre a sinistra senza mai richiamare la sua attenzione', 'Avvicinarsi inizialmente dal lato integro per comunicare in sicurezza, poi stimolare gradualmente l’esplorazione del lato sinistro proteggendo l’arto plegico', 'Tirare il paziente dal braccio emiplegico per sollevarlo', 'Evitare qualsiasi contatto visivo'], ans: 1, hint: 'Non traumatizzare mai la spalla plegica (rischio sublussazione) e rieduca il neglect.', rat: 'Il paziente con neglect ignora lo spazio controlesionale; la spalla plegica è a rischio di sublussazione dolorosa.', reg: 'Sostenere sempre l’arto plegico nei trasferimenti e usare cuscini/archetto anti-equino.', tip: 'Emiplegia + Neglect = Proteggi spalla plegica + Stimola gradualmente il lato trascurato!' },
    c3_n8: { id: 'c3_n8', area: 'Stroke Unit', q: 'In un paziente con ictus in Stroke Unit, compare anisocoria improvvisa (una pupilla midriatica non reagente) con calo rapido del GCS da 14 a 8. Cosa indica?', opts: ['Semplice sonnolenza post-prandiale', 'Possibile erniazione cerebrale da ipertensione endocranica: emergenza neurologica immediata', 'Effetto normale della terapia antiaggregante', 'Ipoglicemia lieve'], ans: 1, hint: 'Compressione del III nervo cranico (oculomotore) e tronco encefalico.', rat: 'Anisocoria + calo rapido della coscienza segnalano rapido aumento della PIC / erniazione.', reg: 'Allertare immediatamente neurologo/rianimatore, garantire vie aeree, O₂ e preparare osmoterapia/TC.', tip: 'Anisocoria acuta + Calo GCS = ALLARME PIC / ERNIAZIONE!' },
    c3_n9: { id: 'c3_n9', area: 'Stroke Unit', q: 'Perché nell’ictus ischemico acuto (non candidato a trombolisi) NON si riduce bruscamente una PA di 175/95 mmHg?', opts: ['Perché i farmaci antipertensivi non funzionano', 'Per preservare la pressione di perfusione cerebrale nella zona di "penombra ischemica" autoregolazione-dipendente', 'Perché l’ipertensione guarisce l’ictus', 'Solo per risparmiare farmaci'], ans: 1, hint: 'La zona attorno al core ischemico sopravvive grazie al flusso collaterale.', rat: 'Un calo pressorio rapido riduce il flusso nella penombra trasformandola in necrosi irreversibile.', reg: 'Abbassare la PA solo se > 220/120 mmHg (o se candidato a r-tPA / dissezione / EPA).', tip: 'Ictus ischemico no r-tPA = NO cali bruschi di PA (proteggi la penombra!).' },
    c3_n10: { id: 'c3_n10', area: 'Stroke Unit', q: 'Quale presidio posturale previene la retrazione del tendine d’Achille (piede equino) nel paziente allettato con emiplegia post-ictus?', opts: ['Lasciare le coperte pesanti strette sulle dita dei piedi', 'Archetto alza-coperte e posizionamento corretto della caviglia a 90° con supporto plantare/allineamento posturale', 'Ghiaccio continuo sul polpaccio', 'Nessun presidio serve'], ans: 1, hint: 'Il peso delle lenzuola spinge il piede verso il basso.', rat: 'Il peso delle coperte accentua la flessione plantare determinando piede equino invalidante.', reg: 'Usare archetto alza-coperte, cambiare postura ogni 2 ore e collaborare con il fisioterapista.', tip: 'Prevenzione piede equino = Archetto alza-coperte + Caviglia a 90°!' },

    /* ================= 2. DIABETOLOGIA & PIEDE DIABETICO (10) ================= */
    c3_d1: { id: 'c3_d1', area: 'Diabetologia', q: 'Quale tipologia di insulina può essere somministrata per via endovenosa (EV)?', opts: ['Glargine (Lantus)', 'Solo insulina rapida (regolare) o ultrarapida', 'NPH intermedia', 'Qualsiasi penna premiscelata'], ans: 1, hint: 'Mai basali, lente o torbide in vena.', rat: 'Solo le insuline rapide/ultrarapide limpide hanno farmacocinetica controllabile e sicurezza EV.', reg: 'Usare pompa dedicata e controllo HGT orario.', tip: 'Insulina EV = SOLO rapida o ultrarapida!' },
    c3_d2: { id: 'c3_d2', area: 'Diabetologia', q: 'Paziente diabetico vigile e cosciente presenta sudorazione, tremori e HGT 52 mg/dL. Correzione orale iniziale?', opts: ['15 g di zuccheri semplici (es. 3 bustine di zucchero o 125 ml succo), poi rivalutare HGT dopo 15 minuti', 'Insulina rapida SC', 'Solo acqua naturale', 'Un piatto di verdure fibrose'], ans: 0, hint: 'Regola del 15.', rat: 'Gli zuccheri semplici vengono assorbiti rapidamente; i grassi/fibre rallentano la risalita glicemica.', reg: 'Dopo risalita > 70 mg/dL offrire carboidrati complessi se il pasto è lontano.', tip: 'Ipoglicemia vigile = Regola del 15 (15 g zuccheri → ricontrolla a 15 min)!' },
    c3_d3: { id: 'c3_d3', area: 'Diabetologia', q: 'Paziente diabetico viene trovato soporoso/incosciente con HGT 38 mg/dL e accesso venoso periferico già funzionante. Cosa fai SUBITO?', opts: ['Forzare succo di frutta per bocca', 'MAI somministrare liquidi per bocca: infondere glucosio EV ipertonico (es. glucosata 33%/20% su prescrizione) o glucagone IM/nasale se senza accesso', 'Aspettare che si svegli da solo', 'Somministrare insulina basale'], ans: 1, hint: 'Nel paziente incosciente la via orale causa aspirazione!', rat: 'L’ipoglicemia severa con alterazione della coscienza è un’emergenza neurologica (rischio coma/convulsioni).', reg: 'Proteggere le vie aeree, correggere EV con glucosio o glucagone IM e rivalutare HGT dopo 10–15 min.', tip: 'Ipoglicemia incosciente = MAI per bocca → Glucosio EV (o Glucagone IM)!' },
    c3_d4: { id: 'c3_d4', area: 'Diabetologia', q: 'Paziente con DM1 in chetoacidosi diabetica (DKA): glicemia 440 mg/dL, pH 7,18, respiro di Kussmaul e K⁺ 3,2 mEq/L. Quale attenzione critica richiede l’infusione di insulina EV?', opts: ['Infondere insulina a bolo alto ignorando il potassio', 'L’insulina sposta il K⁺ dentro le cellule causando ipokaliemia grave/aritmie: reintegrare potassio su prescrizione PRIMA o insieme all’insulina monitorando ECG ed elettroliti', 'Non idratare mai il paziente', 'Sospendere il monitoraggio HGT'], ans: 1, hint: 'L’insulina abbassa sia la glicemia sia la kaliemia!', rat: 'In DKA il patrimonio corporeo di potassio è depleto; iniziare insulina con K⁺ < 3,3 mEq/L può causare arresto cardiaco.', reg: 'Idratazione con fisiologica, correzione K⁺, poi insulina EV in pompa e monitoraggio orario di HGT/EGA/K⁺.', tip: 'DKA + Insulina EV = Controlla SEMPRE il Potassio (K⁺ scende con l’insulina!)!' },
    c3_d5: { id: 'c3_d5', area: 'Diabetologia', q: 'Quale caratteristica distingue il piede diabetico neuropatico dal piede diabetico ischemico?', opts: ['Neuropatico: caldo, polsi presenti, sensibilità ridotta/assente, ulcere plantari indolori; Ischemico: freddo, pallido/cianotico, polsi ridotti/assenti, dolore a riposo', 'Sono clinicamente identici', 'Il piede ischemico è sempre caldo con polsi ampi', 'Il piede neuropatico ha sempre dolore lancinante'], ans: 0, hint: 'Neuropatia = nervi (caldo ma insensibile); Ischemia = arterie (freddo e dolente).', rat: 'Distinguere la componente vascolare è vitale perché il piede ischemico richiede valutazione rivascolarizzante urgente e mai calore locale.', reg: 'Palpare sempre i polsi pedidi/tibiali, valutare calore, cute e test monofilamento.', tip: 'Neuropatico = Caldo/Insensibile · Ischemico = Freddo/Dolente/No polsi!' },
    c3_d6: { id: 'c3_d6', area: 'Diabetologia', q: 'Quale errore grave deve evitare un paziente con piede diabetico (neuropatico o ischemico) nella cura quotidiana a domicilio?', opts: ['Ispezionare ogni giorno i piedi con uno specchio', 'Camminare scalzo, usare borse dell’acqua calda/termofori o tagliare calli con lamette', 'Usare calze senza cuciture e scarpe comode', 'Asciugare bene tra le dita tamponando'], ans: 1, hint: 'La ridotta sensibilità espone a ustioni e microtraumi inavvertiti.', rat: 'Ustioni da fonti di calore e tagli da lamette scatenano ulcere infette ad alto rischio di amputazione.', reg: 'Acqua tiepida (testata col gomito/termometro), asciugatura tra le dita, mai scalzi, mai callifughi/lamette.', tip: 'Piede diabetico = MAI scalzi, MAI fonti di calore dirette, MAI lamette!' },
    c3_d7: { id: 'c3_d7', area: 'Diabetologia', q: 'Perché è fondamentale educare il paziente diabetico alla rotazione sistematica dei siti di iniezione dell’insulina sottocutanea?', opts: ['Solo per estetica', 'Previene le lipodistrofie (lipoipertrofia), che causano assorbimento erratico dell’insulina e oscillazioni glicemiche imprevedibili', 'Per far durare di più l’ago riutilizzandolo', 'Per aumentare il dolore'], ans: 1, hint: 'I noduli sottocutanei intrappolano l’insulina.', rat: 'Iniettare in aree lipoipertrofiche altera l’assorbimento causando iperglicemie o ipoglicemie improvvise.', reg: 'Ruotare le zone (addome, cosce, braccia, glutei) distanziando almeno 1–2 cm e cambiare ago a ogni iniezione.', tip: 'Rotazione siti insulina = Previene LIPODISTROFIE + Ago nuovo ogni volta!' },
    c3_d8: { id: 'c3_d8', area: 'Diabetologia', q: 'Paziente anziano con DM2 si presenta gravemente disidratato, confuso, con glicemia 780 mg/dL, osmolarità 345 mOsm/L e chetoni assenti/minimi. Quale emergenza sospetti?', opts: ['Ipoglicemia reattiva', 'Sindrome Iperosmolare Iperglicemica (HHS): priorità a reidratazione EV graduale, elettroliti e insulina EV a basse dosi', 'Chetoacidosi pura da DM1', 'Crisi vagale'], ans: 1, hint: 'Tipica del DM2 anziano: glicemia altissima (>600), disidratazione severa, no chetosi marcata.', rat: 'La severa diuresi osmotica provoca deficit idrico massivo (fino a 8–10 L) e rischio tromboembolico.', reg: 'Reidratazione EV controllata, monitoraggio Na⁺/K⁺/osmolarità e stato neurologico.', tip: 'DM2 anziano + Glicemia >600 + Disidratazione grave + No chetoni = HHS!' },
    c3_d9: { id: 'c3_d9', area: 'Diabetologia', q: 'Qual è la modalità corretta di conservazione delle penne di insulina non ancora aperte rispetto a quella attualmente in uso?', opts: ['Tutte in freezer a -18°C', 'Scorte integre in frigorifero (2–8°C, mai congelate); penna in uso a temperatura ambiente (<25–30°C) per max ~28 giorni lontano da calore/luce', 'Tutte al sole sul davanzale', 'La penna in uso va sempre bollita'], ans: 1, hint: 'L’insulina fredda brucia e il congelamento la inattiva.', rat: 'Il congelamento denatura la proteina insulinica; iniettare insulina fredda aumenta dolore e irritazione locale.', reg: 'Annotare data di apertura della penna e verificarne l’aspetto prima dell’uso.', tip: 'Insulina = Scorte in frigo 2–8°C · Penna in uso a T° ambiente (max ~28 gg)!' },
    c3_d10: { id: 'c3_d10', area: 'Diabetologia', q: 'Quali valori di laboratorio confermano la diagnosi di diabete mellito (in assenza di sintomi acuti, confermati)?', opts: ['Glicemia a digiuno ≥ 126 mg/dL oppure HbA1c ≥ 6,5%', 'Glicemia a digiuno ≥ 90 mg/dL', 'HbA1c ≥ 4,5%', 'Solo la glicosuria nelle urine'], ans: 0, hint: 'Ricorda 126 e 6,5%.', rat: 'Glicemia a digiuno ≥ 126 mg/dL, HbA1c ≥ 6,5% o glicemia random ≥ 200 mg/dL con sintomi classici definiscono la diagnosi.', reg: 'L’HbA1c riflette il compenso glicemico medio degli ultimi 2–3 mesi.', tip: 'Diagnosi Diabete = Digiuno ≥ 126 mg/dL · HbA1c ≥ 6,5%!' },

    /* ================= 3. NEFROLOGIA & DIALISI (10) ================= */
    c3_r1: { id: 'c3_r1', area: 'Nefrologia', q: 'Quale alterazione elettrolitica provoca onde T alte e appuntite ("a tenda") all’ECG con rischio di arresto cardiaco?', opts: ['Iponatriemia', 'Iperkaliemia (K⁺ > 5,0 mEq/L)', 'Ipocalcemia', 'Ipernatriemia'], ans: 1, hint: 'Il potassio elevato destabilizza la membrana miocardica.', rat: 'L’iperkaliemia severa evolve da onde T appuntite a QRS largo, fibrillazione ventricolare e asistolia.', reg: 'Monitoraggio ECG continuo e terapia d’urgenza prescritta.', tip: 'Onde T alte e appuntite = IPERKALIEMIA (K⁺ > 5,0)!' },
    c3_r2: { id: 'c3_r2', area: 'Nefrologia', q: 'Quando vanno assunte le vitamine idrosolubili B e C nel paziente in emodialisi cronica?', opts: ['Prima della seduta dialitica', 'Dopo il trattamento dialitico', 'Mai nei pazienti nefropatici', 'Solo in bolo intra-arterioso'], ans: 1, hint: 'Il filtro dialitico elimina le molecole idrosolubili.', rat: 'Assumerle prima della seduta ne provoca la rimozione attraverso la membrana del dializzatore.', reg: 'Educare il paziente all’orario corretto della terapia post-dialisi.', tip: 'Vitamine B e C in emodialisi = SEMPRE DOPO la seduta!' },
    c3_r3: { id: 'c3_r3', area: 'Nefrologia', q: 'Paziente portatore di Fistola Artero-Venosa (FAV) al braccio sinistro per emodialisi. Quale precauzione infermieristica è ASSOLUTA?', opts: ['Rilevare PA e fare prelievi sul braccio della FAV', 'MAI rilevare PA, posizionare lacci emostatici, fare prelievi o accessi venosi sul braccio della FAV; controllare quotidianamente fremito ("thrill") e soffio', 'Stringere una fascia elastica sopra la FAV', 'Non controllare mai il fremito'], ans: 1, hint: 'La FAV è la "linea vitale" del paziente dializzato!', rat: 'Compressioni e venipunture provocano trombosi della FAV rendendo impossibile la dialisi.', reg: 'Verificare thrill alla palpazione e apporre braccialetto/avviso di precauzione sull’arto.', tip: 'Braccio FAV = MAI PA, MAI prelievi, MAI lacci + Controlla THRILL!' },
    c3_r4: { id: 'c3_r4', area: 'Nefrologia', q: 'Paziente con IRA e K⁺ 6,7 mEq/L presenta onde T appuntite e QRS in allargamento al monitor. Quale farmaco stabilizza IMMEDIATAMENTE la membrana cardiaca (senza abbassare il K⁺)?', opts: ['Calcio gluconato EV (cardioprotezione immediata), seguito da insulina + glucosio / salbutamolo per spostare il K⁺ nelle cellule', 'Potassio cloruro EV', 'Solo dieta povera di sodio', 'Paracetamolo orale'], ans: 0, hint: 'Prima proteggi il cuore in 1–3 minuti, poi sposti ed elimini il potassio.', rat: 'Il calcio gluconato EV antagonizza in pochi minuti la tossicità miocardica dell’iperkaliemia prevenendo FV/asistolia.', reg: 'Monitor ECG continuo, calcio gluconato lento EV, poi insulina+destrosio (controllo HGT!) e resine/dialisi.', tip: 'Iperkaliemia con alterazioni ECG = CALCIO GLUCONATO EV subito per proteggere il cuore!' },
    c3_r5: { id: 'c3_r5', area: 'Nefrologia', q: 'Durante cambio sacca di dialisi peritoneale (CAPD), il paziente presenta dolore addominale diffuso, febbre 38.3°C e liquido di scarico torbido. Cosa sospetti?', opts: ['Normale drenaggio', 'Peritonite da dialisi peritoneale: raccogliere campione del liquido per conta cellulare/coltura in asepsi e avvisare subito il nefrologo', 'Ipotensione ortostatica', 'Semplice stipsi'], ans: 1, hint: 'Liquido peritoneale torbido = segno cardine di infezione!', rat: 'La peritonite è la complicanza più grave della dialisi peritoneale e richiede terapia antibiotica intraperitoneale precoce.', reg: 'Conservare la sacca di scarico, eseguire prelievo sterile per esame colturale e rilevare PV.', tip: 'Dialisi peritoneale + Liquido torbido + Dolore = PERITONITE!' },
    c3_r6: { id: 'c3_r6', area: 'Nefrologia', q: 'Durante una seduta di emodialisi il paziente diventa improvvisamente pallido, sudato, accusa crampi e PA cala a 82/48 mmHg (ipotensione intradialitica). Qual è l’intervento immediato?', opts: ['Aumentare l’ultrafiltrazione al massimo', 'Ridurre/azzerare l’ultrafiltrazione, posizionare supino/lieve Trendelenburg, somministrare bolo di fisiologica secondo protocollo e avvisare il medico', 'Scollegare i tubi lasciandoli aperti', 'Far alzare il paziente in piedi'], ans: 1, hint: 'La rimozione troppo rapida di liquidi svuota il compartimento intravascolare.', rat: 'L’ipovolemia relativa da ultrafiltrazione rapida provoca ipoperfusione cerebrale e cardiaca.', reg: 'Stop UF, posizione supina, fisiologica EV/circuito, O₂ e controllo frequente PA/FC.', tip: 'Ipotensione intradialitica = STOP ultrafiltrazione + Supino + Fisiologica!' },
    c3_r7: { id: 'c3_r7', area: 'Nefrologia', q: 'Al termine della prima seduta di emodialisi intensiva, un paziente gravemente uremico sviluppa cefalea intensa, nausea, agitazione, confusione e tremori. Cosa sospetti?', opts: ['Sindrome da squilibrio dialitico (edema cerebrale da rapida caduta dell’urea plasmatica)', 'Allergia alle vitamine', 'Ipoglicemia da insulina basale', 'Normale stanchezza benigna'], ans: 0, hint: 'L’urea scende velocemente nel sangue ma resta più alta nel cervello richiamando acqua!', rat: 'Il gradiente osmotico tra plasma e parenchima cerebrale causa spostamento d’acqua e edema cerebrale.', reg: 'Rallentare/interrompere la seduta, avvisare subito il medico e monitorare stato neurologico.', tip: 'Prima dialisi + Cefalea + Confusione = SINDROME DA SQUILIBRIO DIALITICO!' },
    c3_r8: { id: 'c3_r8', area: 'Nefrologia', q: 'Nel paziente con IRC in terapia con chelanti del fosforo (es. sevelamer, carbonato di calcio), quando vanno assunti i farmaci per essere efficaci?', opts: ['Lontano dai pasti, a stomaco vuoto la notte', 'Durante o immediatamente ai pasti, così da legare il fosforo alimentare nell’intestino', 'Solo una volta al mese', 'Solo per via endovenosa'], ans: 1, hint: 'Devono incontrare il cibo nello stomaco/intestino!', rat: 'I chelanti legano i fosfati contenuti negli alimenti impedendone l’assorbimento intestinale.', reg: 'Verificare l’aderenza ai pasti e controllare fosforemia, calcemia e PTH.', tip: 'Chelanti del fosforo = AI PASTI per legare il fosforo del cibo!' },
    c3_r9: { id: 'c3_r9', area: 'Nefrologia', q: 'In un paziente con insufficienza renale cronica anurico in emodialisi, quale indicazione riguarda l’apporto idrico giornaliero e il controllo del peso?', opts: ['Bere almeno 3 litri al giorno', 'Restrizione idrica (~800–1000 ml/die o diuresi residua + 500 ml) e controllo quotidiano del peso per limitare l’incremento interdialitico', 'Non pesarsi mai', 'Bere solo succhi ricchi di potassio'], ans: 1, hint: 'I liquidi non eliminati causano edema polmonare acuto e ipertensione.', rat: 'Un eccessivo aumento di peso tra una dialisi e l’altra sovraccarica il circolo causando EPA.', reg: 'Calcolare tutti i liquidi (incluse zuppe/gelati) e monitorare peso secco.', tip: 'Anurico in dialisi = Restrizione idrica (~1000 ml/die) + Controllo peso quotidiano!' },
    c3_r10: { id: 'c3_r10', area: 'Nefrologia', q: 'Alla palpazione di controllo della FAV di un paziente ricoverato NON percepisci più il caratteristico fremito ("thrill") né il soffio all’auscultazione. Cosa fai?', opts: ['Aspetti la prossima seduta tra 3 giorni', 'Avvisi IMMEDIATAMENTE il nefrologo/chirurgo vascolare: sospetta trombosi acuta della FAV', 'Provi a schiacciarla con forza', 'Esegui un prelievo sopra la fistola'], ans: 1, hint: 'L’assenza di thrill indica flusso interrotto!', rat: 'La trombosi della FAV è un’urgenza vascolare: l’intervento precoce può salvare l’accesso dialitico.', reg: 'Controllare thrill a ogni turno e segnalare immediatamente ogni sua attenuazione o scomparsa.', tip: 'FAV senza THRILL = SOSPETTA TROMBOSI → Avvisa subito il medico!' },

    /* ================= 4. EPATOLOGIA & PANCREATITE (10) ================= */
    c3_e1: { id: 'c3_e1', area: 'Epatologia', q: 'Qual è l’obiettivo clinico della terapia con lattulosio nell’encefalopatia porto-sistemica del cirrotico?', opts: ['Indurre stipsi', 'Ottenere 2–3 evacuazioni/die di feci morbide per ridurre l’ammonio (NH₃)', 'Causare 10 scariche liquide disidratanti', 'Nessun effetto sull’alvo'], ans: 1, hint: 'Acidifica il colon intrappolando l’ammonio.', rat: 'Il lattulosio trasforma NH₃ in NH₄⁺ non assorbibile e ne favorisce l’eliminazione fecale.', reg: 'Monitorare numero/consistenza scariche, stato cognitivo, flapping tremor ed elettroliti.', tip: 'Lattulosio in encefalopatia = Target 2–3 scariche morbide/die!' },
    c3_e2: { id: 'c3_e2', area: 'Pancreatite', q: 'Qual è la caratteristica tipica del dolore nella pancreatite acuta?', opts: ['Localizzato in fossa iliaca destra', 'Dolore epigastrico intenso "a sbarra" con irradiazione dorsale (a cintura), alleviato flettendo il tronco in avanti', 'Assente nella maggior parte dei casi', 'Solo dolore alla spalla destra'], ans: 1, hint: 'Il pancreas è un organo retroperitoneale.', rat: 'L’infiammazione pancreatica irrita il plesso celiaco irradiandosi posteriormente al dorso.', reg: 'Valutare NRS, mantenere digiuno iniziale, idratazione con Ringer lattato e monitorare lipasi/amilasi.', tip: 'Pancreatite acuta = Dolore epigastrico A SBARRA irradiato al dorso!' },
    c3_e3: { id: 'c3_e3', area: 'Epatologia', q: 'Paziente cirrotico con varici esofagee note presenta improvvisa ematemesi massiva rosso vivo, PA 84/50 mmHg e FC 126 bpm. Quali azioni infermieristiche sono prioritarie?', opts: ['Far bere acqua fredda per fermare il sangue', 'Proteggere le vie aeree (decubito laterale/semiseduto se vigile), 2 accessi venosi larghi, cristalloidi/sangue pronti, PV continui e allerta immediata per endoscopia/terlipressina', 'Dare un lassativo orale', 'Attendere il giro visita del mattino'], ans: 1, hint: 'È una delle emergenze emorragiche più letali in area medica!', rat: 'La rottura di varici esofagee porta rapidamente a shock emorragico e aspirazione nelle vie aeree.', reg: '2 CVP 16–18G, emocomponenti/gruppo, farmaci vasoattivi prescritti (octreotide/terlipressina) e gastroscopia urgente.', tip: 'Varici sanguinanti = Vie aeree + 2 CVP larghi + Emergenza endoscopica!' },
    c3_e4: { id: 'c3_e4', area: 'Epatologia', q: 'Durante una paracentesi evacuativa di ascite tesa vengono drenati > 5 litri di liquido ascitico. Quale infusione EV è raccomandata su prescrizione per prevenire disfunzione circolatoria e IRA?', opts: ['Albumina umana EV (circa 6–8 g per ogni litro drenato)', 'Solo soluzione glucosata 5%', 'Diuretico a dosi massime subito', 'Nessuna infusione serve'], ans: 0, hint: 'Ripristina la pressione oncotica intravascolare.', rat: 'L’evacuazione di grandi volumi richiama fluidi nel peritoneo causando ipovolemia efficace e sindrome epatorenale.', reg: 'Monitorare PA, FC, sito di puntura per perdite e bilancio idrico prima, durante e dopo la paracentesi.', tip: 'Paracentesi > 5 L = Infusione di ALBUMINA EV + Controllo PA!' },
    c3_e5: { id: 'c3_e5', area: 'Epatologia', q: 'Nel paziente cirrotico, quale segno neurologico precoce indica peggioramento verso l’encefalopatia epatica?', opts: ['Inversione del ritmo sonno-veglia, confusione lieve e asterixis (flapping tremor alle mani estese)', 'Aumento dell’appetito', 'Bradicardia sinusale isolata', 'Miglioramento della scrittura'], ans: 0, hint: 'Chiedi al paziente di estendere le braccia e flettere dorsalmente i polsi.', rat: 'L’asterixis (flapping tremor) e l’inversione sonno-veglia precedono il sopore e il coma epatico.', reg: 'Valutare orientamento, scrittura, asterixis, alvo e segnalare subito al medico (ricercare infezioni/sanguinamenti/stipsi).', tip: 'Encefalopatia epatica precoce = Inversione sonno-veglia + FLAPPING TREMOR!' },
    c3_e6: { id: 'c3_e6', area: 'Epatologia', q: 'Paziente cirrotico con ascite sviluppa febbre 38.4°C, dolore addominale diffuso e peggioramento confusionale. Quale complicanza infettiva temi?', opts: ['Peritonite Batterica Spontanea (SBP): necessaria paracentesi diagnostica ed emocolture prima dell’antibiotico EV', 'Semplice influenza stagionale', 'Calcolosi renale', 'Ernia iatale'], ans: 0, hint: 'L’ascite è un terreno ideale per traslocazione batterica intestinale.', rat: 'La SBP è una causa frequente di scompenso cirrotico, encefalopatia e shock settico.', reg: 'Rilevare PV, preparare materiale per paracentesi diagnostica (conta PMN ≥ 250/mm³) e terapia antibiotica EV.', tip: 'Cirrotico + Ascite + Febbre/Dolore = PERITONITE BATTERICA SPONTANEA (SBP)!' },
    c3_e7: { id: 'c3_e7', area: 'Pancreatite', q: 'Nella pancreatite acuta severa, quale fluido cristalloide è preferito nelle prime 24 ore per la rianimazione volemica (insieme al controllo dolore e bilancio)?', opts: ['Ringer Lattato (soluzione bilanciata) con monitoraggio attento di bilancio idrico, diuresi e ossigenazione', 'Solo acqua distillata', 'Soluzione salina ipertonica 10%', 'Restrizione idrica assoluta'], ans: 0, hint: 'Riduce il rischio di acidosi ipercloremica e modula la risposta infiammatoria.', rat: 'La pancreatite acuta causa sequestro di liquidi nel terzo spazio; il Ringer lattato riduce SIRS e acidosi.', reg: 'Evitare sovraccarico idrico polmonare monitorando FR, SpO₂, diuresi oraria e creatinina.', tip: 'Pancreatite acuta = RINGER LATTATO + Controllo dolore + Monitor bilancio!' },
    c3_e8: { id: 'c3_e8', area: 'Pancreatite', q: 'Un paziente con pancreatite acuta severa in 2ª giornata mostra ecchimosi bluastre periombelicali (segno di Cullen) o ai fianchi (segno di Grey-Turner) con calo pressorio. Cosa indicano?', opts: ['Semplice allergia al cerotto', 'Pancreatite acuta emorragica/necrotizzante con sanguinamento retroperitoneale: allertare immediatamente il medico!', 'Guarigione completa', 'Effetto normale della terapia antalgica'], ans: 1, hint: 'Il sangue dal retroperitoneo affiora in sede periombelicale o ai fianchi.', rat: 'Cullen e Grey-Turner sono segni di gravità elevata con alto rischio di shock emorragico/multiorgano.', reg: 'Rilevare PV stretti, controllare Hb/Hct, mantenere 2 accessi venosi e allertare subito il medico.', tip: 'Cullen / Grey-Turner = Pancreatite EMORRAGICA → Emergenza!' },
    c3_e9: { id: 'c3_e9', area: 'Epatologia', q: 'Paziente cirrotico con INR 2,1 e piastrine 58.000/µL: quale attenzione infermieristica è fondamentale durante le manovre assistenziali?', opts: ['Preferire iniezioni intramuscolari profonde', 'Precauzioni anti-emorragiche: evitare IM inutili, comprimere più a lungo i siti di prelievo, spazzolino morbido e sorvegliare melena/gengivorragie/ematomi', 'Somministrare aspirina per il mal di testa', 'Non rilevare mai la pressione arteriosa'], ans: 1, hint: 'Il fegato cirrotico sintetizza pochi fattori della coagulazione.', rat: 'Coagulopatia e piastrinopenia da ipersplenismo espongono a sanguinamenti anche per traumi minimi.', reg: 'Evitare FANS/ASA, comprimere siti di venipuntura ≥ 5 minuti e monitorare feci (melena) ed emocromo.', tip: 'Cirrosi (INR ↑, PLT ↓) = Precauzioni anti-emorragiche + NO FANS/IM!' },
    c3_e10: { id: 'c3_e10', area: 'Epatologia', q: 'Quale provvedimento infermieristico va eseguito IMMEDIATAMENTE PRIMA di una paracentesi addominale?', opts: ['Far svuotare la vescica al paziente (minzione spontanea o verifica vuoto vescicale) per evitare puntura accidentale della vescica', 'Far bere 2 litri d’acqua subito prima', 'Mettere il paziente prono a pancia in giù', 'Sospendere il monitoraggio dei PV'], ans: 0, hint: 'Una vescica piena risale in addome proprio vicino al punto di puntura!', rat: 'Una vescica distesa può essere perforata accidentalmente dall’ago della paracentesi.', reg: 'Svuotare vescica, rilevare PV basali, misurare circonferenza addominale e peso corporeo.', tip: 'Prima della paracentesi = SVUOTARE LA VESCICA + Peso/Circonferenza/PV!' },

    /* ================= 5. PNEUMOLOGIA & TRACHEOSTOMIA (10) ================= */
    c3_p1: { id: 'c3_p1', area: 'Pneumologia', q: 'Qual è il target ossimetrico tipico nella BPCO riacutizzata con rischio di ipercapnia?', opts: ['SpO₂ 88–92% (tipicamente 89–90%) con FiO₂ controllata', 'SpO₂ 100% fisso ad alti flussi', 'SpO₂ 75%', 'Nessun target'], ans: 0, hint: 'Evita l’iperossia che peggiora la ritenzione di CO₂.', rat: 'L’ossigeno eccessivo nella BPCO altera il rapporto V/Q (effetto Haldane) e deprime lo stimolo ipossico aumentando PaCO₂.', reg: 'Preferire maschera di Venturi a FiO₂ nota e ricontrollare EGA.', tip: 'BPCO riacutizzata = Target SpO₂ 88–92% (89–90%) + Venturi!' },
    c3_p2: { id: 'c3_p2', area: 'Tracheostomia', q: 'Quali sono la pressione corretta della cuffia tracheostomica e la durata massima di una broncoaspirazione?', opts: ['12–25 mmHg (20–30 cmH₂O) · ≤ 10–12 secondi', '50–60 mmHg · 40 secondi', '0–5 mmHg · 30 secondi', '80 mmHg · 1 minuto'], ans: 0, hint: 'Troppa pressione necrotizza la trachea; aspirare troppo a lungo causa ipossia.', rat: 'Pressioni > 25–30 mmHg causano ischemia/stenosi tracheale; aspirazioni prolungate provocano ipossia e aritmie.', reg: 'Controllo con manometro dedicato, tecnica no-touch, aspirazione solo in retrazione.', tip: 'Tracheo = Cuffia 12–25 mmHg · Aspirazione ≤ 10–12 sec!' },
    c3_p3: { id: 'c3_p3', area: 'Tracheostomia', q: 'Un paziente con tracheostomia confezionata da 3 giorni presenta decannulazione accidentale con dispnea e desaturazione. Cosa fai IMMEDIATAMENTE?', opts: ['Lasci lo stoma aperto senza ossigeno', 'Chiami SUBITO aiuto/medico-rianimatore, somministri O₂ ad alti flussi (su stoma e/o vie aeree superiori), mantieni pervio lo stoma con divaricatore/cannula di scorta se formato (mai forzare in falso tramite!)', 'Chiudi ermeticamente lo stoma con cerotto', 'Aspetti 15 minuti per vedere se respira meglio'], ans: 1, hint: 'Nei primi 7 giorni il tramite tracheocutaneo è immaturo e si chiude subito!', rat: 'Forzare la cannula in uno stoma recente può creare un falso tramite mediastinico letale.', reg: 'Tenere sempre al letto: cannula di ricambio (stessa misura + una più piccola), divaricatore e pallone Ambu.', tip: 'Decannulazione precoce (<7 gg) = Aiuto SUBITO + O₂ + MAI forzare falso tramite!' },
    c3_p4: { id: 'c3_p4', area: 'Pneumologia', q: 'Perché la respirazione a "labbra socchiuse" (pursed-lip breathing) aiuta il paziente con BPCO durante una crisi di dispnea?', opts: ['Aumenta la frequenza respiratoria', 'Genera una lieve pressione positiva espiratoria (PEEP intrinseca) che impedisce il collasso precoce delle piccole vie aeree favorendo lo svuotamento di CO₂', 'Blocca l’ingresso di ossigeno', 'Serve solo a fare ginnastica facciale'], ans: 1, hint: 'Espirare lentamente contro una piccola resistenza tiene aperti i bronchioli.', rat: 'Rallenta l’espirazione, riduce l’intrappolamento aereo (air-trapping) e migliora gli scambi gassosi.', reg: 'Associare a postura a tripode (seduto inclinato in avanti con braccia appoggiate).', tip: 'BPCO dispnea = Labbra socchiuse + Postura a tripode (evita collasso vie aeree)!' },
    c3_p5: { id: 'c3_p5', area: 'Pneumologia', q: 'Paziente BPCO in ventilazione non invasiva (NIV) con maschera oro-nasale presenta EGA di controllo: pH 7,24, PaCO₂ 74 mmHg e crescente sopore. Cosa significa?', opts: ['Ottima risposta alla NIV', 'Acidosi respiratoria severa scompensata con narcosi da CO₂ (fallimento NIV): avvisare immediatamente medico/rianimatore per rivalutazione ventilazione/IOT', 'Alcalosi metabolica benigna', 'Semplice sonno fisiologico'], ans: 1, hint: 'pH < 7,25 + PaCO₂ altissima + sopore è un’emergenza respiratoria!', rat: 'Il sopore da ipercapnia compromette la protezione delle vie aeree e controindica la prosecuzione non sorvegliata della NIV.', reg: 'Rilevare stato di coscienza, sincronia con il ventilatore, perdite dalla maschera e chiamare subito il medico.', tip: 'BPCO + pH 7,24 + PaCO₂ 74 + Sopore = FALLIMENTO NIV / NARCOSI CO₂!' },
    c3_p6: { id: 'c3_p6', area: 'Pneumologia', q: 'Quale presidio di ossigenoterapia garantisce una FiO₂ precisa e costante indipendentemente dalla frequenza e profondità del respiro del paziente?', opts: ['Occhialini nasali', 'Maschera di Venturi (sistema ad alto flusso con valvole colorate calibrate)', 'Maschera semplice senza reservoir', 'Sondino nasale'], ans: 1, hint: 'Sfrutta il principio di Bernoulli/Venturi con ugelli colorati.', rat: 'La maschera di Venturi eroga una miscela aria/O₂ a FiO₂ fissa (24%, 28%, 31%, 35%, 40%, 50%, 60%) ideale nella BPCO.', reg: 'Rispettare esattamente i L/min indicati sulla valvola colorata scelta.', tip: 'FiO₂ esatta e sicura nella BPCO = MASCHERA DI VENTURI!' },
    c3_p7: { id: 'c3_p7', area: 'Pneumologia', q: 'Dopo una toracentesi evacuativa per versamento pleurico, il paziente sviluppa improvvisamente dolore toracico puntorio, dispnea acuta, tachicardia e SpO₂ 88%. Cosa sospetti prioritariamente?', opts: ['Semplice indolenzimento muscolare', 'Pneumotorace iatrogeno (o edema polmonare da riespansione): somministrare O₂, rilevare PV e allertare subito il medico per RX torace urgente', 'Ipoglicemia', 'Effetto dell’anestetico locale'], ans: 1, hint: 'Complicanza acuta classica post-toracentesi.', rat: 'La puntura pleurica può causare ingresso di aria in cavo pleurico (PNX) o riespansione troppo rapida del polmone.', reg: 'Monitorare SpO₂, FR, PA, FC, simmetria toracica e sito di puntura nelle ore post-procedura.', tip: 'Post-toracentesi + Dispnea acuta + Dolore puntorio = SOSPETTO PNX!' },
    c3_p8: { id: 'c3_p8', area: 'Pneumologia', q: 'Quale istruzione infermieristica è essenziale dopo l’inalazione di un corticosteroide spray/polvere (ICS) nel paziente con BPCO o asma?', opts: ['Non bere nulla per 2 ore', 'Sciacquare bene la bocca e fare gargarismi con acqua (sputandola) subito dopo l’inalazione per prevenire candidosi orale e disfonia', 'Inalare sempre senza distanziatore a bocca chiusa', 'Usare il cortisone come broncodilatatore di soccorso immediato'], ans: 1, hint: 'I residui di cortisone in orofaringe favoriscono un’infezione fungina.', rat: 'Il cortisone depositato sulle mucose favorisce la candidosi orofaringea (mughetto) e raucedine.', reg: 'Insegnare la tecnica inalatoria corretta (preferendo spacer/distanziatore con MDI) e il risciacquo orale.', tip: 'Cortisone inalatorio = SCIACQUA LA BOCCA subito dopo (no candidosi)!' },
    c3_p9: { id: 'c3_p9', area: 'Tracheostomia', q: 'In un paziente portatore di tracheostomia con controcannula, quale misura previene l’ostruzione da tappi mucosi secchi?', opts: ['Non umidificare mai l’aria inspirata', 'Umidificazione adeguata (filtro HME o umidificatore attivo), idratazione del paziente e pulizia periodica della controcannula (tenendo sempre una scorta al letto)', 'Chiudere la cannula con una garza asciutta', 'Aspirare ogni 5 minuti anche senza secrezioni'], ans: 1, hint: 'La tracheostomia bypassa naso e faringe che normalmente umidificano l’aria.', rat: 'Senza umidificazione le secrezioni si disidratano formando croste che possono occludere completamente la cannula.', reg: 'Pulire la controcannula in asepsi/pulizia secondo protocollo e sostituire il filtro HME se sporco.', tip: 'Tracheo = Umidificazione (HME) + Controcannula pulita + Scorta al letto!' },
    c3_p10: { id: 'c3_p10', area: 'Pneumologia', q: 'In un paziente con NIV prolungata mediante maschera facciale, quale complicanza cutanea è più frequente e come si previene?', opts: ['Lesione da pressione sul ponte nasale: applicare medicazione protettiva (es. idrocolloide/schiuma sottile), verificare corretta tensione delle cinghie (2 dita) e ispezionare la cute a ogni pausa', 'Lesioni solo ai talloni', 'Non esistono rischi cutanei con la NIV', 'Stringere al massimo le cinghie per non far passare aria'], ans: 0, hint: 'Il dorso del naso ha pochissimo tessuto sottocutaneo.', rat: 'Cinghie troppo strette causano rapida ischemia e necrosi cutanea sul ponte nasale.', reg: 'Verificare passaggio di 1–2 dita sotto le cinghie, proteggere il ponte nasale e alternare interfacce se possibile.', tip: 'NIV = Proteggi il PONTE NASALE + Regola delle 2 dita sotto le cinghie!' },

    /* ================= 6. CARDIOLOGIA & ONCOLOGIA (10) ================= */
    c3_k1: { id: 'c3_k1', area: 'Cardiologia', q: 'Quali sono il volume e la tecnica standard per il lavaggio (flushing) di un accesso vascolare venoso?', opts: ['10 mL di soluzione fisiologica con tecnica pulsatile push-stop-push (siringa ≥ 10 mL)', '100 mL in bolo unico', '1 mL di acqua sterile con siringa da 1 mL', 'Non serve mai lavare l’accesso'], ans: 0, hint: 'Il flusso turbolento rimuove i residui parietali senza generare pressioni eccessive.', rat: 'Siringhe < 10 mL generano pressioni elevate a rischio rottura catetere; push-stop-push crea turbolenza efficace.', reg: 'Disinfettare sempre il connettore ("scrub the hub") prima di ogni accesso e chiudere in pressione positiva.', tip: 'Flushing = 10 mL fisiologica · Tecnica PUSH-STOP-PUSH · Scrub the hub!' },
    c3_k2: { id: 'c3_k2', area: 'Oncologia', q: 'Durante infusione di chemioterapico vescicante in vena periferica il paziente avverte bruciore intenso, gonfiore e arresto del ritorno venoso (sospetto stravaso). Prima manovra?', opts: ['Massaggiare energicamente e comprimere forte', 'Interrompere SUBITO l’infusione lasciando l’ago in sede per aspirare eventuale farmaco residuo, avvisare il medico, sollevare l’arto e applicare protocollo antidoto/termico specifico', 'Aumentare la velocità di infusione', 'Rimuovere subito l’ago senza aspirare e fasciare stretto'], ans: 1, hint: 'Ferma subito, aspira prima di rimuovere, MAI massaggiare.', rat: 'Lo stravaso di farmaci vescicanti causa necrosi tissutale severa; massaggiare diffonde il farmaco.', reg: 'Seguire kit stravaso aziendale (impacco freddo vs caldo in base al farmaco!) e documentare con foto/misura.', tip: 'Stravaso chemio = FERMA · ASPIRA (ago in sede) · NO massaggio · Kit antidoto!' },
    c3_k3: { id: 'c3_k3', area: 'Cardiologia', q: 'Paziente con scompenso cardiaco sviluppa improvvisamente ortopnea severa, rantoli crepitanti diffusi, espettorato schiumoso rosato, SpO₂ 84% e PA 178/102 mmHg (Edema Polmonare Acuto). Intervento immediato?', opts: ['Posizione supina piatta con gambe sollevate', 'Posizione ortopnoica (seduto con gambe fuori dal letto/declivi), O₂/CPAP, monitoraggio continuo e preparazione diuretico EV (furosemide)/vasodilatatori prescritti', 'Infusione rapida di 1500 ml di fisiologica', 'Far camminare il paziente'], ans: 1, hint: 'Bisogna ridurre subito il precarico venoso e migliorare l’ossigenazione!', rat: 'La posizione seduta a gambe declivi riduce il ritorno venoso al cuore destro diminuendo la congestione polmonare.', reg: 'O₂ ad alti flussi o CPAP, monitor ECG/PA/SpO₂, accesso EV, diuresi oraria e terapia prescritta.', tip: 'EPA = Seduto gambe giù + O₂/CPAP + Diuretico/Vasodilatatore EV!' },
    c3_k4: { id: 'c3_k4', area: 'Oncologia', q: 'Paziente oncologico a 10 giorni dalla chemioterapia presenta TC 38,3°C, brividi, FC 114 bpm e neutrofili 320/µL (Neutropenia Febbrile). Qual è la priorità assoluta?', opts: ['Dare solo paracetamolo e rivalutare domani', 'Emergenza infettiva: isolamento protettivo, emocolture (periferica + da CVC/PICC se presente) e somministrazione tempestiva di antibiotico EV ad ampio spettro entro 1 ora', 'Eseguire un clistere evacuativo', 'Misurare la temperatura per via rettale'], ans: 1, hint: 'Nel neutropenico la febbre può essere l’unico segno di sepsi fulminante!', rat: 'Senza neutrofili l’infezione evolve in shock settico in poche ore; la via rettale è vietata per rischio traslocazione/emorragia.', reg: 'Emocolture rapide, antibiotico EV entro 60 min, PV stretti, mai procedure rettali.', tip: 'Neutropenia febbrile = EMERGENZA → Emocolture + Antibiotico EV entro 1h (MAI rettale)!' },
    c3_k5: { id: 'c3_k5', area: 'Cardiologia', q: 'Paziente riferisce dolore toracico oppressivo retrosternale irradiato al braccio sinistro da 20 minuti con sudorazione fredda. Entro quanti minuti va eseguito e refertato l’ECG a 12 derivazioni?', opts: ['Entro 10 minuti dal primo contatto', 'Entro 2 ore', 'Solo dopo l’esito della troponina (1 ora)', 'Il giorno seguente'], ans: 0, hint: 'Time is muscle!', rat: 'L’ECG entro 10 minuti permette di identificare subito uno STEMI attivando la riperfusione (PCI primaria).', reg: 'Eseguire ECG 12 derivazioni entro 10 min, monitor continuo, accesso EV, PV e allerta medica immediata.', tip: 'Dolore toracico sospetto SCA = ECG 12 derivazioni entro 10 MINUTI!' },
    c3_k6: { id: 'c3_k6', area: 'Cardiologia', q: 'Prima di somministrare digossina (digitale) a un paziente con fibrillazione atriale e scompenso, cosa devi verificare obbligatoriamente?', opts: ['Solo la temperatura corporea', 'Frequenza cardiaca apicale per 1 minuto intero (sospendere e avvisare se < 60 bpm) e controllare K⁺ sierico (ipokaliemia favorisce intossicazione digitalica!)', 'Solo la glicemia capillare', 'La circonferenza addominale'], ans: 1, hint: 'Ricorda: polso apicale 1 minuto e potassio basso = tossicità!', rat: 'La digossina rallenta la conduzione AV e l’ipokaliemia aumenta il legame cardiaco causando aritmie tossiche.', reg: 'Contare FC apicale per 60 sec, verificare segni di tossicità (nausea, aloni giallo-verdi, bradicardia) e K⁺.', tip: 'Digossina = FC apicale 1 min (stop se <60 bpm) + Attenzione a IPOKALIEMIA!' },
    c3_k7: { id: 'c3_k7', area: 'Cardiologia', q: 'Nel post-procedura di coronarografia/PCI con accesso arterioso radiale (TR Band) o femorale, quale monitoraggio infermieristico è prioritario?', opts: ['Rimuovere subito il bendaggio dopo 10 minuti', 'Controllare il sito di puntura (ematoma/sanguinamento), polso distale, calore/colore/sensibilità dell’arto e PA/FC (rischio ematoma retroperitoneale se femorale)', 'Far piegare subito l’arto femorale a 90°', 'Non controllare mai il polso distale'], ans: 1, hint: 'È un accesso arterioso ad alta pressione!', rat: 'Sanguinamenti arteriosi o compressioni eccessive causano ematomi espansivi o ischemia distale dell’arto.', reg: 'Rispettare i tempi di decompressione graduale della TR Band e l’allettamento per accesso femorale.', tip: 'Post-PCI = Sito puntura (ematoma) + Polso/Colore distale + PA/FC!' },
    c3_k8: { id: 'c3_k8', area: 'Oncologia', q: 'Un paziente in chemioterapia sviluppa mucosite orale dolorosa con arrossamento e ulcere. Quale misura di igiene orale è corretta?', opts: ['Collutori alcolici forti e spazzolino a setole dure', 'Spazzolino a setole morbidissime, risciacqui frequenti con fisiologica/bicarbonato (NO alcol), dieta morbida tiepida non acida/piccante e controllo dolore', 'Smettere completamente di lavare la bocca', 'Bere succhi di limone puro'], ans: 1, hint: 'Le mucose sono fragili e a rischio sovrainfezione.', rat: 'Alcol, setole dure e cibi acidi/bollenti peggiorano le ulcerazioni aumentando dolore e rischio sepsi.', reg: 'Valutare cavo orale quotidianamente (scala WHO), idratare labbra e gestire analgesia.', tip: 'Mucosite da chemio = Spazzolino morbido + Risciacqui senza alcol + Cibi tiepidi/morbidi!' },
    c3_k9: { id: 'c3_k9', area: 'Cardiologia', q: 'Quale parametro domestico deve monitorare ogni mattina il paziente con scompenso cardiaco cronico per riconoscere precocemente una riacutizzazione?', opts: ['Il peso corporeo quotidiano al mattino a digiuno (allertare il medico se aumento > 1,5–2 kg in 2–3 giorni)', 'Solo il peso una volta al mese', 'La statura settimanale', 'La temperatura della stanza'], ans: 0, hint: 'I liquidi trattenuti pesano prima ancora di dare dispnea acuta!', rat: 'Un rapido incremento ponderale segnala ritenzione idrica e permette aggiustamento precoce del diuretico.', reg: 'Educare a diario del peso, aderenza terapeutica, restrizione sodica e riconoscimento edemi/dispnea.', tip: 'Scompenso cardiaco = Peso ogni mattina (allarme se +2 kg in 2–3 giorni)!' },
    c3_k10: { id: 'c3_k10', area: 'Cardiologia', q: 'Paziente in terapia con warfarin (TAO) per FA presenta INR 6,8 con epistassi attiva e gengivorragia. Cosa segnali subito e quale antidoto specifico ha il warfarin?', opts: ['Sospendere la dose di warfarin, applicare misure locali, avvisare subito il medico e preparare Vitamina K (e concentrato complesso protrombinico se emorragia maggiore)', 'Somministrare doppia dose di warfarin', 'Preparare Protamina solfato', 'Nessun intervento: INR 6,8 è nel range 2–3'], ans: 0, hint: 'Range terapeutico FA = 2,0–3,0; antagonista specifico del warfarin.', rat: 'INR sovraterapeutico con sanguinamento espone a emorragia maggiore; la Vitamina K antagonizza gli AVK.', reg: 'Rilevare PV, valutare entità sanguinamento, avvisare medico (Protamina è per eparina, Vit. K per warfarin).', tip: 'Sovradosaggio Warfarin (INR ↑ + sanguinamento) = STOP + VITAMINA K!' },

    /* ================= 7. BOSS CLINICO CLINICA 3 — 8 DOMANDE DEDICATE ================= */
    c3_boss_1: { id: 'c3_boss_1', area: 'Boss Clinico · Stroke', q: 'Quale acronimo rapido permette di riconoscere sul territorio e in reparto i segni cardinali di sospetto ictus acuto?', opts: ['FAST (Face, Arm, Speech, Time)', 'RICE', 'SAMPLE', 'AVPU'], ans: 0, hint: 'Volto, Braccio, Parola, Tempo!', rat: 'Asimmetria facciale, deficit motorio di un arto e disturbo del linguaggio impongono l’attivazione immediata del percorso stroke.', reg: 'Registrare sempre l’orario esatto dell’ultima volta in cui il paziente è stato visto sano ("last known well").', tip: 'Ictus = FAST (Face · Arm · Speech · Time)!' },
    c3_boss_2: { id: 'c3_boss_2', area: 'Boss Clinico · Diabete', q: 'Quale tipo di respiro patologico profondo e frequente è tipico della chetoacidosi diabetica (DKA) come compenso dell’acidosi metabolica?', opts: ['Respiro di Kussmaul', 'Apnea periodica da sonno', 'Stridore laringeo', 'Respiro superficiale lento'], ans: 0, hint: 'Iperventilazione profonda per eliminare CO₂.', rat: 'Il respiro di Kussmaul compensa l’acidosi metabolica chetoacidosica lavando via CO₂.', reg: 'Associare a monitoraggio EGA, chetonemia, elettroliti (K⁺!) e HGT.', tip: 'DKA + Acidosi metabolica = RESPIRO DI KUSSMAUL!' },
    c3_boss_3: { id: 'c3_boss_3', area: 'Boss Clinico · Nefrologia', q: 'Quale acronimo classifica storicamente la gravità del danno renale acuto (IRA) in base a creatinina e diuresi?', opts: ['RIFLE (Risk, Injury, Failure, Loss, ESRD) / KDIGO', 'NRS', 'MUST', 'CHADS2'], ans: 0, hint: 'Risk, Injury, Failure, Loss, End-stage.', rat: 'Permette di stadiare precocemente il deterioramento renale monitorando diuresi oraria e creatininemia.', reg: 'Rilevare rigorosamente la diuresi oraria nei pazienti a rischio IRA.', tip: 'Classificazione IRA = RIFLE / KDIGO!' },
    c3_boss_4: { id: 'c3_boss_4', area: 'Boss Clinico · Epatologia', q: 'Quale enzima sierico è più specifico dell’amilasi per confermare la diagnosi di pancreatite acuta (elevato > 3 volte il limite normale)?', opts: ['Lipasi sierica', 'Fosfatasi acida', 'CK-MB', 'Troponina I'], ans: 0, hint: 'Resta elevata più a lungo ed è più specifica del pancreas.', rat: 'La lipasi ha maggiore sensibilità e specificità rispetto all’amilasi (che può salire anche per cause salivari o intestinali).', reg: 'Monitorare lipasi, bilancio idrico, dolore a sbarra e calcio/glicemia.', tip: 'Pancreatite acuta = LIPASI > 3x (più specifica dell’amilasi)!' },
    c3_boss_5: { id: 'c3_boss_5', area: 'Boss Clinico · Pneumologia', q: 'Prima di eseguire una broncoaspirazione endotracheale/tracheostomica in un paziente ipossiemico, quale accorgimento riduce il rischio di desaturazione durante la manovra?', opts: ['Pre-ossigenare brevemente secondo protocollo, aspirare SOLO in fase di retrazione del sondino per ≤ 10–12 secondi e monitorare SpO₂/FC', 'Aspirare continuamente per 40 secondi sia in entrata sia in uscita', 'Spegnere il saturimetro', 'Usare pressione di aspirazione massima (300 mmHg)'], ans: 0, hint: 'Aspirare in entrata traumatizza la mucosa; serve aspirazione breve solo in uscita.', rat: 'Pressione controllata (80–120 mmHg), durata ≤ 10–12 s e pre-ossigenazione prevengono ipossia e bradicardia vagale.', reg: 'Tecnica sterile/no-touch e rivalutazione auscultatoria/SpO₂ dopo ogni passaggio.', tip: 'Broncoaspirazione = Pre-O₂ + Aspira SOLO in uscita + ≤ 10–12 sec!' },
    c3_boss_6: { id: 'c3_boss_6', area: 'Boss Clinico · Cardiologia', q: 'Quale combinazione di caratteristiche ECG identifica una Fibrillazione Atriale (FA) classica?', opts: ['Intervalli R-R irregolarmente irregolari, assenza di onde P definite (onde f) e QRS normalmente stretto', 'Onde P regolari prima di ogni QRS', 'QRS larghi e regolari a 180 bpm', 'Sopraslivellamento ST isolato'], ans: 0, hint: 'Irregolarmente irregolare + niente P.', rat: 'La FA espone a rischio tromboembolico (ictus cardioembolico) richiedendo terapia anticoagulante se indicata.', reg: 'Valutare FC, PA, sintomi e aderenza alla terapia anticoagulante.', tip: 'FA all’ECG = R-R irregolarmente irregolari + Onde P assenti!' },
    c3_boss_7: { id: 'c3_boss_7', area: 'Boss Clinico · Oncologia', q: 'Qual è la regola di sicurezza ("Regola delle G") da applicare sempre nella preparazione e somministrazione della terapia farmacologica?', opts: ['Giusto paziente, farmaco, dose, via, orario, registrazione (e giusta educazione/risposta — 7/8 G)', 'Solo controllare il nome del letto', 'Preparare i farmaci di 4 pazienti in un unico bicchiere', 'Non rileggere mai l’etichetta'], ans: 0, hint: 'Previene gli errori di terapia (evento sentinella).', rat: 'L’identificazione attiva del paziente (nome, cognome, data di nascita) e il doppio controllo per farmaci ad alto rischio azzerano gli errori.', reg: 'Eseguire doppio controllo indipendente per farmaci ad alto rischio (insulina, KCl, anticoagulanti, chemioterapici).', tip: 'Terapia sicura = Regola delle G + Doppio controllo sui farmaci ad alto rischio!' },
    c3_boss_8: { id: 'c3_boss_8', area: 'Boss Clinico · EGA', q: 'Un EGA arterioso mostra: pH 7,28 · PaCO₂ 62 mmHg · HCO₃⁻ 25 mEq/L · PaO₂ 58 mmHg. Come interpreti questo quadro?', opts: ['Acidosi respiratoria acuta (non compensata) con ipossiemia severa', 'Alcalosi metabolica', 'Acidosi metabolica compensata', 'EGA perfettamente normale'], ans: 0, hint: 'pH basso (<7,35) + PaCO₂ alta (>45) + HCO₃⁻ ancora normale (22–26).', rat: 'L’accumulo acuto di CO₂ abbassa il pH prima che il rene possa aumentare i bicarbonati.', reg: 'Valutare subito pervietà vie aeree, stato di coscienza, O₂/NIV e avvisare immediatamente il medico.', tip: 'pH ↓ + PaCO₂ ↑ + HCO₃⁻ normale = ACIDOSI RESPIRATORIA ACUTA!' }
  };

  var WARD_QUESTIONS = {
    c3_neuro: ['c3_n1', 'c3_n2', 'c3_n3', 'c3_n4', 'c3_n5', 'c3_n6', 'c3_n7', 'c3_n8', 'c3_n9', 'c3_n10'],
    c3_diab: ['c3_d1', 'c3_d2', 'c3_d3', 'c3_d4', 'c3_d5', 'c3_d6', 'c3_d7', 'c3_d8', 'c3_d9', 'c3_d10'],
    c3_nefro: ['c3_r1', 'c3_r2', 'c3_r3', 'c3_r4', 'c3_r5', 'c3_r6', 'c3_r7', 'c3_r8', 'c3_r9', 'c3_r10'],
    c3_epato: ['c3_e1', 'c3_e2', 'c3_e3', 'c3_e4', 'c3_e5', 'c3_e6', 'c3_e7', 'c3_e8', 'c3_e9', 'c3_e10'],
    c3_pneumo: ['c3_p1', 'c3_p2', 'c3_p3', 'c3_p4', 'c3_p5', 'c3_p6', 'c3_p7', 'c3_p8', 'c3_p9', 'c3_p10'],
    c3_cardio: ['c3_k1', 'c3_k2', 'c3_k3', 'c3_k4', 'c3_k5', 'c3_k6', 'c3_k7', 'c3_k8', 'c3_k9', 'c3_k10']
  };

  /* 36 Urgenze cliniche realistiche e distinte (6 per reparto Area Medica) */
  var URGENCIES = {
    c3_neuro: [
      { id: 'u3_n1', bedIdx: 0, title: 'Cefalea acuta e peggioramento neurologico durante r-tPA', vitals: [{ l: 'PA', v: '198/112', a: true }, { l: 'GCS', v: '11 (era 15)', a: true }, { l: 'r-tPA', v: 'In infusione!', a: true }], labs: 'Comparsa improvvisa di vomito e cefalea durante trombolisi EV.', handover: '🚨 Sospetta trasformazione emorragica cerebrale!', qId: 'c3_n5' },
      { id: 'u3_n2', bedIdx: 2, title: 'Anisocoria improvvisa e calo GCS da 14 a 8', vitals: [{ l: 'GCS', v: '8!', a: true }, { l: 'Pupille', v: 'Anisocoriche', a: true }, { l: 'PA', v: '188/98', a: true }], labs: 'Edema cerebrale perilesionale in rapido peggioramento.', handover: '🚨 Allarme PIC / possibile erniazione cerebrale!', qId: 'c3_n8' },
      { id: 'u3_n3', bedIdx: 1, title: 'Richiesta d’acqua prima dello swallow-test in ictus acuto', vitals: [{ l: 'TC', v: '37.8 °C', a: true }, { l: 'Swallow', v: 'NON ESEGUITO', a: true }, { l: 'SpO₂', v: '95% AA' }], labs: 'Paziente con voce gorgogliante chiede di bere.', handover: '🚨 Previeni l’aspirazione ab ingestis!', qId: 'c3_n3' },
      { id: 'u3_n4', bedIdx: 0, title: 'Picco pressorio 196/114 mmHg prima della trombolisi', vitals: [{ l: 'PA', v: '196/114!', a: true }, { l: 'FC', v: '94 bpm' }, { l: 'Finestra', v: '2h 15m', a: true }], labs: 'TC negativa per emorragia; verifica soglia PA pre-r-tPA.', handover: '🚨 Verifica subito il target pressorio pre-trombolisi!', qId: 'c3_n6' },
      { id: 'u3_n5', bedIdx: 2, title: 'Aumento PIC con letto piatto a 0° e capo ruotato', vitals: [{ l: 'Testata', v: '0° piatto!', a: true }, { l: 'PA', v: '176/94', a: true }, { l: 'Stato', v: 'Cefalea ↑', a: true }], labs: 'Paziente con edema cerebrale scivolato in basso nel letto.', handover: '🚨 Ottimizza subito il posizionamento anti-PIC!', qId: 'c3_n4' },
      { id: 'u3_n6', bedIdx: 3, title: 'Febbre 38.2°C + iperglicemia 218 mg/dL in Stroke Unit', vitals: [{ l: 'TC', v: '38.2 °C', a: true }, { l: 'HGT', v: '218 mg/dL', a: true }, { l: 'FC', v: '98 bpm' }], labs: 'Prime 24h in Stroke Unit: attivare protocollo FeSS.', handover: '🚨 Applica i 3 pilastri del protocollo FeSS!', qId: 'c3_n2' }
    ],
    c3_diab: [
      { id: 'u3_d1', bedIdx: 1, title: 'Ipoglicemia severa (HGT 38 mg/dL) in paziente incosciente', vitals: [{ l: 'HGT', v: '38 mg/dL!', a: true }, { l: 'GCS', v: '8 (Soporoso)', a: true }, { l: 'FC', v: '116 bpm', a: true }], labs: 'Sudorazione algida · CVP 18G pervio già in sede.', handover: '🚨 Emergenza ipoglicemica: MAI via orale!', qId: 'c3_d3' },
      { id: 'u3_d2', bedIdx: 0, title: 'Chetoacidosi diabetica (DKA) con K⁺ 3,2 mEq/L', vitals: [{ l: 'HGT', v: '440 mg/dL', a: true }, { l: 'pH', v: '7,18', a: true }, { l: 'K⁺', v: '3,2 mEq/L!', a: true }], labs: 'Respiro di Kussmaul · Chetonemia 4,8 mmol/L.', handover: '🚨 Attenzione al Potassio prima dell’insulina EV!', qId: 'c3_d4' },
      { id: 'u3_d3', bedIdx: 3, title: 'Sindrome Iperosmolare (HHS): HGT 780 mg/dL e confusione', vitals: [{ l: 'HGT', v: '780 mg/dL!', a: true }, { l: 'PA', v: '92/56', a: true }, { l: 'Osmol.', v: '345 mOsm/L', a: true }], labs: 'Chetoni negativi · Disidratazione grave in anziano DM2.', handover: '🚨 Riconosci e imposta la priorità nella HHS!', qId: 'c3_d8' },
      { id: 'u3_d4', bedIdx: 2, title: 'Piede diabetico freddo, dolente e senza polsi pedidi', vitals: [{ l: 'Piede', v: 'Freddo/Pallido', a: true }, { l: 'ABI', v: '0,52', a: true }, { l: 'NRS', v: '7/10', a: true }], labs: 'Paziente chiede una borsa d’acqua calda per scaldare il piede.', handover: '🚨 Distingui piede ischemico vs neuropatico!', qId: 'c3_d5' },
      { id: 'u3_d5', bedIdx: 1, title: 'Ipoglicemia sintomatica (HGT 52 mg/dL) in paziente vigile', vitals: [{ l: 'HGT', v: '52 mg/dL', a: true }, { l: 'FC', v: '108 bpm', a: true }, { l: 'Stato', v: 'Vigile/Tremori', a: true }], labs: 'Paziente cosciente e in grado di deglutire.', handover: '🚨 Applica subito la Regola del 15!', qId: 'c3_d2' },
      { id: 'u3_d6', bedIdx: 3, title: 'Oscillazioni glicemiche inspiegabili con noduli addominali', vitals: [{ l: 'HGT', v: '312 mg/dL', a: true }, { l: 'Addome', v: 'Lipoipertrofia', a: true }, { l: 'PA', v: '132/80' }], labs: 'Il paziente inietta sempre nello stesso punto da mesi.', handover: '🚨 Correggi la tecnica di somministrazione!', qId: 'c3_d7' }
    ],
    c3_nefro: [
      { id: 'u3_r1', bedIdx: 0, title: 'Iperkaliemia critica (K⁺ 6,7 mEq/L) con onde T a tenda', vitals: [{ l: 'K⁺', v: '6,7 mEq/L!', a: true }, { l: 'ECG', v: 'Onde T alte/QRS ↑', a: true }, { l: 'FC', v: '54 bpm', a: true }], labs: 'IRA oligurica · Alto rischio di fibrillazione ventricolare.', handover: '🚨 Cardioprotezione immediata!', qId: 'c3_r4' },
      { id: 'u3_r2', bedIdx: 3, title: 'Liquido peritoneale torbido + febbre 38,3°C in CAPD', vitals: [{ l: 'TC', v: '38,3 °C', a: true }, { l: 'Addome', v: 'Dolente diffuso', a: true }, { l: 'Scarico', v: 'TORBIDO!', a: true }], labs: 'Cambio sacca di dialisi peritoneale appena completato.', handover: '🚨 Sospetta peritonite da dialisi peritoneale!', qId: 'c3_r5' },
      { id: 'u3_r3', bedIdx: 1, title: 'Ipotensione intradialitica improvvisa (PA 82/48 mmHg)', vitals: [{ l: 'PA', v: '82/48!', a: true }, { l: 'FC', v: '118 bpm', a: true }, { l: 'Sintomi', v: 'Crampi/Sudore', a: true }], labs: 'Ultrafiltrazione elevata durante seduta emodialitica.', handover: '🚨 Intervieni subito sull’ultrafiltrazione e postura!', qId: 'c3_r6' },
      { id: 'u3_r4', bedIdx: 2, title: 'Cefalea violenta e confusione a fine prima dialisi', vitals: [{ l: 'PA', v: '154/90' }, { l: 'Stato', v: 'Confuso/Agitato', a: true }, { l: 'Urea', v: 'Calo brusco!', a: true }], labs: 'Prima seduta intensiva in paziente gravemente uremico.', handover: '🚨 Sospetta Sindrome da Squilibrio Dialitico!', qId: 'c3_r7' },
      { id: 'u3_r5', bedIdx: 1, title: 'Scomparsa del fremito ("thrill") sulla FAV sinistra', vitals: [{ l: 'FAV SX', v: 'NO THRILL!', a: true }, { l: 'Soffio', v: 'Assente', a: true }, { l: 'PA (DX)', v: '136/80' }], labs: 'Controllo routinario dell’accesso vascolare dialitico.', handover: '🚨 Sospetta trombosi acuta della FAV!', qId: 'c3_r10' },
      { id: 'u3_r6', bedIdx: 1, title: 'Richiesta prelievo/PA sul braccio con FAV attiva', vitals: [{ l: 'FAV SX', v: 'ATTIVA!', a: true }, { l: 'Ordine', v: 'Controllo PA/Lab', a: true }, { l: 'FC', v: '78 bpm' }], labs: 'Necessario emocromo e controllo pressorio urgente.', handover: '🚨 Proteggi assolutamente la FAV!', qId: 'c3_r3' }
    ],
    c3_epato: [
      { id: 'u3_e1', bedIdx: 0, title: 'Ematemesi massiva da rottura di varici esofagee', vitals: [{ l: 'PA', v: '82/48!', a: true }, { l: 'FC', v: '128 bpm', a: true }, { l: 'Vomito', v: 'Sangue vivo!', a: true }], labs: 'Hb crollata a 7,4 g/dL · Cirrosi con ipertensione portale.', handover: '🚨 Emergenza emorragica digestiva superiore!', qId: 'c3_e3' },
      { id: 'u3_e2', bedIdx: 2, title: 'Paracentesi evacuativa > 5,5 L con calo pressorio', vitals: [{ l: 'Drenato', v: '5,8 Litri!', a: true }, { l: 'PA', v: '96/58', a: true }, { l: 'FC', v: '106 bpm', a: true }], labs: 'Rischio disfunzione circolatoria post-paracentesi e IRA.', handover: '🚨 Quale espansore oncotico è indicato > 5 L?', qId: 'c3_e4' },
      { id: 'u3_e3', bedIdx: 0, title: 'Comparsa di flapping tremor e stato confusionale acuto', vitals: [{ l: 'GCS', v: '13 (Confuso)', a: true }, { l: 'Mani', v: 'Asterixis ++', a: true }, { l: 'NH₃', v: '165 µmol/L', a: true }], labs: 'Alvo chiuso da 3 giorni in paziente cirrotico.', handover: '🚨 Riconosci subito l’encefalopatia epatica!', qId: 'c3_e5' },
      { id: 'u3_e4', bedIdx: 2, title: 'Febbre 38,4°C e dolore addominale diffuso in cirrotico ascitico', vitals: [{ l: 'TC', v: '38,4 °C', a: true }, { l: 'FC', v: '112 bpm', a: true }, { l: 'Addome', v: 'Teso/Dolente', a: true }], labs: 'WBC 14.900/µL · PCR 135 mg/L · Ascite tesa.', handover: '🚨 Sospetta Peritonite Batterica Spontanea (SBP)!', qId: 'c3_e6' },
      { id: 'u3_e5', bedIdx: 1, title: 'Segno di Cullen/Grey-Turner in pancreatite severa', vitals: [{ l: 'PA', v: '88/54!', a: true }, { l: 'FC', v: '124 bpm', a: true }, { l: 'Cute', v: 'Ecchimosi fianchi', a: true }], labs: 'Hct in calo · Lipasi 1400 U/L · Dolore a sbarra 9/10.', handover: '🚨 Sospetta pancreatite acuta emorragica!', qId: 'c3_e8' },
      { id: 'u3_e6', bedIdx: 1, title: 'Rianimazione volemica urgente in pancreatite acuta', vitals: [{ l: 'PA', v: '98/62', a: true }, { l: 'FC', v: '114 bpm', a: true }, { l: 'Diuresi', v: '20 ml/h', a: true }], labs: 'Lipasi > 4x · Disidratazione nel terzo spazio.', handover: '🚨 Scegli il cristalloide di riferimento!', qId: 'c3_e7' }
    ],
    c3_pneumo: [
      { id: 'u3_p1', bedIdx: 1, title: 'Decannulazione accidentale di tracheostomia recente (3° gg)', vitals: [{ l: 'SpO₂', v: '83%!', a: true }, { l: 'FR', v: '32 atti/m', a: true }, { l: 'Cannula', v: 'FUORI SEDE!', a: true }], labs: 'Stoma confezionato da soli 3 giorni (tramite immaturo).', handover: '🚨 Emergenza vie aeree: agisci senza creare falso tramite!', qId: 'c3_p3' },
      { id: 'u3_p2', bedIdx: 0, title: 'Fallimento NIV in BPCO con narcosi da CO₂ (pH 7,24)', vitals: [{ l: 'pH', v: '7,24!', a: true }, { l: 'PaCO₂', v: '74 mmHg!', a: true }, { l: 'GCS', v: '10 (Soporoso)', a: true }], labs: 'EGA arterioso in peggioramento nonostante NIV in corso.', handover: '🚨 Acidosi respiratoria severa con sopore!', qId: 'c3_p5' },
      { id: 'u3_p3', bedIdx: 3, title: 'Dispnea acuta e dolore toracico puntorio post-toracentesi', vitals: [{ l: 'SpO₂', v: '87% AA', a: true }, { l: 'FC', v: '120 bpm', a: true }, { l: 'Torace', v: 'Dolore puntorio', a: true }], labs: 'Toracentesi evacuativa terminata 20 minuti fa.', handover: '🚨 Sospetto pneumotorace iatrogeno!', qId: 'c3_p7' },
      { id: 'u3_p4', bedIdx: 0, title: 'BPCO riacutizzata con O₂ al 100% e SpO₂ salita a 99%', vitals: [{ l: 'SpO₂', v: '99% (troppo!)', a: true }, { l: 'FR', v: '12 atti/m', a: true }, { l: 'PaCO₂', v: '62 mmHg ↑', a: true }], labs: 'Rischio peggioramento ipercapnia da iperossia.', handover: '🚨 Ripristina subito il target SpO₂ nella BPCO!', qId: 'c3_p1' },
      { id: 'u3_p5', bedIdx: 1, title: 'Tappo mucoso e pressione cuffia tracheo elevata (42 mmHg)', vitals: [{ l: 'Cuffia', v: '42 mmHg!', a: true }, { l: 'SpO₂', v: '89%', a: true }, { l: 'Secrezioni', v: 'Dense/Rumori', a: true }], labs: 'Rischio ischemia tracheale + necessità broncoaspirazione.', handover: '🚨 Applica i valori esatti di cuffia e aspirazione!', qId: 'c3_p2' },
      { id: 'u3_p6', bedIdx: 2, title: 'Eritema severo sul ponte nasale in paziente in NIV', vitals: [{ l: 'SpO₂', v: '92% NIV' }, { l: 'Naso', v: 'Ischemia/Arross.', a: true }, { l: 'Cinghie', v: 'Troppo strette', a: true }], labs: 'NIV continuativa da 14 ore con maschera oro-nasale.', handover: '🚨 Previeni subito la lesione da pressione da NIV!', qId: 'c3_p10' }
    ],
    c3_cardio: [
      { id: 'u3_k1', bedIdx: 0, title: 'Edema Polmonare Acuto (EPA) con espettorato schiumoso rosato', vitals: [{ l: 'SpO₂', v: '84% AA!', a: true }, { l: 'PA', v: '182/104', a: true }, { l: 'FR', v: '34 atti/m', a: true }], labs: 'Rantoli crepitanti diffusi · Ortopnea marcata.', handover: '🚨 Gestione immediata dell’Edema Polmonare Acuto!', qId: 'c3_k3' },
      { id: 'u3_k2', bedIdx: 1, title: 'Stravaso acuto durante infusione di chemioterapico vescicante', vitals: [{ l: 'Sito EV', v: 'Bruciore/Edema!', a: true }, { l: 'Ritorno', v: 'Assente', a: true }, { l: 'NRS', v: '8/10', a: true }], labs: 'Infusione chemioterapica in corso su CVP periferico.', handover: '🚨 Applica la sequenza salva-tessuto per stravaso!', qId: 'c3_k2' },
      { id: 'u3_k3', bedIdx: 1, title: 'Neutropenia febbrile (TC 38,4°C · Neutrofili 320/µL)', vitals: [{ l: 'TC', v: '38,4 °C!', a: true }, { l: 'FC', v: '116 bpm', a: true }, { l: 'Neutrof.', v: '320/µL!', a: true }], labs: '10° giorno post-chemioterapia · Brividi scuotenti.', handover: '🚨 Emergenza onco-ematologica: agisci entro 1 ora!', qId: 'c3_k4' },
      { id: 'u3_k4', bedIdx: 2, title: 'Dolore toracico oppressivo acuto irradiato al braccio SX', vitals: [{ l: 'NRS', v: '8/10 torace', a: true }, { l: 'PA', v: '148/90' }, { l: 'Stato', v: 'Sudore freddo', a: true }], labs: 'Sospetta Sindrome Coronarica Acuta / STEMI.', handover: '🚨 Rispetta il tempo-target per l’ECG 12 derivazioni!', qId: 'c3_k5' },
      { id: 'u3_k5', bedIdx: 3, title: 'Bradicardia 48 bpm + nausea e aloni gialli sotto digossina', vitals: [{ l: 'FC', v: '48 bpm!', a: true }, { l: 'K⁺', v: '3,0 mEq/L!', a: true }, { l: 'PA', v: '108/64' }], labs: 'Terapia con digossina in corso · Ipokaliemia da diuretico.', handover: '🚨 Sospetta intossicazione digitalica!', qId: 'c3_k6' },
      { id: 'u3_k6', bedIdx: 3, title: 'INR 6,8 con epistassi attiva e gengivorragia sotto Warfarin', vitals: [{ l: 'INR', v: '6,8!', a: true }, { l: 'PA', v: '112/68' }, { l: 'Emorragia', v: 'Epistassi attiva', a: true }], labs: 'Sovradosaggio TAO · Hb 10,8 g/dL.', handover: '🚨 Prepara subito l’antidoto specifico del Warfarin!', qId: 'c3_k10' }
    ]
  };

  var STUDY_SHEETS = [
    { id: 'c3_0', title: '00. Numeri d’Oro — Area Medica', html: '<div class="study-card"><h3>Soglie Chiave di Clinica 3</h3><div class="table-wrap"><table class="clin-table"><tr><th>Parametro</th><th>Valore Esatto</th></tr><tr><td>r-tPA ictus ischemico</td><td>Entro <strong>4,5 ore</strong> · PA pre-r-tPA &lt; <strong>185/110</strong></td></tr><tr><td>FeSS Stroke Unit</td><td>TC &gt;37,5°C · Glicemia · Swallow-test prima di OS</td></tr><tr><td>Ipoglicemia vigile</td><td><strong>15 g</strong> zuccheri semplici → ricontrolla a <strong>15 min</strong></td></tr><tr><td>Iperkaliemia / ECG</td><td><strong>K⁺ &gt; 5,0 mEq/L</strong> · Onde T appuntite → Calcio gluconato EV</td></tr><tr><td>IRC &amp; Dialisi</td><td>~<strong>1000 mL/die</strong> · Vit. B/C <strong>dopo</strong> dialisi · Chelanti <strong>ai pasti</strong></td></tr><tr><td>Paracentesi</td><td>&gt; <strong>5 L</strong> → <strong>Albumina EV</strong> · Svuota vescica prima</td></tr><tr><td>BPCO &amp; Tracheo</td><td>SpO₂ <strong>88–92%</strong> · Cuffia <strong>12–25 mmHg</strong> · Aspiraz. ≤ <strong>10–12 s</strong></td></tr><tr><td>Dolore toracico / Flushing</td><td>ECG 12 deriv. entro <strong>10 min</strong> · Flushing <strong>10 mL</strong> push-stop-push</td></tr></table></div></div>' },
    { id: 'c3_1', title: '01. Ictus & Stroke Unit', html: '<div class="study-card"><ul><li>FAST (Face, Arm, Speech, Time), NIHSS, finestra r-tPA <strong>≤ 4,5 ore</strong>, PA &lt; 185/110.</li><li>Protocollo <strong>FeSS</strong>: Febbre, Glicemia, Deglutizione (NPO fino a swallow-test!).</li><li>Edema cerebrale / PIC: testata <strong>25–30°</strong> collo in asse; anisocoria + calo GCS = erniazione.</li><li>Peggioramento durante r-tPA → <strong>STOP infusione</strong> + neurologo + TC urgente.</li></ul></div>' },
    { id: 'c3_2', title: '02. Diabete & Piede Diabetico', html: '<div class="study-card"><ul><li>Diagnosi: digiuno ≥126 mg/dL o HbA1c ≥6,5%. Solo <strong>rapide/ultrarapide</strong> in EV.</li><li>Ipoglicemia vigile: <strong>15 g</strong> zuccheri; incosciente: <strong>MAI OS</strong> → glucosio EV o glucagone IM.</li><li>DKA + insulina EV: monitora sempre <strong>K⁺</strong>! HHS (DM2 anziano): HGT &gt;600, disidratazione grave, no chetoni.</li><li>Piede neuropatico (caldo/insensibile) vs ischemico (freddo/dolente); mai scalzi o fonti di calore; rotazione siti contro lipodistrofie.</li></ul></div>' },
    { id: 'c3_3', title: '03. Nefrologia & Dialisi', html: '<div class="study-card"><ul><li>Iperkaliemia con onde T appuntite → <strong>Calcio gluconato EV</strong> subito per cardioprotezione, poi insulina+glucosio.</li><li><strong>FAV</strong>: MAI PA, prelievi o lacci sull’arto; controlla <strong>thrill</strong> (assente = trombosi!).</li><li>Dialisi peritoneale + liquido torbido = <strong>peritonite</strong>. Ipotensione intradialitica → stop UF + supino + fisiologica.</li><li>Vitamine B/C <strong>dopo</strong> dialisi; chelanti fosforo <strong>ai pasti</strong>.</li></ul></div>' },
    { id: 'c3_4', title: '04. Epatologia & Pancreatite', html: '<div class="study-card"><ul><li>Encefalopatia: inversione sonno-veglia, <strong>flapping tremor</strong>; lattulosio target <strong>2–3 scariche morbide/die</strong>.</li><li>Varici sanguinanti: vie aeree + 2 CVP larghi + emergenza endoscopica.</li><li>Paracentesi: svuota vescica prima; <strong>&gt; 5 L → Albumina EV</strong>. Febbre + ascite = <strong>SBP</strong>.</li><li>Pancreatite: dolore <strong>a sbarra</strong>, lipasi &gt;3x, Ringer lattato; Cullen/Grey-Turner = forma emorragica.</li></ul></div>' },
    { id: 'c3_5', title: '05. Pneumologia & Tracheostomia', html: '<div class="study-card"><ul><li>BPCO: target SpO₂ <strong>88–92%</strong> con <strong>Venturi</strong>, postura a tripode, labbra socchiuse.</li><li>NIV: pH &lt;7,25 + PaCO₂ ↑ + sopore = fallimento NIV; proteggi il <strong>ponte nasale</strong>.</li><li>Tracheo: cuffia <strong>12–25 mmHg</strong>, aspirazione <strong>≤ 10–12 s</strong> solo in retrazione, umidificazione HME; decannulazione &lt;7 gg → mai forzare falso tramite.</li><li>Cortisone inalatorio → sciacquare sempre la bocca. Post-toracentesi + dispnea → sospetta PNX.</li></ul></div>' },
    { id: 'c3_6', title: '06. Cardiologia, Oncologia & ECG', html: '<div class="study-card"><ul><li>EPA: seduto gambe giù + O₂/CPAP + diuretico EV. Dolore toracico → ECG 12 derivazioni entro <strong>10 min</strong>.</li><li>Digossina: FC apicale 1 min (stop &lt;60 bpm) + attenzione a <strong>ipokaliemia</strong>. Warfarin INR alto + emorragia → <strong>Vitamina K</strong>.</li><li>Flushing: <strong>10 mL push-stop-push</strong>. Stravaso chemio: ferma, aspira con ago in sede, no massaggio.</li><li>Neutropenia febbrile: emocolture + antibiotico EV entro <strong>1 ora</strong> (MAI via rettale).</li></ul></div>' }
  ];

  var MEDAL_LIST = [
    { id: 'neuro', name: 'Stroke Unit & Ictus', icon: '🧠' },
    { id: 'diab', name: 'Diabetologia & Piede', icon: '🩸' },
    { id: 'nefro', name: 'Nefrologia & Dialisi', icon: '🫘' },
    { id: 'epato', name: 'Epatologia & Pancreatite', icon: '🧬' },
    { id: 'pneumo', name: 'Pneumologia & Tracheo', icon: '🫁' },
    { id: 'cardio', name: 'Cardiologia & Oncologia', icon: '❤️' }
  ];

  var ROOMS = {
    c3_esterno: {
      name: 'PIAZZALE OSPEDALE CLINICA 3', isExterior: true,
      doors: [
        { x: 9, y: 5, to: 'c3_hall', tx: 10, ty: 11, label: 'INGRESSO', color: '#0284c7' },
        { x: 10, y: 5, to: 'c3_hall', tx: 10, ty: 11, label: 'INGRESSO', color: '#0284c7' }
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
    c3_hall: {
      name: 'HALL AREA MEDICA',
      floor: '#f8fafc', floorAlt: '#e2e8f0', wall: '#334155', wallTop: '#475569',
      pc: { x: 4, y: 3, sheetId: 'c3_0', label: 'PC Numeri d’Oro C3' },
      coffee: { x: 15, y: 3, label: 'Macchinetta del Caffè' },
      doors: [
        { x: 10, y: 1, to: 'c3_boss', tx: 10, ty: 11, label: 'BOSS CLINICO', color: '#dc2626' },
        { x: 1, y: 3, to: 'c3_neuro', tx: 17, ty: 7, label: 'STROKE', color: '#0284c7' },
        { x: 18, y: 3, to: 'c3_diab', tx: 2, ty: 7, label: 'DIABETE', color: '#d97706' },
        { x: 1, y: 7, to: 'c3_nefro', tx: 17, ty: 7, label: 'NEFRO', color: '#0d9488' },
        { x: 18, y: 7, to: 'c3_epato', tx: 2, ty: 7, label: 'EPATO', color: '#16a34a' },
        { x: 1, y: 11, to: 'c3_pneumo', tx: 17, ty: 7, label: 'PNEUMO', color: '#7c3aed' },
        { x: 18, y: 11, to: 'c3_cardio', tx: 2, ty: 7, label: 'CARDIO', color: '#ec4899' },
        { x: 10, y: 12, to: 'c3_esterno', tx: 10, ty: 7, label: 'USCITA', color: '#16a34a' }
      ],
      props: [
        { x: 9, y: 6, w: 3, h: 1, kind: 'reception', label: 'RECEPTION · INFO' },
        { x: 3, y: 2, kind: 'plant' }, { x: 16, y: 2, kind: 'plant' },
        { x: 5, y: 11, kind: 'chair' }, { x: 6, y: 11, kind: 'chair' },
        { x: 7, y: 2, kind: 'gel' }, { x: 12, y: 2, kind: 'gel' }
      ],
      npcs: [{ id: 'c3_rec', name: 'Nicole', role: 'Assistente Reception', x: 10, y: 5, style: 'receptionist', isGuide: true, qs: [] }]
    },
    c3_neuro: {
      name: 'STROKE UNIT & ICTUS', floor: '#eff6ff', floorAlt: '#dbeafe', wall: '#1d4ed8', wallTop: '#3b82f6', medal: 'neuro', medalName: 'Medaglia Stroke Unit',
      pc: { x: 7, y: 2, sheetId: 'c3_1', label: 'Postazione Inf. · PC Stroke' },
      labStation: { x: 10, y: 2, type: 'stroke', icon: '🧠', color: '#3b82f6', shortLabel: 'STROKE LAB', label: 'Stroke Lab · FAST & Finestra r-tPA' },
      egaMachine: { x: 13, y: 2, label: 'Analizzatore EGA / Esami' },
      doors: [{ x: 18, y: 7, to: 'c3_hall', tx: 2, ty: 3, label: 'HALL', color: '#334155' }],
      props: [
        { x: 5, y: 2, kind: 'cabinet' }, { x: 15, y: 2, kind: 'gel' }, { x: 16, y: 2, kind: 'bin' },
        { x: 3, y: 4, kind: 'bed' }, { x: 3, y: 9, kind: 'bed' }, { x: 15, y: 4, kind: 'bed' }, { x: 15, y: 10, kind: 'bed' },
        { x: 2, y: 4, kind: 'ecg' }, { x: 16, y: 4, kind: 'screen' },
        { x: 9, y: 11, kind: 'trolley' }, { x: 11, y: 11, kind: 'chair' }, { x: 12, y: 11, kind: 'chair' }
      ],
      npcs: [{ id: 'c3_doc_n', name: 'Dr. Zefiro', role: 'Neurologo · Medaglia', x: 10, y: 5, style: 'anesth', qs: WARD_QUESTIONS.c3_neuro }]
    },
    c3_diab: {
      name: 'DIABETOLOGIA & PIEDE DIABETICO', floor: '#fffbeb', floorAlt: '#fef3c7', wall: '#b45309', wallTop: '#f59e0b', medal: 'diab', medalName: 'Medaglia Diabetologia',
      pc: { x: 7, y: 2, sheetId: 'c3_2', label: 'Postazione Inf. · PC Diabete' },
      labStation: { x: 10, y: 2, type: 'glico', icon: '🩸', color: '#f59e0b', shortLabel: 'GLICO LAB', label: 'Glico Lab · HGT & Insuline' },
      egaMachine: { x: 13, y: 2, label: 'Analizzatore EGA / Esami' },
      doors: [{ x: 1, y: 7, to: 'c3_hall', tx: 17, ty: 3, label: 'HALL', color: '#334155' }],
      props: [
        { x: 5, y: 2, kind: 'cabinet' }, { x: 15, y: 2, kind: 'gel' }, { x: 16, y: 2, kind: 'bin' },
        { x: 4, y: 4, kind: 'bed' }, { x: 4, y: 10, kind: 'bed' }, { x: 16, y: 4, kind: 'bed' }, { x: 16, y: 10, kind: 'bed' },
        { x: 5, y: 4, kind: 'screen' }, { x: 15, y: 10, kind: 'ecg' },
        { x: 9, y: 11, kind: 'trolley' }, { x: 11, y: 11, kind: 'chair' }
      ],
      npcs: [{ id: 'c3_doc_d', name: 'Dott.ssa Iris', role: 'Diabetologa · Medaglia', x: 10, y: 5, style: 'stoma', qs: WARD_QUESTIONS.c3_diab }]
    },
    c3_nefro: {
      name: 'NEFROLOGIA & DIALISI', floor: '#ecfdf5', floorAlt: '#d1fae5', wall: '#0f766e', wallTop: '#14b8a6', medal: 'nefro', medalName: 'Medaglia Nefrologia',
      pc: { x: 7, y: 2, sheetId: 'c3_3', label: 'Postazione Inf. · PC Nefro' },
      labStation: { x: 10, y: 2, type: 'dialisi', icon: '🫘', color: '#14b8a6', shortLabel: 'DIALISI LAB', label: 'Dialisi Lab · FAV & Elettroliti' },
      egaMachine: { x: 13, y: 2, label: 'Analizzatore EGA / Esami' },
      doors: [{ x: 18, y: 7, to: 'c3_hall', tx: 2, ty: 7, label: 'HALL', color: '#334155' }],
      props: [
        { x: 5, y: 2, kind: 'cabinet' }, { x: 15, y: 2, kind: 'gel' }, { x: 16, y: 2, kind: 'crash' },
        { x: 3, y: 4, kind: 'bed' }, { x: 3, y: 9, kind: 'bed' }, { x: 15, y: 4, kind: 'bed' }, { x: 15, y: 10, kind: 'bed' },
        { x: 2, y: 4, kind: 'ecg' }, { x: 2, y: 9, kind: 'ecg' },
        { x: 9, y: 11, kind: 'trolley' }, { x: 11, y: 11, kind: 'chair' }, { x: 12, y: 11, kind: 'chair' }
      ],
      npcs: [{ id: 'c3_doc_r', name: 'Dr. Drago', role: 'Nefrologo · Medaglia', x: 10, y: 5, style: 'surgeon', qs: WARD_QUESTIONS.c3_nefro }]
    },
    c3_epato: {
      name: 'EPATOLOGIA & PANCREATITE', floor: '#f0fdf4', floorAlt: '#dcfce7', wall: '#166534', wallTop: '#22c55e', medal: 'epato', medalName: 'Medaglia Epatologia',
      pc: { x: 7, y: 2, sheetId: 'c3_4', label: 'Postazione Inf. · PC Epato' },
      labStation: { x: 10, y: 2, type: 'epato', icon: '🧬', color: '#22c55e', shortLabel: 'EPATO LAB', label: 'Epato Lab · Encefalopatia & Ascite' },
      egaMachine: { x: 13, y: 2, label: 'Analizzatore EGA / Esami' },
      doors: [{ x: 1, y: 7, to: 'c3_hall', tx: 17, ty: 7, label: 'HALL', color: '#334155' }],
      props: [
        { x: 5, y: 2, kind: 'cabinet' }, { x: 15, y: 2, kind: 'gel' }, { x: 16, y: 2, kind: 'bin' },
        { x: 4, y: 4, kind: 'bed' }, { x: 4, y: 10, kind: 'bed' }, { x: 16, y: 4, kind: 'bed' }, { x: 16, y: 10, kind: 'bed' },
        { x: 5, y: 4, kind: 'screen' }, { x: 15, y: 10, kind: 'ecg' },
        { x: 9, y: 11, kind: 'trolley' }, { x: 11, y: 11, kind: 'chair' }, { x: 12, y: 11, kind: 'chair' }
      ],
      npcs: [{ id: 'c3_doc_e', name: 'Dott.ssa Cometa', role: 'Epatologa · Medaglia', x: 10, y: 5, style: 'stoma', qs: WARD_QUESTIONS.c3_epato }]
    },
    c3_pneumo: {
      name: 'PNEUMOLOGIA & TRACHEO', floor: '#f5f3ff', floorAlt: '#ede9fe', wall: '#6d28d9', wallTop: '#8b5cf6', medal: 'pneumo', medalName: 'Medaglia Pneumologia',
      pc: { x: 7, y: 2, sheetId: 'c3_5', label: 'Postazione Inf. · PC Pneumo' },
      labStation: { x: 10, y: 2, type: 'pneumo', icon: '🫁', color: '#8b5cf6', shortLabel: 'PNEUMO LAB', label: 'Pneumo Lab · Venturi & Cuffia Tracheo' },
      egaMachine: { x: 13, y: 2, label: 'Analizzatore EGA / Esami' },
      doors: [{ x: 18, y: 7, to: 'c3_hall', tx: 2, ty: 11, label: 'HALL', color: '#334155' }],
      props: [
        { x: 5, y: 2, kind: 'cabinet' }, { x: 15, y: 2, kind: 'gel' }, { x: 16, y: 2, kind: 'bin' },
        { x: 3, y: 4, kind: 'bed' }, { x: 3, y: 9, kind: 'bed' }, { x: 15, y: 4, kind: 'bed' }, { x: 15, y: 10, kind: 'bed' },
        { x: 2, y: 4, kind: 'ecg' }, { x: 16, y: 4, kind: 'screen' },
        { x: 9, y: 11, kind: 'trolley' }, { x: 11, y: 11, kind: 'chair' }, { x: 12, y: 11, kind: 'chair' }
      ],
      npcs: [{ id: 'c3_doc_p', name: 'Dr. Atlante', role: 'Pneumologo · Medaglia', x: 10, y: 5, style: 'anesth', qs: WARD_QUESTIONS.c3_pneumo }]
    },
    c3_cardio: {
      name: 'CARDIOLOGIA & ONCOLOGIA', floor: '#fdf2f8', floorAlt: '#fce7f3', wall: '#9d174d', wallTop: '#ec4899', medal: 'cardio', medalName: 'Medaglia Cardio/Onco',
      pc: { x: 7, y: 2, sheetId: 'c3_6', label: 'Postazione Inf. · PC Cardio/Onco' },
      ecgTrainer: { x: 10, y: 2, label: 'Simulatore ECG · Cardio' },
      egaMachine: { x: 13, y: 2, label: 'Analizzatore EGA / Esami' },
      doors: [{ x: 1, y: 7, to: 'c3_hall', tx: 17, ty: 11, label: 'HALL', color: '#334155' }],
      props: [
        { x: 5, y: 2, kind: 'cabinet' }, { x: 15, y: 2, kind: 'gel' }, { x: 16, y: 2, kind: 'bin' },
        { x: 4, y: 4, kind: 'bed' }, { x: 5, y: 4, kind: 'ecg' },
        { x: 4, y: 10, kind: 'bed' }, { x: 5, y: 10, kind: 'ecg' },
        { x: 16, y: 4, kind: 'bed' }, { x: 15, y: 4, kind: 'ecg' },
        { x: 16, y: 10, kind: 'bed' }, { x: 15, y: 10, kind: 'ecg' },
        { x: 9, y: 11, kind: 'trolley' }, { x: 11, y: 11, kind: 'chair' }, { x: 12, y: 11, kind: 'chair' }
      ],
      npcs: [{ id: 'c3_doc_k', name: 'Dott.ssa Fenice', role: 'Cardio/Onco · Medaglia', x: 10, y: 5, style: 'surgeon', qs: WARD_QUESTIONS.c3_cardio }]
    },
    c3_boss: {
      name: 'BOSS CLINICO · CLINICA 3', floor: '#78350f', floorAlt: '#92400e', wall: '#451a03', wallTop: '#b45309',
      doors: [{ x: 10, y: 12, to: 'c3_hall', tx: 10, ty: 2, label: 'HALL', color: '#334155' }],
      props: [{ x: 3, y: 2, kind: 'plant' }, { x: 16, y: 2, kind: 'plant' }],
      npcs: [{ id: 'c3_boss_npc', name: 'BOSS CLINICO', role: 'Esame Finale (8 Round)', x: 10, y: 5, style: 'boss', isBoss: true, qs: ['c3_boss_1', 'c3_boss_2', 'c3_boss_3', 'c3_boss_4', 'c3_boss_5', 'c3_boss_6', 'c3_boss_7', 'c3_boss_8'] }]
    }
  };

  var BED_PATIENTS = {
    c3_neuro: [
      { x: 3, y: 4, name: 'Letto 1 — Sig. Andrea Stellari', role: 'Ictus ischemico · r-tPA', bedStyle: 'oxygen', hair: '#475569', qId: 'c3_n1', note: 'Finestra terapeutica r-tPA ≤ 4,5 ore e controllo PA < 185/110.' },
      { x: 3, y: 9, name: 'Letto 2 — Sig.ra Nicole Alba', role: 'Emiplegia SX · FeSS', bedStyle: 'normal', hair: '#92400e', qId: 'c3_n2', note: 'Monitora febbre, glicemia e deglutizione (swallow-test).' },
      { x: 15, y: 4, name: 'Letto 3 — Sig. Stefano Prati', role: 'Edema cerebrale · PIC', bedStyle: 'oxygen', hair: '#1e293b', qId: 'c3_n4', note: 'Testa letto a 25–30° e sorveglianza pupille/GCS.' },
      { x: 15, y: 10, name: 'Letto 4 — Sig.ra Nicole Cielo', role: 'Esiti TIA & Postura', bedStyle: 'normal', hair: '#cbd5e1', qId: 'c3_n10', note: 'Prevenzione piede equino con archetto alza-coperte.' }
    ],
    c3_diab: [
      { x: 4, y: 4, name: 'Letto 1 — Sig. Solis Brezza', role: 'DM1 · Insulina EV', bedStyle: 'normal', hair: '#3b2416', qId: 'c3_d1', note: 'Solo rapide o ultrarapide in EV; occhio al K⁺ in DKA.' },
      { x: 4, y: 10, name: 'Letto 2 — Sig.ra Gemma Nuvoletti', role: 'Ipoglicemia vigile', bedStyle: 'normal', hair: '#475569', qId: 'c3_d2', note: 'Regola del 15: 15 g zuccheri semplici → ricontrolla a 15 min.' },
      { x: 16, y: 4, name: 'Letto 3 — Sig. Vento Pietraluce', role: 'Piede diabetico', bedStyle: 'cast', hair: '#7c2d12', qId: 'c3_d5', note: 'Neuropatico (caldo/insensibile) vs ischemico (freddo/dolente).' },
      { x: 16, y: 10, name: 'Letto 4 — Sig.ra Perla Fioralba', role: 'Educazione autocura', bedStyle: 'normal', hair: '#0f172a', qId: 'c3_d7', note: 'Rotazione siti per evitare lipodistrofie e corretta conservazione.' }
    ],
    c3_nefro: [
      { x: 3, y: 4, name: 'Letto 1 — Sig. Scintilla Raggi', role: 'IRA oligurica · K⁺ alto', bedStyle: 'oxygen', hair: '#1e293b', qId: 'c3_r1', note: 'Onde T appuntite = iperkaliemia; cardioprotezione con calcio gluconato.' },
      { x: 3, y: 9, name: 'Letto 2 — Sig.ra Onda Smeraldi', role: 'IRC · Emodialisi & FAV', bedStyle: 'normal', hair: '#b45309', qId: 'c3_r2', note: 'Vitamine B/C dopo la dialisi; tutela assoluta della FAV.' },
      { x: 15, y: 4, name: 'Letto 3 — Sig. Quercia Marea', role: 'Restrizione idrica & P', bedStyle: 'normal', hair: '#64748b', qId: 'c3_r8', note: 'Chelanti del fosforo ai pasti e controllo peso quotidiano.' },
      { x: 15, y: 10, name: 'Letto 4 — Sig.ra Brina Coralli', role: 'Dialisi peritoneale', bedStyle: 'normal', hair: '#451a03', qId: 'c3_r5', note: 'Asepsi rigorosa e sorveglianza liquido torbido (peritonite).' }
    ],
    c3_epato: [
      { x: 4, y: 4, name: 'Letto 1 — Sig. Girasoli Lago', role: 'Cirrosi · Encefalopatia', bedStyle: 'normal', hair: '#7c2d12', qId: 'c3_e1', note: 'Target lattulosio: 2–3 scariche morbide/die; sorveglia asterixis.' },
      { x: 4, y: 10, name: 'Letto 2 — Sig.ra Fiamma Selva', role: 'Pancreatite acuta', bedStyle: 'normal', hair: '#334155', qId: 'c3_e2', note: 'Dolore epigastrico a sbarra e idratazione con Ringer lattato.' },
      { x: 16, y: 4, name: 'Letto 3 — Sig. Argento Nebbia', role: 'Ascite · Paracentesi', bedStyle: 'normal', hair: '#cbd5e1', qId: 'c3_e10', note: 'Svuotare vescica prima della paracentesi; >5 L valutare albumina.' },
      { x: 16, y: 10, name: 'Letto 4 — Sig.ra Cristalli Azzurri', role: 'Cirrosi · Coagulopatia', bedStyle: 'normal', hair: '#1e293b', qId: 'c3_e9', note: 'Precauzioni anti-emorragiche per INR elevato e piastrinopenia.' }
    ],
    c3_pneumo: [
      { x: 3, y: 4, name: 'Letto 1 — Sig. Drago Vento', role: 'BPCO riacutizzata', bedStyle: 'oxygen', hair: '#475569', qId: 'c3_p1', note: 'Target SpO₂ 88–92% (89–90%) con maschera di Venturi.' },
      { x: 3, y: 9, name: 'Letto 2 — Sig.ra Stella Brezza', role: 'Tracheostomia', bedStyle: 'oxygen', hair: '#cbd5e1', qId: 'c3_p2', note: 'Cuffia 12–25 mmHg, aspirazione ≤10–12 s e umidificazione HME.' },
      { x: 15, y: 4, name: 'Letto 3 — Sig. Solis Prati', role: 'BPCO · Inalatori & FKT', bedStyle: 'oxygen', hair: '#78350f', qId: 'c3_p8', note: 'Risciacquo orale dopo cortisone inalatorio e labbra socchiuse.' },
      { x: 15, y: 10, name: 'Letto 4 — Sig.ra Luce Marea', role: 'Post-toracentesi', bedStyle: 'normal', hair: '#3b2416', qId: 'c3_p7', note: 'Sorveglianza dispnea acuta e dolore toracico (sospetto PNX).' }
    ],
    c3_cardio: [
      { x: 4, y: 4, name: 'Letto 1 — Sig. Raggi Fiamma', role: 'Scompenso · Accesso EV', bedStyle: 'oxygen', hair: '#7c2d12', qId: 'c3_k1', note: 'Flushing pulsatile 10 mL push-stop-push e controllo peso.' },
      { x: 4, y: 10, name: 'Letto 2 — Sig.ra Perla Onda', role: 'Chemio · Stravaso/Mucosite', bedStyle: 'drain', hair: '#1e293b', qId: 'c3_k2', note: 'Ferma, aspira con ago in sede, no massaggio; igiene orale delicata.' },
      { x: 16, y: 4, name: 'Letto 3 — Sig. Cielo Argento', role: 'Post-PCI · TR Band', bedStyle: 'normal', hair: '#b45309', qId: 'c3_k7', note: 'Controllo ematoma, polso distale e PA/FC.' },
      { x: 16, y: 10, name: 'Letto 4 — Sig.ra Gemma Stellari', role: 'FA · Digossina & TAO', bedStyle: 'normal', hair: '#64748b', qId: 'c3_k6', note: 'Controllo FC apicale 1 min, K⁺ e INR.' }
    ]
  };

  var CCE_DATA = {
    c3_neuro: [
      { bed: 'Letto 1', patient: 'Sig. Andrea Stellari (67 anni)', dx: 'Ictus ischemico ACM SX', op: 'Valutazione trombolisi r-tPA', day: 'Fase superacuta (2h)', vitals: [{ l: 'PA', v: '168/92 mmHg' }, { l: 'FC', v: '86 bpm' }, { l: 'SpO₂', v: '97% O₂' }, { l: 'NIHSS', v: '9', a: true }], labs: 'TC negativa per emorragia · INR 1,05 · PLT 240k.', devices: 'CVP 18G · Monitor ECG/SpO₂ · Sponde imbottite.', handover: 'Verificare finestra 4,5h, PA < 185/110 e protocollo FeSS.' },
      { bed: 'Letto 2', patient: 'Sig.ra Nicole Alba (74 anni)', dx: 'Emiplegia SX post-ictus', op: 'Stroke Care & Riabilitazione', day: '2ª giornata', vitals: [{ l: 'PA', v: '142/84 mmHg' }, { l: 'TC', v: '37,8°C', a: true }, { l: 'Swallow', v: 'Da testare', a: true }], labs: 'Glicemia 138 mg/dL · GB 9.400/µL.', devices: 'CVP 20G · Archetto anti-equino.', handover: 'Trattare TC >37,5°C; NPO fino a swallow-test.' },
      { bed: 'Letto 3', patient: 'Sig. Stefano Prati (71 anni)', dx: 'Edema cerebrale perilesionale', op: 'Osmoterapia & PIC', day: '1ª giornata', vitals: [{ l: 'Testa', v: '30°' }, { l: 'PA', v: '156/88 mmHg' }, { l: 'Pupille', v: 'Isocoriche' }], labs: 'Na⁺ 141 mEq/L · Osmolarità 298.', devices: 'CVP 18G · CV con urinometro.', handover: 'Monitorare GCS, pupille (anisocoria!) e diuresi oraria.' },
      { bed: 'Letto 4', patient: 'Sig.ra Nicole Cielo (63 anni)', dx: 'TIA emisferico', op: 'Prevenzione secondaria', day: '1ª giornata', vitals: [{ l: 'PA', v: '130/80 mmHg' }, { l: 'FC', v: '74 bpm' }, { l: 'SpO₂', v: '99% AA' }], labs: 'Eco-TSA: stenosi lieve · LDL 112.', devices: 'Telemetria continua.', handover: 'Educazione aderenza antiaggreganti e controllo PA.' }
    ],
    c3_diab: [
      { bed: 'Letto 1', patient: 'Sig. Solis Brezza (58 anni)', dx: 'DM1 in chetoacidosi lieve', op: 'Protocollo insulinico EV', day: '1ª giornata', vitals: [{ l: 'HGT', v: '164 mg/dL' }, { l: 'K⁺', v: '4,1 mEq/L' }, { l: 'FC', v: '92 bpm' }], labs: 'Chetonemia 1,2 mmol/L · pH 7,36.', devices: 'Pompa insulina rapida · 2 CVP.', handover: 'Solo rapide/ultrarapide in EV; monitoraggio orario HGT e K⁺.' },
      { bed: 'Letto 2', patient: 'Sig.ra Gemma Nuvoletti (69 anni)', dx: 'Piede neuropatico', op: 'Scarico & medicazione', day: 'Controllo', vitals: [{ l: 'Piede', v: 'Caldo/Insensibile' }, { l: 'HGT', v: '128 mg/dL' }], labs: 'HbA1c 7,2% · Sensibilità assente.', devices: 'Tutore di scarico.', handover: 'Ispezione quotidiana piedi; mai scalzi o fonti di calore.' },
      { bed: 'Letto 3', patient: 'Sig. Vento Pietraluce (62 anni)', dx: 'Piede ischemico', op: 'Valutazione vascolare', day: '2ª giornata', vitals: [{ l: 'Piede', v: 'Freddo/Dolente', a: true }, { l: 'Indice ABI', v: '0,62', a: true }], labs: 'Colesterolo TOT 228 mg/dL.', devices: 'Controllo polsi pedidi.', handover: 'NON applicare fonti di calore dirette; valutazione vascolare.' },
      { bed: 'Letto 4', patient: 'Sig.ra Perla Fioralba (55 anni)', dx: 'DM2 scompensato', op: 'Educazione autocura', day: '1ª giornata', vitals: [{ l: 'HGT', v: '132 mg/dL' }, { l: 'PA', v: '128/78' }], labs: 'HbA1c 6,8% · Creatinina 0,8.', devices: 'Penna insulina basale.', handover: 'Rotazione siti per prevenire lipodistrofie e corretta conservazione.' }
    ],
    c3_nefro: [
      { bed: 'Letto 1', patient: 'Sig. Scintilla Raggi (66 anni)', dx: 'IRA oligurica', op: 'Monitoraggio elettrolitico', day: '1ª giornata', vitals: [{ l: 'K⁺', v: '5,8 mEq/L', a: true }, { l: 'Diuresi', v: '15 mL/h', a: true }, { l: 'PA', v: '152/86' }], labs: 'Creatinina 4,2 mg/dL · Urea 148.', devices: 'CV · ECG continuo.', handover: 'Allerta iperkaliemia: onde T appuntite → calcio gluconato EV.' },
      { bed: 'Letto 2', patient: 'Sig.ra Onda Smeraldi (73 anni)', dx: 'IRC stadio 5D', op: 'Post-emodialisi', day: '3ª giornata', vitals: [{ l: 'Peso', v: '68,2 kg' }, { l: 'PA', v: '136/82' }, { l: 'FAV SX', v: 'Thrill ++' }], labs: 'Hb 10,2 g/dL · PTH 290.', devices: 'FAV arto SX (VIETATO PA/prelievi!).', handover: 'Vitamine B e C DOPO la seduta; controllo thrill a ogni turno.' },
      { bed: 'Letto 3', patient: 'Sig. Quercia Marea (70 anni)', dx: 'IRC anurica', op: 'Restrizione idrica & P', day: '2ª giornata', vitals: [{ l: 'Bilancio', v: '+200 mL' }, { l: 'P', v: '5,4 mg/dL', a: true }], labs: 'Ca 8,6 mg/dL · Na⁺ 138.', devices: 'Chelanti fosforo ai pasti.', handover: 'Limite idrico ~1000 mL/die se anurico.' },
      { bed: 'Letto 4', patient: 'Sig.ra Brina Coralli (60 anni)', dx: 'Dialisi peritoneale', op: 'Cambio sacca CAPD', day: '4ª giornata', vitals: [{ l: 'TC', v: '36,7°C' }, { l: 'Addome', v: 'Trattabile' }], labs: 'Liquido peritoneale limpido.', devices: 'Catetere di Tenckhoff.', handover: 'Asepsi rigorosa; segnalare subito liquido torbido.' }
    ],
    c3_epato: [
      { bed: 'Letto 1', patient: 'Sig. Girasoli Lago (59 anni)', dx: 'Cirrosi · Encefalopatia G1', op: 'Terapia lattulosio', day: '2ª giornata', vitals: [{ l: 'Alvo', v: '2 scariche' }, { l: 'NH₃', v: 'In calo' }, { l: 'GCS', v: '14' }], labs: 'INR 1,7 · Alb 2,6 · Bilirubina 3,1.', devices: 'CVP 18G.', handover: 'Target 2–3 evacuazioni morbide/die; sorveglia flapping tremor.' },
      { bed: 'Letto 2', patient: 'Sig.ra Fiamma Selva (54 anni)', dx: 'Pancreatite acuta', op: 'Digiuno & Ringer EV', day: '1ª giornata', vitals: [{ l: 'NRS', v: '6/10', a: true }, { l: 'FC', v: '96 bpm' }, { l: 'PA', v: '118/72' }], labs: 'Lipasi >3x · Amilasi 640.', devices: 'Ringer lattato EV.', handover: 'Dolore epigastrico a sbarra; controllo bilancio e segni emorragici.' },
      { bed: 'Letto 3', patient: 'Sig. Argento Nebbia (65 anni)', dx: 'Ascite tesa', op: 'Paracentesi evacuativa', day: '3ª giornata', vitals: [{ l: 'PA', v: '112/70' }, { l: 'FC', v: '82 bpm' }], labs: 'Albumina EV se > 5 L drenati.', devices: 'Medicazione compressiva.', handover: 'Svuotare vescica prima della procedura; controllo PV e febbre (SBP).' },
      { bed: 'Letto 4', patient: 'Sig.ra Cristalli Azzurri (61 anni)', dx: 'Epatopatia cronica', op: 'Educazione & sicurezza', day: '5ª giornata', vitals: [{ l: 'INR', v: '2,0', a: true }, { l: 'TC', v: '36,6°C' }], labs: 'PLT 62.000/µL · AST/ALT in calo.', devices: 'Precauzioni anti-emorragiche.', handover: 'Astensione alcolica, NO FANS, compressione lunga post-prelievo.' }
    ],
    c3_pneumo: [
      { bed: 'Letto 1', patient: 'Sig. Drago Vento (75 anni)', dx: 'BPCO riacutizzata', op: 'Ossigenoterapia Venturi 28%', day: '1ª giornata', vitals: [{ l: 'SpO₂', v: '90%' }, { l: 'FR', v: '22 atti/m' }, { l: 'Postura', v: 'Tripode' }], labs: 'PaCO₂ 52 mmHg · pH 7,38.', devices: 'Maschera Venturi.', handover: 'Target SpO₂ 88–92%; respirazione a labbra socchiuse.' },
      { bed: 'Letto 2', patient: 'Sig.ra Stella Brezza (68 anni)', dx: 'Tracheostomia', op: 'Gestione cannula', day: '4ª giornata', vitals: [{ l: 'Cuffia', v: '20 mmHg' }, { l: 'SpO₂', v: '96%' }], labs: 'Secrezioni fluide.', devices: 'Filtro HME · Controcannula scorta.', handover: 'Cuffia 12–25 mmHg · Aspirazione ≤10–12 s.' },
      { bed: 'Letto 3', patient: 'Sig. Solis Prati (62 anni)', dx: 'Polmonite / BPCO', op: 'Terapia inalatoria & NIV', day: '2ª giornata', vitals: [{ l: 'TC', v: '37,1°C' }, { l: 'FR', v: '19 atti/m' }], labs: 'PCR in calo · GB 9.800.', devices: 'Spacer + ICS.', handover: 'Sciacquare bocca dopo ICS; proteggere ponte nasale in NIV.' },
      { bed: 'Letto 4', patient: 'Sig.ra Luce Marea (70 anni)', dx: 'Versamento pleurico', op: 'Post-toracentesi', day: '1ª giornata', vitals: [{ l: 'SpO₂', v: '95%' }, { l: 'PA', v: '126/78' }], labs: 'RX torace: riduzione versamento.', devices: 'Medicazione sterile.', handover: 'Sorveglianza dispnea acuta e dolore toracico (sospetto PNX).' }
    ],
    c3_cardio: [
      { bed: 'Letto 1', patient: 'Sig. Raggi Fiamma (72 anni)', dx: 'Scompenso cardiaco NYHA III', op: 'Terapia diuretica', day: '2ª giornata', vitals: [{ l: 'SpO₂', v: '95% O₂' }, { l: 'Peso', v: '+1,2 kg', a: true }, { l: 'PA', v: '146/86' }], labs: 'BNP elevato · K⁺ 3,9.', devices: 'CPAP al bisogno · CV.', handover: 'Semiseduto, bilancio idrico e peso quotidiano.' },
      { bed: 'Letto 2', patient: 'Sig.ra Perla Onda (56 anni)', dx: 'K mammella · Chemio EV', op: 'Ciclo infusivo', day: 'Day-Hospital', vitals: [{ l: 'PA', v: '124/76' }, { l: 'Sito', v: 'Indenne' }], labs: 'GB 4.200/µL · Neutrofili 2.100.', devices: 'PICC / Port.', handover: 'Sorveglianza stravaso, mucosite e febbre in neutropenia.' },
      { bed: 'Letto 3', patient: 'Sig. Cielo Argento (64 anni)', dx: 'Post-PCI', op: 'Monitoraggio accesso', day: '0ª giornata', vitals: [{ l: 'Polso', v: 'Presente' }, { l: 'PA', v: '128/74' }], labs: 'Troponina in discesa.', devices: 'TR Band / CVP.', handover: 'Flushing pulsatile 10 mL push-stop-push; controllo ematoma.' },
      { bed: 'Letto 4', patient: 'Sig.ra Gemma Stellari (69 anni)', dx: 'FA parossistica', op: 'Telemetria & TAO', day: '1ª giornata', vitals: [{ l: 'FC', v: '84 bpm' }, { l: 'INR', v: '2,4' }], labs: 'Elettroliti nella norma.', devices: 'ECG continuo.', handover: 'Controllo FC apicale per digossina e INR per warfarin.' }
    ]
  };

  var AMBIENT_STAFF = {
    c3_esterno: [{ id: 'c3_ext_1', name: 'Passante', role: 'Cittadino', style: 'visitor', speed: 0.36, wps: [[5, 11], [15, 11]], wpIdx: 0, x: 5 * TILE, y: 11 * TILE, dir: 'right', msg: 'Buono studio! Entra nell’ospedale per il turno di Clinica 3.' }],
    c3_hall: [
      { id: 'c3_oss_1', name: 'OSS Nicole', role: 'Operatrice Socio-Sanitaria', style: 'oss', speed: 0.38, wps: [[4, 8], [7, 8], [7, 10], [4, 10]], wpIdx: 0, x: 4 * TILE, y: 8 * TILE, dir: 'right', msg: 'Ricorda il protocollo FeSS in Stroke Unit: febbre, glicemia e deglutizione!' },
      { id: 'c3_res_1', name: 'Dr. Stefano', role: 'Specializzando Medicina', style: 'resident', speed: 0.40, wps: [[8, 3], [12, 3], [12, 4], [8, 4]], wpIdx: 0, x: 8 * TILE, y: 3 * TILE, dir: 'down', msg: 'Ogni reparto di Clinica 3 ha un minigioco dedicato, 10 domande uniche, 6 urgenze reali ed esami EGA/sangue mirati!' }
    ],
    c3_neuro: [{ id: 'c3_a_n', name: 'OSS Andrea', role: 'Supporto Stroke', style: 'oss', speed: 0.36, wps: [[6, 9], [12, 9]], wpIdx: 0, x: 6 * TILE, y: 9 * TILE, dir: 'right', msg: 'Allineamento posturale e archetto per evitare il piede equino. Prova anche lo Stroke Lab!' }],
    c3_diab: [{ id: 'c3_a_d', name: 'Inf. Nicole', role: 'Infermiera Diabete', style: 'nurse', speed: 0.36, wps: [[6, 9], [12, 9]], wpIdx: 0, x: 6 * TILE, y: 9 * TILE, dir: 'right', msg: 'Solo insuline rapide o ultrarapide in endovena! Usa il Glico Lab per esercitarti.' }],
    c3_nefro: [{ id: 'c3_a_r', name: 'Inf. Stefano', role: 'Infermiere Dialisi', style: 'nurse', speed: 0.36, wps: [[6, 9], [12, 9]], wpIdx: 0, x: 6 * TILE, y: 9 * TILE, dir: 'right', msg: 'Le vitamine B e C si danno sempre dopo la dialisi e la FAV non si tocca mai!' }],
    c3_epato: [{ id: 'c3_a_e', name: 'OSS Alba', role: 'Supporto Epato', style: 'oss', speed: 0.36, wps: [[6, 9], [12, 9]], wpIdx: 0, x: 6 * TILE, y: 9 * TILE, dir: 'right', msg: 'Lattulosio: target 2–3 scariche morbide al giorno. C’è anche l’Epato Lab sul bancone!' }],
    c3_pneumo: [{ id: 'c3_a_p', name: 'Inf. Corallo', role: 'Infermiere Pneumo', style: 'nurse', speed: 0.36, wps: [[6, 9], [12, 9]], wpIdx: 0, x: 6 * TILE, y: 9 * TILE, dir: 'right', msg: 'Nella BPCO target SpO₂ 88–92% con Venturi. Regola la cuffia nel Pneumo Lab!' }],
    c3_cardio: [{ id: 'c3_a_k', name: 'Inf. Perla', role: 'Infermiera Cardio/Onco', style: 'nurse', speed: 0.36, wps: [[6, 9], [12, 9]], wpIdx: 0, x: 6 * TILE, y: 9 * TILE, dir: 'right', msg: 'Flushing pulsatile 10 mL push-stop-push, ECG Lab sul bancone ed esami mirati!' }]
  };

  var ROAMING_PATIENTS = {
    c3_hall: [
      { id: 'c3_p_h1', name: 'Sig. Stefano Onda', role: 'Paziente Area Medica', style: 'patient', speed: 0.35, runSpeed: 1.8, wps: [[5, 5], [7, 5], [7, 7]], wpIdx: 0, x: 5 * TILE, y: 5 * TILE, dir: 'down', state: 'roam', doctorTarget: { x: 10 * TILE, y: 3 * TILE }, qId: 'c3_d1', altQIds: ['c3_d9', 'c3_k9', 'c3_p6'], asked: false, bubble: '', intro: 'Scusi, quale insulina può essere somministrata in vena?' },
      { id: 'c3_f_h1', name: 'Familiare di Nicole', role: 'Familiare', style: 'visitor', speed: 0.34, runSpeed: 1.8, wps: [[13, 8], [16, 8], [16, 10]], wpIdx: 0, x: 13 * TILE, y: 8 * TILE, dir: 'left', state: 'roam', doctorTarget: { x: 10 * TILE, y: 3 * TILE }, qId: 'c3_n2', altQIds: ['c3_n7', 'c3_e10', 'c3_r9'], asked: false, bubble: '', intro: 'Cosa controlla il protocollo FeSS nelle prime 72 ore?' }
    ],
    c3_neuro: [{ id: 'c3_f_n1', name: 'Familiare di Andrea', role: 'Familiare Stroke Unit', style: 'visitor', speed: 0.34, runSpeed: 1.75, wps: [[6, 7], [12, 7]], wpIdx: 0, x: 6 * TILE, y: 7 * TILE, dir: 'right', state: 'roam', doctorTarget: { x: 10 * TILE, y: 5 * TILE }, qId: 'c3_n1', altQIds: ['c3_n7', 'c3_n9'], asked: false, bubble: '', intro: 'Entro quante ore si può fare la trombolisi r-tPA?' }],
    c3_diab: [{ id: 'c3_p_d1', name: 'Sig.ra Nicole Raggi', role: 'Paziente Diabetica', style: 'patient2', speed: 0.34, runSpeed: 1.75, wps: [[7, 7], [12, 7]], wpIdx: 0, x: 7 * TILE, y: 7 * TILE, dir: 'right', state: 'roam', doctorTarget: { x: 10 * TILE, y: 5 * TILE }, qId: 'c3_d2', altQIds: ['c3_d6', 'c3_d10'], asked: false, bubble: '', intro: 'Se ho un’ipoglicemia e sono vigile, cosa devo prendere?' }],
    c3_nefro: [{ id: 'c3_f_r1', name: 'Familiare di Solis', role: 'Familiare Dialisi', style: 'visitor', speed: 0.34, runSpeed: 1.75, wps: [[6, 7], [12, 7]], wpIdx: 0, x: 6 * TILE, y: 7 * TILE, dir: 'right', state: 'roam', doctorTarget: { x: 10 * TILE, y: 5 * TILE }, qId: 'c3_r2', altQIds: ['c3_r8', 'c3_r9'], asked: false, bubble: '', intro: 'Le vitamine B e C le prende prima o dopo la dialisi?' }],
    c3_epato: [{ id: 'c3_p_e1', name: 'Sig. Andrea Nebbia', role: 'Paziente Cirrotico', style: 'patient', speed: 0.34, runSpeed: 1.75, wps: [[7, 7], [12, 7]], wpIdx: 0, x: 7 * TILE, y: 7 * TILE, dir: 'right', state: 'roam', doctorTarget: { x: 10 * TILE, y: 5 * TILE }, qId: 'c3_e1', altQIds: ['c3_e9', 'c3_e10'], asked: false, bubble: '', intro: 'Quante scariche morbide al giorno servono col lattulosio?' }],
    c3_pneumo: [{ id: 'c3_p_p1', name: 'Sig. Stefano Brina', role: 'Paziente BPCO', style: 'patient', speed: 0.34, runSpeed: 1.75, wps: [[6, 7], [12, 7]], wpIdx: 0, x: 6 * TILE, y: 7 * TILE, dir: 'right', state: 'roam', doctorTarget: { x: 10 * TILE, y: 5 * TILE }, qId: 'c3_p1', altQIds: ['c3_p4', 'c3_p9'], asked: false, bubble: '', intro: 'A quanto tenete la saturazione O₂ nella BPCO riacutizzata?' }],
    c3_cardio: [{ id: 'c3_p_k1', name: 'Sig.ra Alba Fiamma', role: 'Paziente Oncologica', style: 'patient2', speed: 0.34, runSpeed: 1.75, wps: [[7, 7], [12, 7]], wpIdx: 0, x: 7 * TILE, y: 7 * TILE, dir: 'right', state: 'roam', doctorTarget: { x: 10 * TILE, y: 5 * TILE }, qId: 'c3_k2', altQIds: ['c3_k8', 'c3_k9'], asked: false, bubble: '', intro: 'Cosa fate subito se sospettate uno stravaso di chemio?' }]
  };

  var NEW_PATIENT_POOL = {
    c3_neuro: [
      { bedData: { shortName: 'Sig.ra Perla Vento', role: 'Nuovo ingresso · Stroke Care', bedStyle: 'oxygen', hair: '#7c2d12', qId: 'c3_n7', note: 'Nuovo ingresso: sorveglianza FeSS, neglect e spalla plegica.' }, cceData: { patient: 'Sig.ra Perla Vento (68 anni)', dx: 'Ictus emisferico DX', op: 'Monitoraggio Stroke Unit', day: 'Nuovo ingresso', vitals: [{ l: 'PA', v: '154/86' }, { l: 'SpO₂', v: '97%' }], labs: 'TC negativa per emorragia', devices: 'CVP 18G · Archetto.', handover: 'Swallow-test prima di OS e protezione lato plegico.' } }
    ],
    c3_diab: [
      { bedData: { shortName: 'Sig. Solis Quercia', role: 'Nuovo ingresso · DM2', bedStyle: 'normal', hair: '#475569', qId: 'c3_d9', note: 'Nuovo ingresso: educazione conservazione insulina e cura piedi.' }, cceData: { patient: 'Sig. Solis Quercia (61 anni)', dx: 'DM2 in ottimizzazione', op: 'Controllo glicemico', day: 'Nuovo ingresso', vitals: [{ l: 'HGT', v: '148 mg/dL' }, { l: 'PA', v: '130/78' }], labs: 'HbA1c 7,6%', devices: 'Penna insulina.', handover: 'Rotazione siti e regola del 15.' } }
    ],
    c3_nefro: [
      { bedData: { shortName: 'Sig.ra Gemma Lago', role: 'Nuovo ingresso · IRC', bedStyle: 'normal', hair: '#3b2416', qId: 'c3_r9', note: 'Nuovo ingresso: monitoraggio bilancio idrico, K⁺ e FAV.' }, cceData: { patient: 'Sig.ra Gemma Lago (70 anni)', dx: 'IRC stadio 5', op: 'Gestione dialitica', day: 'Nuovo ingresso', vitals: [{ l: 'PA', v: '140/82' }, { l: 'K⁺', v: '4,6 mEq/L' }], labs: 'Crea 5,1 mg/dL', devices: 'FAV SX intatta.', handover: 'Controllare thrill a ogni turno.' } }
    ],
    c3_epato: [
      { bedData: { shortName: 'Sig. Andrea Raggi', role: 'Nuovo ingresso · Cirrosi', bedStyle: 'normal', hair: '#64748b', qId: 'c3_e5', note: 'Nuovo ingresso: sorveglianza encefalopatia e sanguinamenti.' }, cceData: { patient: 'Sig. Andrea Raggi (63 anni)', dx: 'Cirrosi compensata', op: 'Monitoraggio epatico', day: 'Nuovo ingresso', vitals: [{ l: 'PA', v: '120/74' }, { l: 'GCS', v: '15' }], labs: 'INR 1,5 · Bilirubina 2,2', devices: 'CVP 18G.', handover: 'Controllare alvo, asterixis e precauzioni anti-emorragiche.' } }
    ],
    c3_pneumo: [
      { bedData: { shortName: 'Sig.ra Nicole Brezza', role: 'Nuovo ingresso · BPCO', bedStyle: 'oxygen', hair: '#92400e', qId: 'c3_p4', note: 'Nuovo ingresso: Venturi calibrata e labbra socchiuse.' }, cceData: { patient: 'Sig.ra Nicole Brezza (72 anni)', dx: 'BPCO riacutizzata lieve', op: 'O₂ Venturi 28%', day: 'Nuovo ingresso', vitals: [{ l: 'SpO₂', v: '90%' }, { l: 'FR', v: '20 atti/m' }], labs: 'EGA stabile', devices: 'Venturi 28%.', handover: 'Mantenere target SpO₂ 88–92%.' } }
    ],
    c3_cardio: [
      { bedData: { shortName: 'Sig. Stefano Smeraldi', role: 'Nuovo ingresso · Cardio', bedStyle: 'oxygen', hair: '#1e293b', qId: 'c3_k9', note: 'Nuovo ingresso: peso quotidiano, telemetria e bilancio.' }, cceData: { patient: 'Sig. Stefano Smeraldi (66 anni)', dx: 'Scompenso cronico', op: 'Ottimizzazione terapia', day: 'Nuovo ingresso', vitals: [{ l: 'PA', v: '128/78' }, { l: 'FC', v: '76 bpm' }], labs: 'BNP in calo · K⁺ 4,1', devices: 'Telemetria ECG.', handover: 'Peso mattutino quotidiano e controllo diuresi.' } }
    ]
  };

  /* Missioni EGA & Esami del Sangue mirate per ogni reparto di Clinica 3 */
  var WARD_EGA_CASES = {
    c3_neuro: [
      {
        id: 'ega3_n1', bedIdx: 0, reqType: 'venoso', isDanger: true,
        focus: 'coagulazione e glicemia pre-r-tPA',
        title: 'Stroke Unit · Controindicazione Emorragica & Ipoglicemia',
        summary: 'INR 2,6 · Piastrine 68.000/µL · Glicemia 44 mg/dL · Na⁺ 139 mEq/L',
        params: [
          { name: 'INR', measured: '2,6', range: '0,8 – 1,2 (pre-r-tPA < 1,7)', status: 'crit' },
          { name: 'Piastrine (PLT)', measured: '68.000 /µL', range: '150.000 – 450.000 /µL', status: 'crit' },
          { name: 'Glicemia', measured: '44 mg/dL', range: '70 – 100 mg/dL', status: 'crit' },
          { name: 'Sodio (Na⁺)', measured: '139 mEq/L', range: '135 – 145 mEq/L', status: 'ok' }
        ],
        explanation: 'INR > 1,7 e piastrine < 100.000/µL controindicano la trombolisi r-tPA per altissimo rischio emorragico; inoltre l’ipoglicemia severa (44 mg/dL) può simulare un ictus ("stroke mimic") e va corretta subito!'
      },
      {
        id: 'ega3_n2', bedIdx: 2, reqType: 'venoso', isDanger: true,
        focus: 'elettroliti e osmolarità in edema cerebrale',
        title: 'Stroke Unit · Iponatriemia Critica & Rischio Edema',
        summary: 'Na⁺ 121 mEq/L · K⁺ 4,0 mEq/L · Glicemia 248 mg/dL · Osmolarità 256 mOsm/L',
        params: [
          { name: 'Sodio (Na⁺)', measured: '121 mEq/L', range: '135 – 145 mEq/L', status: 'crit' },
          { name: 'Potassio (K⁺)', measured: '4,0 mEq/L', range: '3,5 – 5,0 mEq/L', status: 'ok' },
          { name: 'Glicemia', measured: '248 mg/dL', range: '70 – 100 mg/dL (FeSS < 180)', status: 'high' },
          { name: 'Osmolarità', measured: '256 mOsm/L', range: '275 – 295 mOsm/L', status: 'low' }
        ],
        explanation: 'Iponatriemia grave (<125 mEq/L) con ipo-osmolarità aggrava drasticamente l’edema cerebrale (rischio convulsioni/erniazione), e la glicemia >180 mg/dL peggiora l’outcome secondo il protocollo FeSS.'
      },
      {
        id: 'ega3_n3', bedIdx: 3, reqType: 'venoso', isDanger: false,
        focus: 'controllo pre-dimissione TIA',
        title: 'Stroke Unit · Profilo Ematico Stabile',
        summary: 'INR 1,05 · PLT 235.000/µL · Glicemia 98 mg/dL · Na⁺ 140 mEq/L',
        params: [
          { name: 'INR', measured: '1,05', range: '0,8 – 1,2', status: 'ok' },
          { name: 'Piastrine (PLT)', measured: '235.000 /µL', range: '150.000 – 450.000 /µL', status: 'ok' },
          { name: 'Glicemia', measured: '98 mg/dL', range: '70 – 100 mg/dL', status: 'ok' },
          { name: 'Sodio (Na⁺)', measured: '140 mEq/L', range: '135 – 145 mEq/L', status: 'ok' }
        ],
        explanation: 'Coagulazione, piastrine, glicemia ed elettroliti sono pienamente nei range fisiologici normali.'
      }
    ],
    c3_diab: [
      {
        id: 'ega3_d1', bedIdx: 0, reqType: 'arterioso', isDanger: true,
        focus: 'EGA, chetoni e potassio in sospetta DKA',
        title: 'Diabetologia · Chetoacidosi Diabetica (DKA) + Ipokaliemia',
        summary: 'pH 7,18 · HCO₃⁻ 11 mEq/L · PaCO₂ 24 mmHg · K⁺ 3,1 mEq/L · Glicemia 445 mg/dL',
        params: [
          { name: 'pH arterioso', measured: '7,18', range: '7,35 – 7,45', status: 'crit' },
          { name: 'HCO₃⁻', measured: '11 mEq/L', range: '22 – 26 mEq/L', status: 'crit' },
          { name: 'PaCO₂', measured: '24 mmHg', range: '35 – 45 mmHg', status: 'low' },
          { name: 'Potassio (K⁺)', measured: '3,1 mEq/L', range: '3,5 – 5,0 mEq/L', status: 'crit' },
          { name: 'Glicemia', measured: '445 mg/dL', range: '70 – 100 mg/dL', status: 'crit' }
        ],
        explanation: 'Acidosi metabolica grave (DKA) con compenso respiratorio (Kussmaul: PaCO₂ 24). ATTENZIONE: K⁺ è 3,1 mEq/L — va reintegrato PRIMA/insieme all’insulina EV per evitare arresto cardiaco!'
      },
      {
        id: 'ega3_d2', bedIdx: 3, reqType: 'venoso', isDanger: true,
        focus: 'glicemia e osmolarità in DM2 anziano',
        title: 'Diabetologia · Sindrome Iperosmolare Iperglicemica (HHS)',
        summary: 'Glicemia 760 mg/dL · Osmolarità 344 mOsm/L · Na⁺ 154 mEq/L · Creatinina 2,4 mg/dL',
        params: [
          { name: 'Glicemia', measured: '760 mg/dL', range: '70 – 100 mg/dL', status: 'crit' },
          { name: 'Osmolarità', measured: '344 mOsm/L', range: '275 – 295 mOsm/L', status: 'crit' },
          { name: 'Sodio (Na⁺)', measured: '154 mEq/L', range: '135 – 145 mEq/L', status: 'high' },
          { name: 'Creatinina', measured: '2,4 mg/dL', range: '0,6 – 1,2 mg/dL', status: 'high' }
        ],
        explanation: 'Emergenza iperosmolare (HHS) con disidratazione severa e danno renale pre-renale: priorità assoluta a reidratazione EV controllata ed elettroliti.'
      },
      {
        id: 'ega3_d3', bedIdx: 1, reqType: 'venoso', isDanger: false,
        focus: 'controllo compenso glicemico & elettroliti',
        title: 'Diabetologia · Profilo Glicometabolico Stabile',
        summary: 'Glicemia 112 mg/dL · K⁺ 4,2 mEq/L · Na⁺ 138 mEq/L · Creatinina 0,9 mg/dL',
        params: [
          { name: 'Glicemia', measured: '112 mg/dL', range: '70 – 140 mg/dL (target degente)', status: 'ok' },
          { name: 'Potassio (K⁺)', measured: '4,2 mEq/L', range: '3,5 – 5,0 mEq/L', status: 'ok' },
          { name: 'Sodio (Na⁺)', measured: '138 mEq/L', range: '135 – 145 mEq/L', status: 'ok' },
          { name: 'Creatinina', measured: '0,9 mg/dL', range: '0,6 – 1,2 mg/dL', status: 'ok' }
        ],
        explanation: 'Profilo glicemico, elettroliti e funzione renale sono stabili e ben compensati.'
      }
    ],
    c3_nefro: [
      {
        id: 'ega3_r1', bedIdx: 0, reqType: 'venoso', isDanger: true,
        focus: 'potassio e funzione renale in IRA',
        title: 'Nefrologia · Iperkaliemia Critica & IRA Severa',
        summary: 'K⁺ 6,6 mEq/L · Creatinina 4,9 mg/dL · Urea 168 mg/dL · Emoglobina 8,1 g/dL',
        params: [
          { name: 'Potassio (K⁺)', measured: '6,6 mEq/L', range: '3,5 – 5,0 mEq/L', status: 'crit' },
          { name: 'Creatinina', measured: '4,9 mg/dL', range: '0,6 – 1,2 mg/dL', status: 'crit' },
          { name: 'Urea (Azotemia)', measured: '168 mg/dL', range: '15 – 45 mg/dL', status: 'crit' },
          { name: 'Emoglobina (Hb)', measured: '8,1 g/dL', range: '12,0 – 16,5 g/dL', status: 'low' }
        ],
        explanation: 'Iperkaliemia critica (>6,0 mEq/L) a rischio fibrillazione ventricolare/asistolia: monitor ECG continuo, Calcio gluconato EV subito + insulina/glucosio e valutazione dialisi urgente.'
      },
      {
        id: 'ega3_r2', bedIdx: 2, reqType: 'arterioso', isDanger: true,
        focus: 'EGA per acidosi metabolica uremica',
        title: 'Nefrologia · Acidosi Metabolica Uremica Severa',
        summary: 'pH 7,24 · HCO₃⁻ 14 mEq/L · PaCO₂ 31 mmHg · K⁺ 5,9 mEq/L',
        params: [
          { name: 'pH arterioso', measured: '7,24', range: '7,35 – 7,45', status: 'crit' },
          { name: 'HCO₃⁻', measured: '14 mEq/L', range: '22 – 26 mEq/L', status: 'crit' },
          { name: 'PaCO₂', measured: '31 mmHg', range: '35 – 45 mmHg', status: 'low' },
          { name: 'Potassio (K⁺)', measured: '5,9 mEq/L', range: '3,5 – 5,0 mEq/L', status: 'high' }
        ],
        explanation: 'Acidosi metabolica uremica scompensata con iperkaliemia associata: il rene non elimina gli acidi fissi né il potassio.'
      },
      {
        id: 'ega3_r3', bedIdx: 1, reqType: 'venoso', isDanger: false,
        focus: 'controllo elettrolitico post-dialisi',
        title: 'Nefrologia · Elettroliti Post-Dialisi Stabilizzati',
        summary: 'K⁺ 4,1 mEq/L · Na⁺ 138 mEq/L · Ca²⁺ 9,1 mg/dL · Fosforo 4,0 mg/dL',
        params: [
          { name: 'Potassio (K⁺)', measured: '4,1 mEq/L', range: '3,5 – 5,0 mEq/L', status: 'ok' },
          { name: 'Sodio (Na⁺)', measured: '138 mEq/L', range: '135 – 145 mEq/L', status: 'ok' },
          { name: 'Calcio (Ca²⁺)', measured: '9,1 mg/dL', range: '8,5 – 10,2 mg/dL', status: 'ok' },
          { name: 'Fosforo (P)', measured: '4,0 mg/dL', range: '2,5 – 4,5 mg/dL', status: 'ok' }
        ],
        explanation: 'Quadro elettrolitico ben riequilibrato dopo la seduta dialitica, nessuna urgenza acuta.'
      }
    ],
    c3_epato: [
      {
        id: 'ega3_e1', bedIdx: 0, reqType: 'venoso', isDanger: true,
        focus: 'ammonio e coagulazione nel cirrotico',
        title: 'Epatologia · Iperammoniemia & Coagulopatia Severa',
        summary: 'Ammonio (NH₃) 172 µmol/L · INR 2,3 · Piastrine 52.000/µL · Bilirubina 4,8 mg/dL',
        params: [
          { name: 'Ammonio (NH₃)', measured: '172 µmol/L', range: '15 – 45 µmol/L', status: 'crit' },
          { name: 'INR', measured: '2,3', range: '0,8 – 1,2', status: 'crit' },
          { name: 'Piastrine (PLT)', measured: '52.000 /µL', range: '150.000 – 450.000 /µL', status: 'crit' },
          { name: 'Bilirubina Tot.', measured: '4,8 mg/dL', range: '0,3 – 1,2 mg/dL', status: 'high' }
        ],
        explanation: 'Iperammoniemia severa (encefalopatia porto-sistemica attiva → lattulosio!) associata a coagulopatia e piastrinopenia ad altissimo rischio emorragico.'
      },
      {
        id: 'ega3_e2', bedIdx: 1, reqType: 'venoso', isDanger: true,
        focus: 'enzimi pancreatici e calcio in pancreatite acuta',
        title: 'Pancreatite · Pancreatite Acuta Severa + Ipocalcemia',
        summary: 'Lipasi 1.480 U/L · Amilasi 920 U/L · PCR 178 mg/L · Calcio 7,4 mg/dL',
        params: [
          { name: 'Lipasi sierica', measured: '1.480 U/L', range: '10 – 60 U/L', status: 'crit' },
          { name: 'Amilasi sierica', measured: '920 U/L', range: '25 – 100 U/L', status: 'crit' },
          { name: 'PCR', measured: '178 mg/L', range: '< 5 mg/L', status: 'crit' },
          { name: 'Calcio (Ca²⁺)', measured: '7,4 mg/dL', range: '8,5 – 10,2 mg/dL', status: 'low' }
        ],
        explanation: 'Lipasi > 3x, PCR elevatissima e ipocalcemia (da saponificazione lipidica) indicano pancreatite acuta severa: Ringer lattato EV, controllo dolore e sorveglianza shock!'
      },
      {
        id: 'ega3_e3', bedIdx: 3, reqType: 'venoso', isDanger: false,
        focus: 'controllo epatico di routine',
        title: 'Epatologia · Profilo Epato-Pancreatico Stabile',
        summary: 'Ammonio 34 µmol/L · Lipasi 42 U/L · INR 1,15 · Bilirubina 1,0 mg/dL',
        params: [
          { name: 'Ammonio (NH₃)', measured: '34 µmol/L', range: '15 – 45 µmol/L', status: 'ok' },
          { name: 'Lipasi sierica', measured: '42 U/L', range: '10 – 60 U/L', status: 'ok' },
          { name: 'INR', measured: '1,15', range: '0,8 – 1,2', status: 'ok' },
          { name: 'Bilirubina Tot.', measured: '1,0 mg/dL', range: '0,3 – 1,2 mg/dL', status: 'ok' }
        ],
        explanation: 'Tutti i principali indici di funzionalità epatica e pancreatica rientrano nei limiti fisiologici.'
      }
    ],
    c3_pneumo: [
      {
        id: 'ega3_p1', bedIdx: 0, reqType: 'arterioso', isDanger: true,
        focus: 'EGA arterioso in BPCO riacutizzata',
        title: 'Pneumologia · Acidosi Respiratoria Scompensata (Narcosi CO₂)',
        summary: 'pH 7,24 · PaCO₂ 72 mmHg · HCO₃⁻ 30 mEq/L · PaO₂ 54 mmHg',
        params: [
          { name: 'pH arterioso', measured: '7,24', range: '7,35 – 7,45', status: 'crit' },
          { name: 'PaCO₂', measured: '72 mmHg', range: '35 – 45 mmHg', status: 'crit' },
          { name: 'HCO₃⁻', measured: '30 mEq/L', range: '22 – 26 mEq/L', status: 'high' },
          { name: 'PaO₂', measured: '54 mmHg', range: '80 – 100 mmHg', status: 'crit' }
        ],
        explanation: 'Grave acidosi respiratoria acuta su cronica (HCO₃⁻ già aumentati come compenso cronico) con ipossiemia severa (<60 mmHg): rischio narcosi da CO₂ e arresto respiratorio, urgenza NIV/rianimatore!'
      },
      {
        id: 'ega3_p2', bedIdx: 3, reqType: 'arterioso', isDanger: true,
        focus: 'EGA post-toracentesi per dispnea improvvisa',
        title: 'Pneumologia · Ipossiemia Acuta & Alcalosi Respiratoria (Sospetto PNX)',
        summary: 'pH 7,49 · PaCO₂ 28 mmHg · PaO₂ 56 mmHg · HCO₃⁻ 23 mEq/L',
        params: [
          { name: 'pH arterioso', measured: '7,49', range: '7,35 – 7,45', status: 'high' },
          { name: 'PaCO₂', measured: '28 mmHg', range: '35 – 45 mmHg', status: 'low' },
          { name: 'PaO₂', measured: '56 mmHg', range: '80 – 100 mmHg', status: 'crit' },
          { name: 'HCO₃⁻', measured: '23 mEq/L', range: '22 – 26 mEq/L', status: 'ok' }
        ],
        explanation: 'Ipossiemia acuta con tachipnea/iperventilazione (PaCO₂ 28, pH 7,49) post-toracentesi: quadro compatibile con pneumotorace iatrogeno o embolia polmonare, serve O₂ e RX torace immediato!'
      },
      {
        id: 'ega3_p3', bedIdx: 1, reqType: 'arterioso', isDanger: false,
        focus: 'EGA di controllo in paziente stabile',
        title: 'Pneumologia · EGA Arterioso nella Norma',
        summary: 'pH 7,40 · PaCO₂ 39 mmHg · HCO₃⁻ 24 mEq/L · PaO₂ 92 mmHg',
        params: [
          { name: 'pH arterioso', measured: '7,40', range: '7,35 – 7,45', status: 'ok' },
          { name: 'PaCO₂', measured: '39 mmHg', range: '35 – 45 mmHg', status: 'ok' },
          { name: 'HCO₃⁻', measured: '24 mEq/L', range: '22 – 26 mEq/L', status: 'ok' },
          { name: 'PaO₂', measured: '92 mmHg', range: '80 – 100 mmHg', status: 'ok' }
        ],
        explanation: 'Scambi gassosi ed equilibrio acido-base perfettamente nella norma.'
      }
    ],
    c3_cardio: [
      {
        id: 'ega3_k1', bedIdx: 1, reqType: 'venoso', isDanger: true,
        focus: 'emocromo e indici di flogosi post-chemioterapia',
        title: 'Oncologia · Neutropenia Febbrile Critica',
        summary: 'Neutrofili 280/µL · GB 700/µL · PCR 152 mg/L · Piastrine 88.000/µL',
        params: [
          { name: 'Neutrofili (ANC)', measured: '280 /µL', range: '1.800 – 7.500 /µL (Crit. < 500)', status: 'crit' },
          { name: 'Globuli Bianchi', measured: '700 /µL', range: '4.000 – 10.000 /µL', status: 'crit' },
          { name: 'PCR', measured: '152 mg/L', range: '< 5 mg/L', status: 'crit' },
          { name: 'Piastrine (PLT)', measured: '88.000 /µL', range: '150.000 – 450.000 /µL', status: 'low' }
        ],
        explanation: 'Neutropenia severa (<500/µL) con PCR elevatissima: emergenza infettiva oncologica! Isolamento protettivo, emocolture e antibiotico EV entro 1 ora (MAI manovre rettali).'
      },
      {
        id: 'ega3_k2', bedIdx: 3, reqType: 'venoso', isDanger: true,
        focus: 'INR, potassio e troponina in Cardio',
        title: 'Cardiologia · Sovradosaggio Warfarin & Ipokaliemia Digitalica',
        summary: 'INR 6,8 · K⁺ 2,9 mEq/L · Troponina hs 148 ng/L · Hb 9,4 g/dL',
        params: [
          { name: 'INR (TAO FA)', measured: '6,8', range: '2,0 – 3,0 (Target TAO)', status: 'crit' },
          { name: 'Potassio (K⁺)', measured: '2,9 mEq/L', range: '3,5 – 5,0 mEq/L', status: 'crit' },
          { name: 'Troponina hs', measured: '148 ng/L', range: '< 14 ng/L', status: 'crit' },
          { name: 'Emoglobina (Hb)', measured: '9,4 g/dL', range: '12,0 – 16,0 g/dL', status: 'low' }
        ],
        explanation: 'INR sovraterapeutico critico (rischio emorragia maggiore → stop Warfarin + Vitamina K!), ipokaliemia grave che scatena tossicità da digossina/aritmie e troponina elevata (danno miocardico).'
      },
      {
        id: 'ega3_k3', bedIdx: 2, reqType: 'venoso', isDanger: false,
        focus: 'controllo cardio-oncologico di routine',
        title: 'Cardio/Onco · Profilo Ematico in Target',
        summary: 'INR 2,4 (in TAO) · K⁺ 4,2 mEq/L · Troponina 8 ng/L · Neutrofili 3.200/µL',
        params: [
          { name: 'INR (TAO FA)', measured: '2,4', range: '2,0 – 3,0 (Target TAO)', status: 'ok' },
          { name: 'Potassio (K⁺)', measured: '4,2 mEq/L', range: '3,5 – 5,0 mEq/L', status: 'ok' },
          { name: 'Troponina hs', measured: '8 ng/L', range: '< 14 ng/L', status: 'ok' },
          { name: 'Neutrofili (ANC)', measured: '3.200 /µL', range: '1.800 – 7.500 /µL', status: 'ok' }
        ],
        explanation: 'INR perfettamente in range terapeutico TAO (2,0–3,0), potassio, troponina e neutrofili normali.'
      }
    ]
  };

  var EGA_CASES = [
    WARD_EGA_CASES.c3_pneumo[0],
    WARD_EGA_CASES.c3_pneumo[2],
    WARD_EGA_CASES.c3_nefro[0],
    WARD_EGA_CASES.c3_diab[0],
    WARD_EGA_CASES.c3_cardio[0],
    WARD_EGA_CASES.c3_cardio[2]
  ];

  /* Minigiochi Interattivi per i 5 reparti non-Cardio di Clinica 3 (Cardiologia ha ECG Lab) */
  var WARD_LABS = {
    c3_neuro: [
      {
        id: 'lab3_n1', title: 'Finestra Trombolisi r-tPA & Soglia PA',
        hours: 2.3,
        signs: [{ l: 'FAST', v: 'Emiparesi DX + Afasia', a: true }, { l: 'TC Encefalo', v: 'No emorragia' }, { l: 'PA attuale', v: '196/114 mmHg!', a: true }, { l: 'Esordio', v: '2,3 ore fa' }],
        q: 'Il paziente è dentro la finestra di 4,5 ore e la TC esclude emorragia, ma la PA è 196/114 mmHg. Cosa devi fare PRIMA di avviare l’infusione di r-tPA?',
        opts: ['Avviare comunque r-tPA subito', 'Ridurre prima la PA su prescrizione sotto 185/110 mmHg (e mantenerla < 180/105 durante/dopo) per ridurre il rischio di emorragia cerebrale', 'Far bere acqua al paziente per calmarlo', 'Aspettare altre 4 ore'],
        ans: 1,
        explain: 'La trombolisi sistemica è indicata entro 4,5 ore ma richiede obbligatoriamente PA < 185/110 mmHg prima dell’avvio (e < 180/105 durante e nelle 24h successive).',
        tip: 'r-tPA = Finestra ≤ 4,5 ore + PA pre-infusione < 185/110 mmHg!'
      },
      {
        id: 'lab3_n2', title: 'Peggioramento Acuto Durante r-tPA',
        hours: 3.1,
        signs: [{ l: 'r-tPA', v: 'In infusione!', a: true }, { l: 'Sintomo', v: 'Cefalea violenta + Vomito', a: true }, { l: 'GCS', v: 'Scende da 15 a 11', a: true }, { l: 'PA', v: '202/116', a: true }],
        q: 'Durante l’infusione di r-tPA il paziente manifesta improvvisamente cefalea esplosiva, vomito e calo del GCS. Prima azione infermieristica?',
        opts: ['Terminare la sacca per non sprecare il farmaco', 'Interrompere IMMEDIATAMENTE l’infusione di r-tPA, allertare il neurologo, rilevare PV/pupille e preparare per TC encefalo urgente', 'Dare paracetamolo per bocca', 'Mettere il letto in Trendelenburg'],
        ans: 1,
        explain: 'Cefalea acuta, vomito e calo neurologico durante r-tPA sono il quadro classico della trasformazione emorragica intracranica: stop immediato e TC urgente.',
        tip: 'Peggioramento durante r-tPA = STOP INFUSIONE + Neurologo + TC urgente!'
      },
      {
        id: 'lab3_n3', title: 'Protocollo FeSS & Screening Deglutizione',
        hours: 5.5,
        signs: [{ l: 'TC', v: '38,1 °C!', a: true }, { l: 'HGT', v: '214 mg/dL', a: true }, { l: 'Swallow-test', v: 'NON ESEGUITO', a: true }, { l: 'Richiesta', v: 'Chiede acqua', a: true }],
        q: 'Il paziente (fuori finestra r-tPA) ha febbre 38,1°C, HGT 214 mg/dL e chiede un bicchiere d’acqua prima dello swallow-test. Quale condotta rispetta il protocollo FeSS?',
        opts: ['Dare acqua con cannuccia e antipiretico in compresse', 'Mantenere NPO assoluto (niente acqua né farmaci OS) fino allo swallow-test validato e trattare attivamente febbre e iperglicemia per via parenterale su prescrizione', 'Ignorare febbre e glicemia nelle prime 72 ore', 'Dare solo liquidi freddi'],
        ans: 1,
        explain: 'FeSS = Fever, Sugar, Swallowing: nelle prime 72h gestire febbre >37,5°C e iperglicemia e mantenere NPO assoluto finché lo swallow-test non conferma deglutizione sicura.',
        tip: 'FeSS = Febbre + Glicemia + NPO fino a SWALLOW-TEST positivo!'
      }
    ],
    c3_diab: [
      {
        id: 'lab3_d1', title: 'Ipoglicemia Sintomatica in Paziente Vigile',
        hgt: 52, statusText: 'Paziente vigile, sudorazione, tremori, in grado di deglutire',
        q: 'Il glucometro mostra 52 mg/dL in un paziente diabetico vigile e collaborante. Quale protocollo applichi?',
        opts: ['Somministrare 15 g di zuccheri semplici OS (es. 3 bustine zucchero o 125 mL succo) e ricontrollare HGT dopo 15 minuti', 'Iniettare insulina rapida SC', 'Far mangiare un’insalata ricca di fibre', 'Aspettare il pasto dopo 2 ore'],
        ans: 0,
        explain: 'La Regola del 15 prevede 15 g di zuccheri semplici a rapido assorbimento e controllo HGT a 15 minuti (ripetere se ancora <70 mg/dL; poi carboidrati complessi).',
        tip: 'Ipoglicemia vigile = REGOLA DEL 15 (15 g zuccheri → ricontrolla a 15 min)!'
      },
      {
        id: 'lab3_d2', title: 'Ipoglicemia Severa in Paziente Incosciente',
        hgt: 36, statusText: 'Paziente SOPOROSO / NON collaborante · CVP 18G pervio in sede',
        q: 'Il glucometro segna 36 mg/dL e il paziente non risponde adeguatamente (soporoso). Cosa fai IMMEDIATAMENTE?',
        opts: ['Forzare succo zuccherato per bocca con un cucchiaino', 'MAI nulla per bocca (rischio ab ingestis): infondere glucosio EV ipertonico su prescrizione (o glucagone IM/nasale se senza accesso) e rivalutare HGT a 10–15 min', 'Somministrare insulina basale glargine', 'Lasciarlo dormire al buio'],
        ans: 1,
        explain: 'Nel paziente incosciente/soporoso la via orale è vietata per altissimo rischio di aspirazione nelle vie aeree: serve glucosio EV o glucagone IM/nasale.',
        tip: 'Ipoglicemia incosciente = MAI PER BOCCA → Glucosio EV o Glucagone IM!'
      },
      {
        id: 'lab3_d3', title: 'Iperglicemia da DKA & Scelta Insulina EV',
        hgt: 448, statusText: 'Chetoacidosi (DKA) · Respiro di Kussmaul · K⁺ 3,2 mEq/L',
        q: 'Il medico prescrive terapia insulinica endovenosa in pompa per DKA. Quale insulina si può usare EV e quale elettrolita va controllato/corretto con massima priorità?',
        opts: ['Insulina glargine EV ignorando gli elettroliti', 'SOLO insulina rapida/ultrarapida in EV, controllando e reintegrando prima/insieme il Potassio (K⁺) perché l’insulina lo sposta nelle cellule causando aritmie', 'Insulina NPH torbida in bolo rapido', 'Qualsiasi penna premiscelata in vena'],
        ans: 1,
        explain: 'Solo le insuline rapide/ultrarapide limpide possono andare in vena; in DKA l’insulina abbassa rapidamente la kaliemia con rischio arresto cardiaco se K⁺ < 3,3 mEq/L.',
        tip: 'Insulina EV = SOLO rapida/ultrarapida + Controlla SEMPRE il K⁺ in DKA!'
      }
    ],
    c3_nefro: [
      {
        id: 'lab3_r1', title: 'Sorveglianza Accesso Dialitico (FAV)',
        signs: [{ l: 'FAV Braccio SX', v: 'THRILL ASSENTE!', a: true }, { l: 'Soffio', v: 'NON UDIBILE!', a: true }, { l: 'Arto SX', v: 'Lieve dolore locale', a: true }, { l: 'Prossima dialisi', v: 'Domani' }],
        q: 'Al controllo di inizio turno sulla Fistola Artero-Venosa (FAV) sinistra non senti più il fremito ("thrill") né il soffio. Cosa significa e come agisci?',
        opts: ['È normale tra una dialisi e l’altra', 'Sospetta trombosi acuta della FAV: avvisare IMMEDIATAMENTE nefrologo/chirurgo vascolare (e ricordare MAI PA/prelievi su quel braccio)', 'Misurare subito la pressione sul braccio della FAV per riattivarla', 'Applicare un laccio emostatico stretto'],
        ans: 1,
        explain: 'La scomparsa del thrill indica interruzione acuta del flusso (trombosi della FAV): un intervento precoce può salvare l’accesso vascolare salvavita del paziente.',
        tip: 'FAV senza THRILL = SOSPETTA TROMBOSI → Avvisa SUBITO il medico!'
      },
      {
        id: 'lab3_r2', title: 'Iperkaliemia Critica con Alterazioni ECG',
        signs: [{ l: 'Potassio (K⁺)', v: '6,8 mEq/L!', a: true }, { l: 'Monitor ECG', v: 'Onde T a tenda + QRS ↑', a: true }, { l: 'Diuresi', v: '10 mL/h', a: true }, { l: 'FC', v: '52 bpm', a: true }],
        q: 'Con K⁺ 6,8 mEq/L e onde T alte appuntite al monitor, quale farmaco prescritto agisce in 1–3 minuti per proteggere subito il miocardio dall’arresto?',
        opts: ['Calcio gluconato EV (stabilizza subito la membrana cardiaca), seguito da insulina+glucosio / salbutamolo e rimozione K⁺', 'Potassio cloruro in bolo EV', 'Solo acqua per bocca', 'Vitamina B12'],
        ans: 0,
        explain: 'Il Calcio gluconato EV non abbassa il K⁺ sierico ma antagonizza in pochi minuti la tossicità miocardica prevenendo FV/asistolia; subito dopo si sposta ed elimina il K⁺.',
        tip: 'K⁺ critico + ECG alterato = CALCIO GLUCONATO EV subito per proteggere il cuore!'
      },
      {
        id: 'lab3_r3', title: 'Emergenza in Dialisi Peritoneale (CAPD)',
        signs: [{ l: 'Scarico CAPD', v: 'LIQUIDO TORBIDO!', a: true }, { l: 'TC', v: '38,4 °C', a: true }, { l: 'Addome', v: 'Dolore diffuso', a: true }, { l: 'Catetere', v: 'Tenckhoff in sede' }],
        q: 'Durante il cambio sacca di dialisi peritoneale il liquido drenato appare nettamente torbido con febbre e dolore addominale. Quale complicanza sospetti e come agisci?',
        opts: ['Normale variazione del filtrato', 'Peritonite da dialisi peritoneale: conservare la sacca, raccogliere campione in asepsi per conta cellulare/coltura e avvisare subito il nefrologo per antibiotico intraperitoneale', 'Semplice stipsi', 'Disconnettere il catetere lasciandolo aperto'],
        ans: 1,
        explain: 'Il liquido peritoneale torbido associato a dolore addominale/febbre è il segno cardine della peritonite in CAPD e richiede coltura e terapia antibiotica tempestiva.',
        tip: 'CAPD + Liquido torbido + Dolore = PERITONITE → Campione sterile + Nefrologo!'
      }
    ],
    c3_epato: [
      {
        id: 'lab3_e1', title: 'Gestione Encefalopatia Epatica & Lattulosio',
        signs: [{ l: 'Neuro', v: 'Confuso + Asterixis ++', a: true }, { l: 'Ammonio', v: '168 µmol/L!', a: true }, { l: 'Alvo', v: 'Chiuso da 3 gg!', a: true }, { l: 'Terapia', v: 'Lattulosio OS/clisma' }],
        q: 'Paziente cirrotico con flapping tremor (asterixis) e iperammoniemia: qual è il target clinico della terapia con lattulosio?',
        opts: ['Ottenere 2–3 evacuazioni al giorno di feci morbide per intrappolare ed eliminare l’ammonio (NH₃)', 'Indurre almeno 10 scariche acquose profuse', 'Bloccare completamente l’alvo con loperamide', 'Sospendere ogni idratazione'],
        ans: 0,
        explain: 'Il lattulosio acidifica il lume colico convertendo NH₃ in NH₄⁺ non assorbibile. Il target sono 2–3 scariche morbide/die evitando diarrea profusa che causerebbe disidratazione/ipokaliemia.',
        tip: 'Lattulosio in encefalopatia = Target 2–3 scariche morbide/die!'
      },
      {
        id: 'lab3_e2', title: 'Paracentesi Evacuativa di Grande Volume',
        signs: [{ l: 'Ascite', v: 'Tesa · Drenati 5,8 L!', a: true }, { l: 'PA', v: '94/56 mmHg', a: true }, { l: 'FC', v: '108 bpm', a: true }, { l: 'Pre-procedura', v: 'Vescica svuotata ✓' }],
        q: 'Dopo una paracentesi evacuativa > 5 litri la PA tende a scendere. Quale infusione EV è raccomandata su prescrizione per prevenire disfunzione circolatoria e sindrome epatorenale?',
        opts: ['Albumina umana EV (6–8 g per ogni litro drenato) monitorando PA, FC e sito di puntura', 'Solo soluzione glucosata 5%', 'Diuretico EV ad alte dosi immediato', 'Nessuna infusione'],
        ans: 0,
        explain: 'Svuotare > 5 L di ascite richiama rapidamente fluidi nel peritoneo riducendo la volemia efficace: l’albumina ripristina la pressione oncotica proteggendo rene e circolo.',
        tip: 'Paracentesi > 5 L = ALBUMINA EV (e SVUOTA LA VESCICA prima della puntura)!'
      },
      {
        id: 'lab3_e3', title: 'Pancreatite Acuta Severa & Segni Emorragici',
        signs: [{ l: 'Dolore', v: 'Epigastrico a sbarra 9/10', a: true }, { l: 'Cute', v: 'Cullen / Grey-Turner!', a: true }, { l: 'PA', v: '88/54 mmHg!', a: true }, { l: 'Lipasi', v: '1.420 U/L', a: true }],
        q: 'Compaiono ecchimosi periombelicali (Cullen) e ai fianchi (Grey-Turner) con ipotensione in pancreatite acuta. Cosa indicano e qual è il cristalloide di scelta?',
        opts: ['Allergia lieve al cerotto; nessuna terapia', 'Pancreatite acuta emorragica/necrotizzante (emergenza!): allertare subito il medico, 2 CVP e rianimazione volemica bilanciata con Ringer Lattato', 'Guarigione spontanea; far mangiare cibi solidi', 'Somministrare solo acqua distillata'],
        ans: 1,
        explain: 'I segni di Cullen e Grey-Turner indicano sanguinamento retroperitoneale grave. Il Ringer Lattato è il cristalloide raccomandato nella pancreatite acuta per ridurre SIRS e acidosi.',
        tip: 'Cullen/Grey-Turner = Pancreatite EMORRAGICA → Emergenza + Ringer Lattato!'
      }
    ],
    c3_pneumo: [
      {
        id: 'lab3_p1', title: 'Taratura Manometro Cuffia Tracheostomica',
        useCuffSlider: true, cuffMmHg: 44, idealSlider: 20, spo2: '93%', badge: 'Cuffia iper-gonfiata (44 mmHg)!',
        q: 'Usa lo slider del manometro per testare la zona verde sicura! Quali sono la pressione corretta della cuffia tracheostomica e la durata massima di una broncoaspirazione?',
        opts: ['12–25 mmHg (20–30 cmH₂O) · aspirazione ≤ 10–12 secondi solo in retrazione', '45–60 mmHg · aspirazione 40 secondi in entrata e uscita', '0–5 mmHg · aspirazione 30 secondi', '70 mmHg · 1 minuto continuo'],
        ans: 0,
        explain: 'Pressioni > 25–30 mmHg superano la pressione capillare della mucosa tracheale causando ischemia e stenosi; aspirazioni > 10–12 s inducono ipossia e aritmie.',
        tip: 'Tracheo = Cuffia 12–25 mmHg (zona verde!) · Aspirazione ≤ 10–12 sec!'
      },
      {
        id: 'lab3_p2', title: 'Scelta Valvola di Venturi nella BPCO',
        useCuffSlider: false, cuffMmHg: 20, spo2: '84% AA (BPCO ipercapnica)', badge: 'Scegli FiO₂ controllata',
        q: 'Paziente con BPCO riacutizzata e nota ritenzione cronica di CO₂ arriva con SpO₂ 84% in aria ambiente. Quale presidio e target SpO₂ scegli inizialmente?',
        opts: ['Maschera con reservoir a 15 L/min per arrivare a SpO₂ 100%', 'Maschera di Venturi a bassa FiO₂ calibrata (24% Blu o 28% Bianco) puntando al target SpO₂ 88–92% e rivalutando con EGA', 'Nessun ossigeno finché SpO₂ non scende sotto 70%', 'Solo umidificatore senza O₂'],
        ans: 1,
        explain: 'Nella BPCO ipercapnica la maschera di Venturi eroga FiO₂ fissa e precisa (24–28%) mantenendo SpO₂ 88–92% ed evitando l’iperossia che peggiora la ritenzione di CO₂.',
        tip: 'BPCO riacutizzata = Venturi 24% Blu / 28% Bianco → Target SpO₂ 88–92%!'
      },
      {
        id: 'lab3_p3', title: 'Cuffia Sgonfia & Rischio Ab Ingestis',
        useCuffSlider: true, cuffMmHg: 4, idealSlider: 22, spo2: '90%', badge: 'Perdita d’aria · Cuffia a 4 mmHg!',
        q: 'Al controllo con il manometro la cuffia tracheostomica segna solo 4 mmHg con gorgoglio di secrezioni e perdita di ventilazione. Quale intervallo ripristini con lo slider?',
        opts: ['Lasciarla a 4 mmHg per non dare fastidio', 'Riportarla nella fascia sicura 12–25 mmHg (20–30 cmH₂O) verificando l’integrità della cuffia e aspirando le secrezioni sovraglottiche', 'Gonfiarla subito a 55 mmHg', 'Chiudere lo stoma con cerotto'],
        ans: 1,
        explain: 'Una cuffia sotto-gonfiata (<12 mmHg / <20 cmH₂O) non protegge le vie aeree dalla microaspirazione di secrezioni e causa perdite ventilatorie; va mantenuta tra 12 e 25 mmHg.',
        tip: 'Cuffia troppo bassa (<12 mmHg) = Rischio aspirazione → Tarare tra 12 e 25 mmHg!'
      }
    ]
  };

  var ECG_CASES = [
    {
      name: 'Ritmo Sinusale Normale', code: 'sinus', fc: '72 bpm', pr: '0,16 s', st: 'Isoelettrico',
      opts: ['Ritmo Sinusale', 'Fibrillazione Atriale', 'Tachicardia Ventricolare', 'STEMI Anteriore'], ans: 0,
      guide: 'Ogni QRS ha la sua P davanti; intervallo PR 0,12–0,20 s; tratto ST sulla linea base.',
      pDesc: 'Onda P positiva e costante prima di ogni QRS.', qrsDesc: 'QRS stretto (< 0,12 s).', stDesc: 'ST isoelettrico.',
      pitfall: 'Scambiarlo per un’aritmia solo per una FC ai limiti.',
      ruleOk: 'Ritmo Sinusale: RR regolare, P→QRS presente, QRS stretto, ST isoelettrico.',
      ruleFail: 'Verifica sempre P prima del QRS, regolarità RR e linea base ST.'
    },
    {
      name: 'Fibrillazione Atriale (FA)', code: 'afib', fc: '118 bpm (media)', pr: 'Assente', st: 'Isoelettrico',
      opts: ['Ritmo Sinusale', 'Fibrillazione Atriale', 'Asistolia', 'Blocco AV 1°'], ans: 1,
      guide: 'Intervalli RR irregolarmente irregolari e assenza di onde P definite.',
      pDesc: 'Onde P assenti, sostituite da onde f fibrillatorie.', qrsDesc: 'QRS stretto con distanza RR variabile.', stDesc: 'ST isoelettrico.',
      pitfall: 'Confonderla con una TV o con ritmo sinusale su striscia corta.',
      ruleOk: 'Fibrillazione Atriale: RR irregolare + assenza P. Verifica PA/FC, INR/anticoagulante e avvisa medico.',
      ruleFail: 'La FA è irregolarmente irregolare e priva di onde P.'
    },
    {
      name: 'STEMI (Sopraslivellamento ST)', code: 'stemi', fc: '88 bpm', pr: '0,18 s', st: 'ST ↑ > 2 mm',
      opts: ['Ritmo Sinusale', 'STEMI (ST ↑)', 'Extrasistolia', 'Bradicardia sinusale'], ans: 1,
      guide: 'Il tratto ST resta sollevato rispetto alla linea isoelettrica (emergenza tempo-dipendente).',
      pDesc: 'Onda P presente.', qrsDesc: 'QRS seguito da tratto ST nettamente sopraslivellato.', stDesc: 'Sopraslivellamento ST da lesione transmurale.',
      pitfall: 'Minimizzare il tracciato perché il ritmo è ancora regolare.',
      ruleOk: 'STEMI: allerta immediata emodinamica/PCI, ECG 12 derivazioni entro 10 min, accesso EV e monitor.',
      ruleFail: 'Il sopraslivellamento ST è un’emergenza infartuale tempo-dipendente.'
    },
    {
      name: 'Tachicardia Ventricolare (TV)', code: 'vtach', fc: '175 bpm', pr: 'Dissociato', st: 'Non valutabile',
      opts: ['Ritmo Sinusale', 'Fibrillazione Atriale', 'Tachicardia Ventricolare', 'Blocco di branca'], ans: 2,
      guide: 'Complessi larghi e rapidi di origine ventricolare, senza chiara P→QRS.',
      pDesc: 'Onde P dissociate/non identificabili.', qrsDesc: 'QRS largo (≥ 0,12 s) ad alta frequenza.', stDesc: 'Non valutabile.',
      pitfall: 'Trattarla come tachicardia sinusale senza controllare polso e coscienza.',
      ruleOk: 'TV: valuta subito coscienza e polso; se assente → RCP/DAE (ALS); se presente → medico urgente.',
      ruleFail: 'Complessi larghi e rapidi indicano tachicardia ventricolare.'
    },
    {
      name: 'Iperkaliemia (Onde T alte e appuntite)', code: 'hyperk', fc: '62 bpm', pr: '0,21 s (allungato)', st: 'T a tenda ↑',
      opts: ['Ritmo Sinusale Normale', 'Iperkaliemia (Onde T a tenda)', 'Fibrillazione Atriale', 'Flutter Atriale'], ans: 1,
      guide: 'Onde T alte, strette e simmetriche ("a tenda") con progressivo allargamento del QRS.',
      pDesc: 'Onda P appiattita con PR tendente ad allungarsi.', qrsDesc: 'QRS in progressivo allargamento se K⁺ > 6,5.', stDesc: 'Onde T altissime e appuntite.',
      pitfall: 'Non riconoscerla come urgenza aritmica imminente.',
      ruleOk: 'Iperkaliemia con alterazioni ECG: Calcio gluconato EV per cardioprotezione immediata + insulina/glucosio.',
      ruleFail: 'Onde T alte e appuntite sono il segno classico dell’iperkaliemia severa.'
    }
  ];

  var URGENCY_DEBRIEF_DETAILS = {
    c3_n5: 'Cefalea violenta, vomito o peggioramento neurologico durante r-tPA segnalano possibile emorragia cerebrale: INTERROMPI SUBITO l’infusione, avvisa il neurologo e prepara per TC urgente.',
    c3_n8: 'Anisocoria improvvisa + calo rapido del GCS indica compressione del III nervo cranico da aumento della PIC / erniazione cerebrale: emergenza immediata.',
    c3_d3: 'In un paziente ipoglicemico incosciente NON si somministra mai nulla per bocca (rischio ab ingestis): si infonde glucosio EV o glucagone IM.',
    c3_d4: 'Nella DKA l’insulina sposta il potassio nelle cellule: se K⁺ è basso va reintegrato prima/insieme all’insulina per evitare aritmie fatali.',
    c3_r4: 'Con K⁺ critico e alterazioni ECG (onde T appuntite/QRS largo), il Calcio gluconato EV stabilizza immediatamente la membrana miocardica.',
    c3_e3: 'Nelle varici esofagee sanguinanti la priorità è proteggere vie aeree, garantire 2 accessi venosi larghi, rianimazione volemica e attivazione endoscopica urgente.',
    c3_p3: 'In una tracheostomia recente (<7 giorni) il tramite è immaturo: chiama aiuto subito, ossigena e non forzare mai una cannula alla cieca (rischio falso tramite).',
    c3_k2: 'Nello stravaso di chemioterapico: ferma subito, lascia l’ago in sede per aspirare, NON massaggiare mai e applica il kit antidoto specifico.',
    c3_k4: 'La neutropenia febbrile è un’emergenza infettiva: emocolture + antibiotico EV ad ampio spettro entro 1 ora (mai temperatura/procedure rettali).'
  };

  window.TIROCINIO.registerSubject({
    id: 'clinica3',
    active: true,
    year: 2,
    saveKey: 'nurse_quest_clinica3_v1',
    title: 'Infermieristica Clinica 3',
    icon: '🫁',
    topics: 'Area medica: 6 reparti con 6 minigiochi interattivi (Stroke, Glico, Dialisi, Epato, Pneumo, ECG Lab), 68 domande senza ripetizioni, 36 urgenze reali ed EGA/esami mirati con confronto range normali.',
    exteriorTitle: 'OSPEDALE · CLINICA 3',
    startRoom: 'c3_esterno',
    hallRoom: 'c3_hall',
    bossRoom: 'c3_boss',
    lodeRoom: null,
    defaultSheetId: 'c3_0',
    hasLode: false,
    hasEga: true,
    hasEcgLab: true,
    guideHtml:
      '<p style="margin-top:0;">Benvenuto in <strong>Infermieristica Clinica 3</strong>! Ecco i 6 reparti di Area Medica collegati a questa Hall:</p>' +
      '<ul><li><strong>Sinistra:</strong> Stroke Unit, Nefrologia &amp; Dialisi, Pneumologia &amp; Tracheo</li>' +
      '<li><strong>Destra:</strong> Diabetologia, Epatologia &amp; Pancreatite, Cardiologia &amp; Oncologia</li>' +
      '<li><strong>In alto:</strong> Studio del Boss Clinico (Esame Finale)</li></ul>' +
      '<p>Ogni reparto contiene <strong>10 domande uniche</strong>, <strong>6 urgenze cliniche reali</strong> (senza ripetizioni se rispondi bene!), un <strong>minigioco interattivo di reparto</strong> (Stroke Lab, Glico Lab, Dialisi Lab, Epato Lab, Pneumo Lab e Simulatore ECG in Cardiologia) e l’<strong>Analizzatore EGA / Esami del Sangue</strong> mirato sul reparto con confronto finale rispetto ai range normali!</p>',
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
    ecgCases: ECG_CASES
  });
})();

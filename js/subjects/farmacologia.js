(function () {
  'use strict';

  var TILE = 32;

  var QUESTIONS = {
    /* ================= 1. LAB FARMACOCINETICA (ADME, CYP, SVILUPPO) (10) ================= */
    fa_pk1: {
      id: 'fa_pk1', area: 'Farmacocinetica & Sviluppo',
      q: 'Secondo il profilo professionale (DM 739/94 Art. 1 c.3), qual è la distinzione corretta tra prescrizione e somministrazione dei farmaci?',
      opts: ['L’infermiere prescrive e somministra autonomamente tutti i farmaci', 'La prescrizione è atto medico; l’infermiere garantisce la corretta applicazione delle prescrizioni diagnostico-terapeutiche (inclusa la somministrazione sicura)', 'La somministrazione spetta solo al farmacista', 'Le prescrizioni al bisogno non richiedono alcuna indicazione medica'],
      ans: 1, hint: 'DM 739/94: prescrizione medica vs responsabilità infermieristica nella somministrazione.',
      rat: 'L’infermiere risponde della corretta applicazione della prescrizione medica, verificando dosi, vie, interazioni e condizioni cliniche prima di somministrare.',
      reg: 'Anche la prescrizione "al bisogno" è condizionata a criteri medici precisi (farmaco, dose, via, intervallo, condizione).',
      tip: 'Prescrizione = Medico · Somministrazione sicura & applicazione = Infermiere (DM 739/94)!'
    },
    fa_pk2: {
      id: 'fa_pk2', area: 'Farmacocinetica & Sviluppo',
      q: 'Nello sviluppo clinico di un nuovo farmaco (vigilato da AIFA ed EMA), cosa distingue la Fase I dalla Fase IV?',
      opts: ['Fase I: volontari sani (tollerabilità, farmacocinetica/dinamica); Fase IV: farmacovigilanza post-marketing su sicurezza a lungo termine', 'Fase I: migliaia di pazienti; Fase IV: studi pre-clinici in vitro', 'Fase I: solo bambini; Fase IV: test su animali', 'Sono identiche e avvengono dopo la vendita'],
      ans: 0, hint: 'I = sani/tollerabilità · II = efficacia/dose · III = migliaia di pazienti · IV = post-marketing.',
      rat: 'La Fase I valuta sicurezza e cinetica in piccoli gruppi di volontari sani; la Fase IV monitora ADR rare e sicurezza dopo l’immissione in commercio.',
      reg: 'Randomizzazione e doppio cieco (né paziente né sperimentatore conoscono il braccio) riducono i bias negli studi di Fase III.',
      tip: 'Fase I = Volontari sani · Fase IV = Farmacovigilanza post-marketing (AIFA/EMA)!'
    },
    fa_pk3: {
      id: 'fa_pk3', area: 'Farmacocinetica & Sviluppo',
      q: 'Cosa indica l’acronimo ADME in farmacocinetica?',
      opts: ['Analisi, Dosaggio, Monitoraggio, Efficacia', 'Assorbimento, Distribuzione, Metabolismo (biotrasformazione) ed Escrezione (eliminazione)', 'Antagonismo, Desensibilizzazione, Modulazione, Enzimi', 'Acidità, Diluizione, Miscelazione, Emivita'],
      ans: 1, hint: 'Il percorso del farmaco nell’organismo dall’ingresso all’uscita.',
      rat: 'La farmacocinetica studia come l’organismo gestisce il farmaco nelle 4 fasi di Assorbimento, Distribuzione, Metabolismo ed Escrezione.',
      reg: 'Al contrario, la farmacodinamica studia ciò che il farmaco fa all’organismo (bersagli recettoriali ed effetti).',
      tip: 'ADME = Assorbimento · Distribuzione · Metabolismo · Escrezione!'
    },
    fa_pk4: {
      id: 'fa_pk4', area: 'Farmacocinetica & Sviluppo',
      q: 'In caso di intossicazione da acido debole (es. aspirina o fenobarbital), quale strategia sfrutta l’intrappolamento ionico per accelerarne l’escrezione renale?',
      opts: ['Acidificare le urine con acido ascorbico', 'Alcalinizzare le urine: in ambiente basico l’acido debole si dissocia in forma ionizzata (A⁻) non riassorbibile dai tubuli renali', 'Sospendere l’idratazione', 'Somministrare un farmaco altamente lipofilo'],
      ans: 1, hint: 'Le molecole ionizzate NON attraversano le membrane lipidiche!',
      rat: 'Un acido debole in ambiente basico diventa prevalentemente ionizzato (A⁻), resta "intrappolato" nell’urina e non viene riassorbito.',
      reg: 'Viceversa, per eliminare una base debole si acidificano le urine (forma protonata BH⁺ non riassorbibile).',
      tip: 'Intrappolamento ionico: Acido debole → ALCALINIZZA urine · Base debole → ACIDIFICA urine!'
    },
    fa_pk5: {
      id: 'fa_pk5', area: 'Farmacocinetica & Sviluppo',
      q: 'Quale via di somministrazione garantisce una biodisponibilità del 100% senza effetto di primo passaggio epatico?',
      opts: ['Via orale (compresse)', 'Via endovenosa (EV)', 'Via orale a stomaco pieno', 'Via rettale esclusiva'],
      ans: 1, hint: 'Immette il farmaco direttamente nel torrente circolatorio sistemico.',
      rat: 'La via EV raggiunge subito il circolo sistemico (biodisponibilità 100%), ma espone a picchi tossici, embolie e non è reversibile dopo infusione.',
      reg: 'La via orale subisce l’effetto di primo passaggio epatico tramite la vena porta; la via sublinguale lo evita.',
      tip: 'Via EV = Biodisponibilità 100% · No 1° passaggio · Massima attenzione a velocità e sicurezza!'
    },
    fa_pk6: {
      id: 'fa_pk6', area: 'Farmacocinetica & Sviluppo',
      q: 'Qual è la differenza fondamentale tra reazioni metaboliche epatiche di Fase I e di Fase II?',
      opts: ['Fase I (cataboliche: ossidazione/riduzione/idrolisi, spesso CYP P450) espongono gruppi reattivi; Fase II (anaboliche: coniugazione es. ac. glucuronico) rendono il farmaco inattivo e idrosolubile', 'Fase I rende sempre il farmaco più lipofilo; Fase II lo attiva sempre', 'Fase I avviene solo nel rene; Fase II solo nello stomaco', 'Il citocromo P450 appartiene esclusivamente alla Fase II'],
      ans: 0, hint: 'Il CYP P450 catalizza circa il 75% delle reazioni di Fase I.',
      rat: 'La Fase I (CYP450) introduce/espone gruppi -OH, -NH₂, -COOH; la Fase II coniuga con molecole polari (glucuronide, solfato, acetile) per l’escrezione.',
      reg: 'La biotrasformazione può generare metaboliti inattivi, attivi, tossici o attivare un profarmaco.',
      tip: 'Fase I = CYP450 (ossidazione/idrolisi) · Fase II = Coniugazione idrosolubile!'
    },
    fa_pk7: {
      id: 'fa_pk7', area: 'Farmacocinetica & Sviluppo',
      q: 'Cosa succede alla concentrazione plasmatica di un farmaco quando un secondo farmaco (o il fumo di sigaretta) provoca INDUZIONE ENZIMATICA epatica?',
      opts: ['Aumenta la velocità di metabolismo e di eliminazione, quindi DIMINUISCE la concentrazione plasmatica con rischio di ridotta efficacia terapeutica', 'Si azzera il metabolismo con grave accumulo tossico', 'Aumenta sempre del 500% la durata d’azione', 'Non varia mai la concentrazione nel sangue'],
      ans: 0, hint: 'Più enzimi attivi = farmaco degradato più velocemente!',
      rat: 'Gli induttori enzimatici (es. fenobarbital, carbamazepina, fumo) accelerano il metabolismo epatico riducendo concentrazione ed effetto (es. warfarin, teofillina).',
      reg: 'Al contrario, l’inibizione enzimatica rallenta il metabolismo aumentando la concentrazione plasmatica e il rischio di tossicità.',
      tip: 'Induzione CYP = ↑ Metabolismo → ↓ Concentrazione · Inibizione CYP = ↓ Metabolismo → ↑ Tossicità!'
    },
    fa_pk8: {
      id: 'fa_pk8', area: 'Farmacocinetica & Sviluppo',
      q: 'In farmacogenetica, cosa rischia un paziente "metabolizzatore lento" (7–10% popolazione) per CYP2D6 che assume un farmaco attivo metabolizzato da questo enzima a dose standard?',
      opts: ['Nessuna differenza rispetto alla media', 'Concentrazioni plasmatiche 2–5 volte superiori alla norma con elevato rischio di reazioni avverse e tossicità', 'Eliminazione istantanea del farmaco in 5 minuti', 'Mancata assunzione per via orale'],
      ans: 1, hint: 'Enzima poco attivo → il farmaco si accumula nel plasma!',
      rat: 'Nei metabolizzatori lenti il farmaco attivo viene degradato molto lentamente, superando facilmente la soglia tossica della finestra terapeutica.',
      reg: 'Se invece il farmaco è un profarmaco (es. codeina → morfina via CYP2D6), il metabolizzatore lento ha mancato effetto analgesico, mentre l’ultrarapido rischia overdose!',
      tip: 'Metabolizzatore lento = Concentrazioni 2–5x maggiori (tossicità se farmaco attivo; inefficacia se profarmaco)!'
    },
    fa_pk9: {
      id: 'fa_pk9', area: 'Farmacocinetica & Sviluppo',
      q: 'Che ruolo ha la frazione di farmaco legata alle proteine plasmatiche (es. albumina) rispetto alla quota libera?',
      opts: ['Solo il farmaco legato alle proteine è attivo sui recettori', 'Il farmaco legato alle proteine plasmatiche è FARMACOLOGICAMENTE INATTIVO; solo la quota libera diffonde ai tessuti, agisce e viene filtrata dal glomerulo', 'Le proteine plasmatiche distruggono il farmaco', 'Il legame proteico impedisce qualsiasi interazione'],
      ans: 1, hint: 'Ricorda lo spiazzamento da proteine plasmatiche con aspirina + warfarin!',
      rat: 'La frazione legata funge da riserva inattiva; se un secondo farmaco la spiazza (es. salicilati), la quota libera aumenta bruscamente causando tossicità.',
      reg: 'Nei neonati e negli anziani l’ipoalbuminemia aumenta la frazione libera dei farmaci altamente legati.',
      tip: 'Farmaco legato a proteine = INATTIVO · Solo la quota LIBERA è attiva e filtrabile!'
    },
    fa_pk10: {
      id: 'fa_pk10', area: 'Farmacocinetica & Sviluppo',
      q: 'Quali modifiche farmacocinetiche caratterizzano il NEONATO rispetto all’adulto?',
      opts: ['Metabolismo epatico triplicato e barriera emato-encefalica impenetrabile', 'Maggiore contenuto d’acqua corporea, minore albumina, barriera emato-encefalica immatura, metabolismo epatico ridotto (-70%) e funzione renale immatura', 'Assorbimento gastrico identico all’anziano', 'Escrezione renale doppia rispetto all’adulto'],
      ans: 1, hint: 'Il neonato non è un piccolo adulto: fegato, rene e BEE sono immaturi!',
      rat: 'La ridotta capacità metabolica (-70%), la minore filtrazione glomerulare e la BEE immatura espongono il neonato ad accumulo e neurotossicità.',
      reg: 'Anche nell’anziano si riducono albumina, enzimi epatici e clearance renale, con alto rischio da politerapia.',
      tip: 'Neonato = ↑ H₂O · ↓ Albumina · BEE immatura · Metabolismo -70% · Rene ridotto!'
    },

    /* ================= 2. LAB FARMACODINAMICA, RECETTORI, ADR & SNA (10) ================= */
    fa_pd1: {
      id: 'fa_pd1', area: 'Farmacodinamica & SNA',
      q: 'Come sono strutturati i recettori accoppiati a proteine G (GPCR / metabotropici) e quale secondo messaggero attiva la proteina Gs?',
      opts: ['Canali ionici privi di eliche; Gs blocca il calcio', 'Dominio transmembrana a 7 alfa-eliche; la proteina Gs stimola l’adenilato ciclasi aumentando il cAMP (secondo messaggero)', 'Recettori nucleari legati direttamente al DNA', 'Enzimi plasmatici extracellulari'],
      ans: 1, hint: '7 eliche transmembrana: Gs stimola adenilato ciclasi (↑cAMP), Gi la inibisce, Gq attiva PLC (IP3/DAG).',
      rat: 'I GPCR (recettori muscarinici, adrenergici, oppioidi, dopaminergici, serotoninergici) trasducono il segnale tramite proteine G (Gs, Gi, Go, Gq).',
      reg: 'I recettori nucleari invece stanno dentro la cellula e interagiscono con il DNA (es. glucocorticoidi/cortisonici, estrogeni).',
      tip: 'GPCR = 7 α-eliche · Gs → ↑ cAMP · Gi → ↓ cAMP · Gq → PLC (IP₃/DAG)!'
    },
    fa_pd2: {
      id: 'fa_pd2', area: 'Farmacodinamica & SNA',
      q: 'Sulla curva dose-risposta, cosa distinguono i concetti di POTENZA (EC₅₀) ed EFFICACIA (Emax)?',
      opts: ['Potenza = concentrazione necessaria per un effetto (EC₅₀ più bassa = farmaco più potente); Efficacia = effetto massimo (Emax) raggiungibile dall’agonista', 'Potenza ed efficacia sono sinonimi perfetti', 'Un farmaco più potente ha sempre un’efficacia massima superiore', 'Gli antagonisti hanno efficacia massima pari al 100%'],
      ans: 0, hint: 'EC₅₀ = dose per il 50% della risposta massima; antagonisti hanno efficacia = 0.',
      rat: 'Un farmaco più potente produce lo stesso effetto a concentrazione minore (curva più a sinistra), ma un farmaco meno potente può avere Emax più alta.',
      reg: 'L’affinità è la capacità di legarsi al recettore; l’efficacia è la capacità di attivarlo (nulla negli antagonisti).',
      tip: 'Potenza = ↓ EC₅₀ (meno dose) · Efficacia = Emax (effetto massimo) · Antagonisti = Efficacia 0!'
    },
    fa_pd3: {
      id: 'fa_pd3', area: 'Farmacodinamica & SNA',
      q: 'Come modifica la curva dose-risposta di un agonista un ANTAGONISTA COMPETITIVO reversibile rispetto a un ANTAGONISTA NON COMPETITIVO?',
      opts: ['Competitivo: sposta la curva a destra (riduce potenza, Emax raggiungibile aumentando l’agonista); Non competitivo: riduce l’Emax anche ad alte dosi di agonista', 'Competitivo: azzera Emax; Non competitivo: aumenta la potenza', 'Entrambi spostano la curva a sinistra', 'Nessuno dei due altera la curva'],
      ans: 0, hint: 'Il competitivo compete sullo stesso sito (si supera aumentando l’agonista); il non competitivo è irreversibile o allosterico.',
      rat: 'L’antagonismo competitivo è sormontabile aumentando la concentrazione dell’agonista; quello non competitivo riduce definitivamente la risposta massima.',
      reg: 'Esistono anche antagonismo chimico (chelanti), farmacocinetico (riduce concentrazione al sito) e fisiologico (azioni opposte, es. salbutamolo vs propranololo).',
      tip: 'Competitivo = Curva a destra (Emax salva) · Non competitivo = ↓ Emax!'
    },
    fa_pd4: {
      id: 'fa_pd4', area: 'Farmacodinamica & SNA',
      q: 'Cosa rappresenta l’interazione tra Salbutamolo (agonista β₂ → broncodilatazione) e Propranololo (β-bloccante non selettivo → broncocostrizione)?',
      opts: ['Antagonismo chimico in soluzione', 'Antagonismo fisiologico (due farmaci con azioni opposte che tendono ad annullarsi nell’organismo)', 'Induzione enzimatica del CYP2C19', 'Incompatibilità farmaceutica in siringa'],
      ans: 1, hint: 'Due effetti opposti sullo stesso distretto/funzione fisiologica.',
      rat: 'Il propranololo blocca anche i recettori β₂ bronchiali contrastando l’effetto broncodilatatore del salbutamolo e rischiando broncospasmo nell’asmatico.',
      reg: 'Nell’asma è fondamentale evitare β-bloccanti non selettivi e preferire agonisti β₂ selettivi.',
      tip: 'Salbutamolo (β₂ agonista) vs Propranololo (β-bloccante non selettivo) = Antagonismo fisiologico!'
    },
    fa_pd5: {
      id: 'fa_pd5', area: 'Farmacodinamica & SNA',
      q: 'Perché le TETRACICLINE (antibiotici) non devono essere assunte insieme a latte, antiacidi con calcio/magnesio/alluminio o integratori di ferro?',
      opts: ['Perché causano ipoglicemia immediata', 'Interazione farmacocinetica in assorbimento: chelano ioni metallici divalenti formando complessi insolubili scarsamente assorbiti', 'Perché aumentano l’assorbimento del 300%', 'Perché provocano tosse secca da bradichinina'],
      ans: 1, hint: 'Classico esempio di interazione farmaco-alimento in fase di assorbimento.',
      rat: 'Calcio, magnesio, alluminio e ferro formano complessi chelati con le tetracicline impedendone l’assorbimento intestinale.',
      reg: 'Distanziare l’assunzione di latte/integratori minerali di almeno 2–3 ore dall’antibiotico.',
      tip: 'Tetracicline + Latte/Ferro/Ca²⁺ = Complessi non assorbiti (interazione PK)!'
    },
    fa_pd6: {
      id: 'fa_pd6', area: 'Farmacodinamica & SNA',
      q: 'Nella classificazione di Aronson e Edwards delle Reazioni Avverse ai Farmaci (ADR), cosa distingue le reazioni di TIPO A da quelle di TIPO B?',
      opts: ['Tipo A: prevedibili/dose-dipendenti (effetti collaterali e tossici legati all’azione del farmaco); Tipo B: imprevedibili legate a caratteristiche individuali (allergiche o farmacogenetiche)', 'Tipo A: solo allergiche; Tipo B: sempre lievi e senza rischi', 'Tipo A: solo negli anziani; Tipo B: solo nei bambini', 'Non esiste alcuna distinzione clinica'],
      ans: 0, hint: 'A = Augmented (meccanismo/dose) · B = Bizarre (allergia/genetica individuale).',
      rat: 'Circa il 10% dei pazienti sviluppa ADR; le Tipo A derivano dall’azione farmacologica (dosi normali o sovradosaggio), le Tipo B da ipersensibilità o farmacogenetica.',
      reg: 'Sulla gravità si distinguono in lievi (no antidoto), moderate (modifica dose) e gravi (pericolose per la vita).',
      tip: 'ADR Tipo A = Prevedibili/Dose-dipendenti · Tipo B = Allergiche / Farmacogenetiche!'
    },
    fa_pd7: {
      id: 'fa_pd7', area: 'Farmacodinamica & SNA',
      q: 'In caso di arresto cardiaco o shock anafilattico, su quali recettori agisce l’ADRENALINA e quali effetti produce?',
      opts: ['Solo recettori muscarinici M2 causando bradicardia', 'Agonista diretto non selettivo α e β (alta affinità β₂): potente vasocostrizione, ↑ PA sistolica, ↑ forza/frequenza cardiaca e broncodilatazione', 'Antagonista α₂ con calo pressorio immediato', 'Bloccante dei recettori nicotinici muscolari'],
      ans: 1, hint: 'Mediatore chiave della reazione simpatica di lotta e fuga.',
      rat: 'L’adrenalina risolve lo shock anafilattico (vasocostrizione α₁ + broncodilatazione β₂ + inotropismo β₁) e sostiene la rianimazione nell’arresto cardiaco.',
      reg: 'ADR principali: aritmie, palpitazioni, emorragie cerebrali, cefalea e tremori.',
      tip: 'Adrenalina = Agonista α e β (↑ PA, ↑ FC/forza, broncodilatazione) → Anafilassi & Arresto!'
    },
    fa_pd8: {
      id: 'fa_pd8', area: 'Farmacodinamica & SNA',
      q: 'Qual è la differenza di meccanismo tra Clonidina / α-Metildopa (agonisti α₂) e Salbutamolo (agonista β₂ selettivo)?',
      opts: ['Agonisti α₂ (Gi): ↓ cAMP → ↓ tono simpatico e ↓ pressione arteriosa (antipertensivi); Agonisti β₂ (Gs): broncodilatazione (asma/BPCO)', 'Clonidina è un broncodilatatore; Salbutamolo causa ipertensione grave', 'Entrambi bloccano i canali del cloro GABA-A', 'Entrambi inibiscono le MAO nel Parkinson'],
      ans: 0, hint: 'α₂ è accoppiato a Gi (inibitorio sul simpatico); β₂ è accoppiato a Gs (rilascia la muscolatura bronchiale).',
      rat: 'La selettività recettoriale adrenergica è cruciale: α₂-agonisti riducono il tono simpatico abbassando la PA; β₂-agonisti dilatano i bronchi riducendo effetti cardiaci β₁.',
      reg: 'Gli agonisti α₁ (fenilefrina, ossimetazolina) causano invece vasocostrizione (decongestionanti nasali/midriatici/vasopressori).',
      tip: 'α₂ (Clonidina) = ↓ PA (Gi) · β₂ (Salbutamolo) = Broncodilatazione (Gs) · α₁ = Vasocostrizione (Gq)!'
    },
    fa_pd9: {
      id: 'fa_pd9', area: 'Farmacodinamica & SNA',
      q: 'Quale affermazione è VERA riguardo ai BLOCCANTI NEUROMUSCOLARI (curari non-depolarizzanti come vecuronio/pancuronio e depolarizzanti come succinilcolina)?',
      opts: ['Attraversano la barriera emato-encefalica inducendo anestesia profonda e analgesia completa', 'Agiscono sui recettori nicotinici muscolari della placca motrice, NON attraversano la BEE (nessun effetto su coscienza o dolore!) e paralizzano anche i muscoli respiratori', 'Si usano da soli senza ventilazione meccanica né sedazione', 'La succinilcolina è un antagonista competitivo lento'],
      ans: 1, hint: 'Un paziente curarizzato senza anestetico/analgesico è paralizzato ma SVEGLIO e sente dolore!',
      rat: 'I bloccanti neuromuscolari causano paralisi flaccida (incluso diaframma → serve assistenza respiratoria) ma non hanno alcuna azione analgesica o ipnotica.',
      reg: 'La succinilcolina (depolarizzante) provoca prima fascicolazioni poi desensibilizzazione (intubazione rapida; rischio bradicardia/rabdomiolisi); la tubocurarina libera istamina (ipotensione/broncospasmo).',
      tip: 'Curari = NO BEE (NO coscienza/dolore!) + Paralisi respiratoria · Sempre con anestesia + ventilazione!'
    },
    fa_pd10: {
      id: 'fa_pd10', area: 'Farmacodinamica & SNA',
      q: 'Qual è il bersaglio molecolare del BACLOFEN, miorilassante ad azione centrale impiegato nella spasticità (sclerosi multipla, traumi spinali)?',
      opts: ['Agonista dei recettori GABA-B (pre- e post-sinaptici nel midollo spinale)', 'Antagonista dei recettori nicotinici periferici', 'Inibitore irreversibile della COX-1', 'Agonista dei recettori β₁ cardiaci'],
      ans: 0, hint: 'GABA-B sono recettori metabotropici accoppiati a proteine G inibitorie.',
      rat: 'Attivando i recettori GABA-B spinali, il baclofen riduce il rilascio di neurotrasmettitori eccitatori e attenua l’ipertono spastico.',
      reg: 'Distinguere GABA-A (canale Cl⁻ → benzodiazepine/barbiturici) da GABA-B (proteina Gi → baclofen).',
      tip: 'Baclofen = Agonista GABA-B spinale → Riduce spasticità!'
    },

    /* ================= 3. LAB GALENICA, DILUIZIONI, UI & OFF-LABEL (10) ================= */
    fa_gal1: {
      id: 'fa_gal1', area: 'Galenica & Calcolo Dosi',
      q: 'Devi somministrare 1,8 g di benzilpenicillina prescritti, ma in reparto sono disponibili fiale da 600 mg ciascuna. Quante fiale occorrono?',
      opts: ['1 fiala', '2 fiale', '3 fiale (1,8 g = 1800 mg; 1800 / 600 = 3)', '6 fiale'],
      ans: 2, hint: 'Converti sempre prima nella stessa unità di misura (scala dei grammi: 1 g = 1000 mg)!',
      rat: '1,8 g corrispondono a 1800 mg; dividendo 1800 mg per 600 mg/fiala si ottengono esattamente 3 fiale.',
      reg: 'Mai confrontare prescrizione ed etichetta senza prima uniformare le unità di misura (g ↔ mg ↔ mcg).',
      tip: 'Scala grammi: 1,8 g = 1800 mg → 1800 / 600 = 3 fiale!'
    },
    fa_gal2: {
      id: 'fa_gal2', area: 'Galenica & Calcolo Dosi',
      q: 'Qual è la differenza fondamentale di calibrazione tra una siringa da insulina da 50 UI e una siringa da 100 UI?',
      opts: ['Nella siringa da 50 UI ogni tacchetta vale 1 UI; in quella da 100 UI ogni tacchetta vale 2 UI', 'In entrambe le siringhe ogni tacchetta vale 5 UI', '1 UI di insulina equivale esattamente a 1 UI di eparina', 'Le siringhe da insulina sono calibrate in grammi'],
      ans: 0, hint: 'Controlla sempre il valore di ogni singola tacca prima di aspirare insulina!',
      rat: 'Confondere una siringa da 100 UI (2 UI/tacca) con una da 50 UI (1 UI/tacca) comporta il rischio di raddoppiare la dose causando ipoglicemia grave.',
      reg: 'UI (Unità Internazionale) misura l’effetto biologico specifico della sostanza: 1 UI di eparina NON equivale a 1 UI di insulina!',
      tip: 'Siringa 50 UI = 1 UI/tacca · Siringa 100 UI = 2 UI/tacca · 1 UI insulina ≠ 1 UI eparina!'
    },
    fa_gal3: {
      id: 'fa_gal3', area: 'Galenica & Calcolo Dosi',
      q: 'Cosa indica correttamente una soluzione liquida di Glucosio al 5% rispetto a una crema alla Gentamicina allo 0,1%?',
      opts: ['Liquidi (% g/mL): 5 g di glucosio in 100 mL di solvente; Solidi/creme (% g/g): 0,1 g di gentamicina in 100 g di crema', '5 mg di glucosio in 1 litro; 0,1 mg di gentamicina in 10 g', 'Significa sempre 50 g per 100 mL', 'Le percentuali non esprimono la concentrazione'],
      ans: 0, hint: 'Liquidi = grammi per 100 mL · Creme/polveri = grammi per 100 g.',
      rat: 'Una soluzione al 10% contiene 10 g di soluto in 100 mL; quindi Glucosio 5% = 5 g/100 mL e Gentamicina crema 0,1% = 0,1 g/100 g.',
      reg: 'Verificare sempre la concentrazione finale dopo diluizione o ricostituzione.',
      tip: 'Percentuali: Liquidi = g / 100 mL · Creme/Solidi = g / 100 g!'
    },
    fa_gal4: {
      id: 'fa_gal4', area: 'Galenica & Calcolo Dosi',
      q: 'Qual è la differenza tra "concentrati per preparazioni iniettabili" e "polveri per preparazioni iniettabili" ad uso EV?',
      opts: ['I concentrati richiedono DILUIZIONE a un volume noto prima dell’uso; le polveri/liofilizzati richiedono RICOSTITUZIONE (ed eventuale successiva diluizione)', 'Le polveri si iniettano tal quali senza solvente', 'I concentrati vanno sempre iniettati puri in bolo rapido', 'Nessuno dei due richiede manipolazione prima della somministrazione'],
      ans: 0, hint: 'Ricostituzione = sciogliere polvere/liofilizzato con solvente sterile; Diluizione = portare concentrato a volume finale.',
      rat: 'Le polveri si usano per principi attivi instabili in liquido e richiedono ricostituzione estemporanea verificando diluente, volume occupato dal liofilizzato, concentrazione finale e conservazione.',
      reg: 'Le preparazioni iniettabili pronte invece non richiedono ricostituzione (diluizione non necessaria ma talora possibile).',
      tip: 'Concentrati = DILUIZIONE · Polveri/liofilizzati = RICOSTITUZIONE (+ eventuale diluizione)!'
    },
    fa_gal5: {
      id: 'fa_gal5', area: 'Galenica & Calcolo Dosi',
      q: 'Durante la ricostituzione di un farmaco parenterale in polvere (es. ceftriaxone), quale verifica su diluente e stabilità è fondamentale?',
      opts: ['Usare qualsiasi soluzione disponibile anche con calcio e conservare per 7 giorni a 30°C', 'Verificare diluente compatibile (es. NO diluenti contenenti calcio con ceftriaxone!), volume totale, mL da aspirare, tempo massimo e temperatura di conservazione', 'Agitare solo dopo aver iniettato', 'Ignorare il volume spostato dalla polvere'],
      ans: 1, hint: 'Incompatibilità farmaceutica: il calcio precipita con ceftriaxone!',
      rat: 'Le interazioni "farmaceutiche" sono incompatibilità chimico-fisiche in soluzione (precipitati mortali con calcio+ceftriaxone) e perdita di stabilità oltre le ore indicate (es. usare subito/entro 6h).',
      reg: 'Controllare sempre scheda tecnica: tipo/volume diluente, limpidezza senza particelle, concentrazione finale e stabilità.',
      tip: 'Ricostituzione sicura = Diluente compatibile (NO Ca²⁺!) + Volume totale + Conservazione!'
    },
    fa_gal6: {
      id: 'fa_gal6', area: 'Galenica & Calcolo Dosi',
      q: 'Sotto quale apparecchiatura devono essere obbligatoriamente preparati i farmaci antineoplastici (chemioterapici) per tutelare sicurezza e sterilità?',
      opts: ['Su un normale tavolino di reparto vicino alla finestra', 'Sotto cappa a flusso laminare VERTICALE (protegge sia il farmaco dalla contaminazione sia l’operatore dall’esposizione ad agenti mutageni/cancerogeni)', 'Sotto cappa a flusso orizzontale che soffia verso l’operatore', 'In cucina di reparto'],
      ans: 1, hint: 'Il flusso orizzontale spingerebbe gli aerosol chemioterapici in faccia all’operatore!',
      rat: 'Gli antineoplastici sono mutageni, teratogeni e cancerogeni: la cappa a flusso laminare verticale crea una barriera d’aria che protegge operatore, ambiente e preparato.',
      reg: 'Associare DPI specifici (guanti certificati chemioterapia, camice impermeabile, mascherina/visiera) e smaltimento in contenitori dedicati.',
      tip: 'Preparazione chemioterapici = CAPPA A FLUSSO LAMINARE VERTICALE (protegge operatore + farmaco)!'
    },
    fa_gal7: {
      id: 'fa_gal7', area: 'Galenica & Calcolo Dosi',
      q: 'In Italia, quali condizioni sono obbligatorie per una prescrizione di un farmaco OFF-LABEL (uso non approvato in scheda tecnica)?',
      opts: ['Può deciderlo il paziente da solo in farmacia senza medico', 'Prescrizione sotto diretta responsabilità del medico basata su evidenze scientifiche documentate, assenza di valide alternative terapeutiche migliori e CONSENSO INFORMATO del paziente', 'È sempre vietato in ogni circostanza', 'Non richiede mai evidenze scientifiche né consenso'],
      ans: 1, hint: 'Un esempio classico: Amantadina (nata come antivirale antinfluenzale) usata off-label nel Parkinson iniziale!',
      rat: 'La legge italiana consente l’uso off-label solo con prescrizione medica motivata da evidenze scientifiche, mancanza di alternative migliori e consenso informato.',
      reg: 'AIFA (tramite CTS) aggiorna la lista dei farmaci off-label erogabili a carico del SSN dimostrando gravità, assenza di valide terapie e documentazione clinica.',
      tip: 'Off-Label = Responsabilità medica + Evidenze scientifiche + No alternative + CONSENSO INFORMATO!'
    },
    fa_gal8: {
      id: 'fa_gal8', area: 'Galenica & Calcolo Dosi',
      q: 'Che cos’è il codice ATC (es. A10BA02 per la Metformina) utilizzato per classificare i medicinali?',
      opts: ['Un codice di 5 livelli (Anatomico, Terapeutico, Chimico): A = apparato digerente/metabolismo, B = sangue, C = cardiovascolare, J = anti-infettivi, L = antineoplastici, N = SNC', 'Il numero di lotto di produzione industriale', 'La data di scadenza del farmaco', 'Il costo in euro della confezione'],
      ans: 0, hint: 'Sistema internazionale WHO su 5 livelli gerarchici.',
      rat: 'La classificazione ATC identifica organo/apparato (1° livello), sottogruppo terapeutico, farmacologico, chimico e singola molecola (5° livello).',
      reg: 'Distinguere inoltre i farmaci per origine (naturale, semisintesi, sintesi, biotecnologici) e scopo (eziologici, sintomatici, sostitutivi).',
      tip: 'ATC = 5 livelli (A digerente · B sangue · C cardio · J antibiotici · L onco · N SNC)!'
    },
    fa_gal9: {
      id: 'fa_gal9', area: 'Galenica & Calcolo Dosi',
      q: 'Da quale origine derivano classicamente farmaci storici come Atropina, Digossina, Morfina, Paclitaxel e Penicillina rispetto agli anticorpi monoclonali e all’insulina ricombinante?',
      opts: ['Origine naturale (piante/funghi: Atropa belladonna, Digitalis purpurea, Papaver somniferum, Taxus brevifolia, Penicillium notatum) vs Biotecnologici (DNA ricombinante / ibridomi)', 'Tutti sintetizzati esclusivamente dal petrolio', 'Tutti estratti dal salmone', 'Gli anticorpi monoclonali si estraggono dalle piante'],
      ans: 0, hint: 'Naturale vs Semisintesi vs Sintesi vs Biotecnologici (DNA ricombinante/ibridomi).',
      rat: 'Molti pilastri terapeutici hanno origine vegetale/fungina (o animale come eparina/calcitonina), mentre insulina umana e mAb sono prodotti con biotecnologie.',
      reg: 'Un medicinale è composto dal principio attivo (sostanza con effetto terapeutico) più eccipienti, stabilizzanti e solventi.',
      tip: 'Medicinale = Principio attivo + Eccipienti · mAb & Insulina = Biotecnologici!'
    },
    fa_gal10: {
      id: 'fa_gal10', area: 'Galenica & Calcolo Dosi',
      q: 'Prescrizione di 100 mg di farmaco EV; disponi di un flacone ricostituito con concentrazione 25 mg/mL (volume totale 10 mL). Quanti mL aspiri in siringa?',
      opts: ['2 mL', '4 mL (100 mg / 25 mg/mL = 4 mL)', '10 mL', '0,4 mL'],
      ans: 1, hint: 'Formula base: Volume da aspirare (mL) = Dose prescritta / Concentrazione disponibile.',
      rat: 'Dividendo la dose prescritta (100 mg) per la concentrazione della soluzione ricostituita (25 mg/mL) si ottengono esattamente 4 mL.',
      reg: 'Eseguire sempre il doppio controllo del calcolo prima di allestire farmaci ad alto rischio (insulina, eparina, KCl, oppioidi, chemioterapici).',
      tip: 'Calcolo mL = Dose prescritta / Concentrazione (100 / 25 = 4 mL)!'
    },

    /* ================= 4. REPARTO DOLORE, FANS, CORTISONICI & ANSIOLITICI (10) ================= */
    fa_dol1: {
      id: 'fa_dol1', area: 'Dolore & FANS',
      q: 'Perché l’ASPIRINA (acido acetilsalicilico) si distingue da tutti gli altri FANS e quali effetti produce al variare della dose (100 mg vs 500–1000 mg vs 3000 mg/die)?',
      opts: ['Inibisce reversibilmente solo la COX-2', 'Lega covalentemente e inibisce IRREVERSIBILMENTE la COX (effetto antiaggregante piastrinico a ~100 mg/die, analgesico/antipiretico a 500–1000 mg/die, antinfiammatorio a ~3000 mg/die)', 'Non ha alcun effetto sulle piastrine', 'È sicura nei bambini con influenza sotto i 16 anni'],
      ans: 1, hint: 'Le piastrine non hanno nucleo: l’inibizione irreversibile dura tutta la loro vita (7–10 gg)!',
      rat: 'L’acetilazione irreversibile della COX-1 piastrinica blocca il Trombossano A₂ già a basse dosi (75–150 mg/die); dosi maggiori servono per analgesia e flogosi.',
      reg: 'CONTROINDICATA sotto i 16 anni in infezioni virali (varicella/influenza) per rischio Sindrome di Reye → somministrare PARACETAMOLO!',
      tip: 'ASA = COX irreversibile (100 mg antiaggregante · 500–1000 antalgico · 3000 antinfiammatorio) · MAI <16 anni (Reye)!'
    },
    fa_dol2: {
      id: 'fa_dol2', area: 'Dolore & FANS',
      q: 'Quali caratteristiche critiche devi ricordare per il KETOROLAC (Toradol) e per i COXIB (celecoxib, etoricoxib)?',
      opts: ['Ketorolac è il FANS più gastrolesivo (solo dolore acuto/post-op, MAX 5 giorni, NO antipiretico); i Coxib risparmiano lo stomaco (COX-2 selettivi) ma aumentano il rischio cardiovascolare/trombotico', 'Ketorolac è il farmaco di 1ª scelta per la febbre cronica', 'I Coxib sono ideali nei pazienti con cardiopatia ischemica', 'Nessuno dei due ha controindicazioni'],
      ans: 0, hint: '30 mg IM di Ketorolac equivalgono a 12 mg di morfina, ma ha altissima gastrolesività!',
      rat: 'Il ketorolac non va usato oltre 5 giorni né per febbre; i Coxib (e il diclofenac) aumentano gli eventi cardiovascolari/tromboembolici (controindicati in cardiopatia ischemica/ictus).',
      reg: 'I FANS tradizionali vanno assunti a stomaco pieno e con IPP se prolungati; l’indometacina ha il più alto rischio nefrotossico; il ketoprofene topico dà fotosensibilità.',
      tip: 'Ketorolac = Max 5 gg (gastrolesivo!) · Coxib = Bassa gastrolesività ma ↑ rischio CV!'
    },
    fa_dol3: {
      id: 'fa_dol3', area: 'Dolore & FANS',
      q: 'In caso di sovradosaggio acuto di PARACETAMOLO (> 3–4 g/die nell’adulto), qual è il meccanismo dell’epatotossicità e qual è l’antidoto salvavita da somministrare entro 10 ore?',
      opts: ['Saturazione del glutatione epatico con accumulo del metabolita tossico NAPQI; antidoto salvavita: N-ACETILCISTEINA (entro 10 ore)', 'Blocco irreversibile della COX-1 gastrica; antidoto: Naloxone', 'Accumulo di bradichinina; antidoto: Vitamina K', 'Non causa mai tossicità epatica'],
      ans: 0, hint: 'Il paracetamolo agisce sulle COX nel SNC (no gastrolesivo, no antiaggregante, no antinfiammatorio periferico).',
      rat: 'Quando il glutatione si esaurisce, il metabolita NAPQI si lega covalentemente alle proteine epatiche causando necrosi; la N-acetilcisteina rigenera il glutatione.',
      reg: 'Il paracetamolo è la prima scelta analgesica/antipiretica nei bambini (preferire il singolo principio attivo evitando doppioni nelle associazioni!).',
      tip: 'Overdose Paracetamolo (NAPQI) = N-ACETILCISTEINA entro 10 ore · Max adulto 3–4 g/die!'
    },
    fa_dol4: {
      id: 'fa_dol4', area: 'Dolore & FANS',
      q: 'Quali effetti avversi metabolici e sistemici devi monitorare in un paziente in terapia cronica con CORTICOSTEROIDI (glucocorticoidi)?',
      opts: ['Ipoglicemia severa e iperkaliemia', 'Iperglicemia (↑ gluconeogenesi, attenzione nei diabetici!), osteoporosi (↓ assorbimento Ca²⁺), Cushing, immunodepressione/infezioni, ipokaliemia, ulcera gastrica e soppressione asse HPA', 'Solo sonnolenza transitoria', 'Aumento della massa ossea e guarigione accelerata delle ferite'],
      ans: 1, hint: 'Agiscono sui recettori nucleari: controllano glicemia, calcio osseo, immunità ed elettroliti.',
      rat: 'I glucocorticoidi riducono l’effetto di insulina/ipoglicemizzanti, potenziano l’ipokaliemia da diuretici, causano catabolismo proteico, osteoporosi e ritardata guarigione ferite.',
      reg: 'Mai sospendere bruscamente una terapia cortisonica prolungata (soppressione asse ipotalamo-ipofisi-surrene); inalatori potenziano i β₂-agonisti.',
      tip: 'Cortisonici cronici = ↑ Glicemia · Osteoporosi · Infezioni · ↓ K⁺ · NO sospensione brusca!'
    },
    fa_dol5: {
      id: 'fa_dol5', area: 'Dolore & FANS',
      q: 'Quale affermazione distingue correttamente il dolore NOCICETTIVO dal dolore NEUROPATICO?',
      opts: ['Nocicettivo (danno tissutale): risponde a FANS e oppioidi; Neuropatico (lesione/disfunzione nervosa: bruciante, lancinante, formicolio): NON risponde ai FANS (richiede adiuvanti/tapentadolo)', 'Il dolore neuropatico si risolve sempre con aspirina', 'Il dolore nocicettivo non risponde mai agli oppioidi', 'Sono entrambi identici nella risposta ai FANS'],
      ans: 0, hint: 'Il dolore è il 5° parametro vitale (Art. 34 Codice Deontologico; NRS 0–10 adulti, Wong-Baker 3–7 anni).',
      rat: 'Il dolore neuropatico persiste oltre la guarigione tissutale, è urente/lancinante e non risponde ai FANS: si trattano con adiuvanti (antiepilettici, antidepressivi) o tapentadolo.',
      reg: 'Valutare sempre il dolore in modo sistematico e documentato (scala NRS o faccine di Wong-Baker nei bambini).',
      tip: 'Dolore Neuropatico (urente/formicolio) = NON risponde ai FANS → Adiuvanti / Tapentadolo!'
    },
    fa_dol6: {
      id: 'fa_dol6', area: 'Dolore & FANS',
      q: 'Qual è una differenza chiave tra CODEINA (oppioide debole, II livello) e MORFINA (oppioide forte, III livello) nella gestione del dolore?',
      opts: ['La codeina presenta un "effetto tetto" (max 240 mg/24h, 10% convertita in morfina via CYP2D6, NO in pediatria); la morfina NON presenta effetto tetto', 'La morfina ha un effetto tetto molto basso e non si usa nel dolore cronico', 'La codeina è 10 volte più potente della morfina', 'Entrambe non causano mai stipsi'],
      ans: 0, hint: 'Oltre 240 mg/24h di codeina l’analgesia non aumenta ma crescono solo gli effetti collaterali!',
      rat: 'La morfina per os (biodisponibilità 25%, rapporto equipotenza OS:EV e OS:SC = 1:3!) non ha effetto tetto; il tramadolo (II livello) agisce su μ + inibisce ricaptazione NA/5-HT.',
      reg: 'Nell’associazione orale Ossicodone + Naloxone, il naloxone contrasta la stipsi da oppioidi a livello intestinale.',
      tip: 'Codeina = Effetto tetto (240 mg/die, NO pediatria) · Morfina = NO effetto tetto (OS:EV = 1:3)!'
    },
    fa_dol7: {
      id: 'fa_dol7', area: 'Dolore & FANS',
      q: 'Un paziente in terapia con oppioidi forti (morfina/fentanyl) viene trovato in coma con FR 3 atti/min, miosi puntiforme e ipotensione. Qual è l’antidoto salvavita immediato?',
      opts: ['Flumazenil orale', 'NALOXONE (antagonista puro dei recettori oppioidi) + supporto ventilatorio/vie aeree', 'N-acetilcisteina', 'Protamina solfato'],
      ans: 1, hint: 'Ricorda la triade da overdose oppioidi: depressione respiratoria + miosi + coma (2 mg di fentanyl sono già letali!).',
      rat: 'Il naloxone spiazza rapidamente gli oppioidi dai recettori μ/κ/δ ripristinando il drive respiratorio e la coscienza.',
      reg: 'Attenzione: la durata d’azione del naloxone può essere più breve dell’oppioide (es. metadone t½ 15–40h) → monitoraggio continuo per rischio ri-sedazione!',
      tip: 'Overdose Oppioidi (Miosi + FR 2–3 + Coma) = NALOXONE EV + Assistenza respiratoria!'
    },
    fa_dol8: {
      id: 'fa_dol8', area: 'Dolore & FANS',
      q: 'Quali sono le 4 principali CONTROINDICAZIONI cliniche all’uso di oppioidi forti (morfina/fentanyl)?',
      opts: ['Ridotta volemia (ipotensione grave), trauma cranico (↑ PIC), ipertrofia prostatica (ritenzione urinaria) e asma/enfisema (depressione respiratoria)', 'Solo ipertensione lieve', 'Solo fratture ossee e dolore post-operatorio', 'Solo diabete di tipo 2'],
      ans: 0, hint: 'Gli oppioidi deprimono il respiro, aumentano la CO₂ (↑ PIC), vasodilatano e aumentano il tono sfinterico.',
      rat: 'Inoltre gli oppioidi causano ipertono dello sfintere di Oddi, stipsi, tolleranza (down-regolazione recettoriale) e dipendenza fisica.',
      reg: 'Particolare pericolo nell’interazione farmacodinamica tra Fentanyl/Oppioidi e Benzodiazepine (depressione respiratoria sinergica!).',
      tip: 'Controindicazioni oppioidi = Ipovolemia · Trauma cranico · IPB · Asma/Enfisema!'
    },
    fa_dol9: {
      id: 'fa_dol9', area: 'Dolore & FANS',
      q: 'Qual è la differenza di meccanismo e sicurezza sul recettore GABA-A tra BENZODIAZEPINE e BARBITURICI?',
      opts: ['Le Benzodiazepine potenziano l’effetto del GABA endogeno (richiedono GABA → più sicure); i Barbiturici aprono il canale Cl⁻ anche INDIPENDENTEMENTE dal GABA (basso indice terapeutico, coma/morte in overdose)', 'I barbiturici non provocano mai tolleranza né morte', 'Le benzodiazepine non interagiscono con l’alcol', 'Agiscono entrambi sui recettori dopaminergici'],
      ans: 0, hint: 'GABA-A è un canale permeabile allo ione Cl⁻ (iperpolarizzazione inibitoria).',
      rat: 'I barbiturici inducono il loro stesso metabolismo (tolleranza farmacometabolica) e deprimono direttamente i centri bulbari; le BDZ restano comunque pericolose se associate ad alcol o barbiturici (depressione respiratoria!).',
      reg: 'BDZ: NO in gravidanza (malformazioni), mai sospendere bruscamente (ansia di rimbalzo, tremori, convulsioni — peggiore con emivita breve come triazolam!).',
      tip: 'BDZ potenziano GABA (NO stop brusco · NO alcol · NO gravidanza) · Barbiturici = Cl⁻ diretto (alto rischio coma)!'
    },
    fa_dol10: {
      id: 'fa_dol10', area: 'Dolore & FANS',
      q: 'Quali caratteristiche cliniche distinguono il BUSPIRONE (agonista parziale 5-HT₁A) dalle Benzodiazepine nella terapia dell’ansia?',
      opts: ['Utile negli attacchi di panico acuti in 5 minuti', 'Utile nell’ansia generalizzata cronica: NON causa sedazione, incoordinazione motoria né astinenza, ma impiega > 2 settimane per fare effetto (inefficace nel panico acuto!)', 'Provoca grave hangover mattutino', 'Blocca i recettori μ degli oppioidi'],
      ans: 1, hint: 'Ansia acuta → Benzodiazepine · Ansia generalizzata → Buspirone + terapia comportamentale.',
      rat: 'Agendo sul sistema serotoninergico (5-HT₁A), il buspirone non ha dipendenza né sedazione, ma la latenza > 2 settimane lo esclude dalle crisi acute di panico.',
      reg: 'Educare il paziente a non interrompere il buspirone nei primi giorni pensando che non funzioni.',
      tip: 'Buspirone (5-HT₁A) = Ansia generalizzata · NO sedazione/astinenza · Latenza > 2 settimane!'
    },

    /* ================= 5. REPARTO CARDIO-VASCOLARE, DIURETICI & COAGULAZIONE (10) ================= */
    fa_cv1: {
      id: 'fa_cv1', area: 'Cardio & Coagulazione',
      q: 'Perché gli ACE-inibitori (captopril, enalapril, ramipril) causano tipicamente TOSSE SECCA e rischio di angioedema, a differenza dei Sartani (ARB)?',
      opts: ['Perché l’enzima ACE degrada normalmente anche la BRADICHININA: inibendo ACE la bradichinina si accumula causando tosse secca/angioedema; i Sartani bloccano solo il recettore AT1 senza toccare la bradichinina', 'Perché gli ACE-inibitori bloccano i canali del sodio nel cuore', 'Perché i Sartani aumentano la bradichinina del 400%', 'È un effetto dovuto solo all’ipokaliemia'],
      ans: 0, hint: 'Entrambe le classi sono teratogene (NO gravidanza!), danno iperkaliemia e NON vanno mai associate insieme!',
      rat: 'Gli ACE-i possono causare anche ipotensione alla 1ª dose e IRA in stenosi bilaterale delle arterie renali; i Sartani (losartan, valsartan) non danno tosse secca né ipotensione da 1ª dose.',
      reg: 'Attenzione a IPERKALIEMIA se associati a risparmiatori di K⁺, supplementi K⁺ o FANS (che causano anche nefrotossicità!).',
      tip: 'ACE-i = ↑ Bradichinina (tosse secca/angioedema) · Sartani = NO tosse · MAI ACE-i + Sartano · MAI in gravidanza!'
    },
    fa_cv2: {
      id: 'fa_cv2', area: 'Cardio & Coagulazione',
      q: 'Quali effetti elettrolitici e clinici caratterizzano i DIURETICI DELL’ANSA (Furosemide) rispetto ai TIAZIDICI (Idroclorotiazide, Clortalidone)?',
      opts: ['Furosemide (tratto ascendente ansa, elimina 15–20% Na⁺): perde K⁺, Ca²⁺ (utile in ipercalcemia!) e Mg²⁺ + ototossicità; Tiazidici (TCD): AUMENTANO il riassorbimento di Ca²⁺ (utili in osteoporosi) ma riducono la tolleranza al glucosio', 'La furosemide provoca sempre iperkaliemia e ipercalcemia', 'I tiazidici hanno effetto antipertensivo pieno già dopo 2 ore', 'I FANS potenziano enormemente l’effetto della furosemide'],
      ans: 0, hint: 'Furosemide = perde Ca²⁺ (NO osteoporosi!) · Tiazidi = risparmiano Ca²⁺ (effetto PA pieno in 3–4 settimane)!',
      rat: 'La furosemide è di scelta in EPA (EV 30 min), scompenso, cirrosi/ascite e ipercalcemia; i FANS ne riducono l’efficacia competendo per il trasportatore renale.',
      reg: 'I tiazidici possono causare ipokaliemia, iponatriemia, iperglicemia (attenzione nei diabetici!) e iperlipidemia.',
      tip: 'Ansa (Furosemide) = ↓ K⁺, ↓ Ca²⁺, ototossico, ridotto da FANS · Tiazidi = ↓ K⁺, ↑ Ca²⁺, ↑ glicemia!'
    },
    fa_cv3: {
      id: 'fa_cv3', area: 'Cardio & Coagulazione',
      q: 'Qual è il rischio elettrolitico principale dei DIURETICI RISPARMIATORI DI POTASSIO (Spironolattone, Eplerenone, Amiloride) e cosa distingue Eplerenone da Spironolattone?',
      opts: ['Ipokaliemia grave; Spironolattone non ha effetti endocrini', 'IPERKALIEMIA (specie se associati ad ACE-i/Sartani!); lo Spironolattone ha ADR antiandrogeniche (ginecomastia, impotenza), mentre l’Eplerenone è più selettivo con minori ADR', 'Ipercalcemia isolata', 'Sordità immediata'],
      ans: 1, hint: 'Spironolattone/Eplerenone antagonizzano l’aldosterone; Amiloride/Triamterene bloccano i canali ENaC.',
      rat: 'Agendo nei tubuli collettori, riducono l’escrezione di K⁺ (usati spesso in associazione a tiazidici/ansa per bilanciare il potassio), ma espongono a iperkaliemia letale con ACE-i/Sartani.',
      reg: 'Mannitolo (osmotico) si usa invece nell’edema cerebrale/ipertensione endocranica (rischio sovraccarico volemico); Acetazolamide (anidrasi carbonica) nel glaucoma e mal di montagna.',
      tip: 'Risparmiatori K⁺ = Rischio IPERKALIEMIA con ACE-i/Sartani · Eplerenone = No ginecomastia!'
    },
    fa_cv4: {
      id: 'fa_cv4', area: 'Cardio & Coagulazione',
      q: 'Paziente in doppia antiaggregazione (ASA + CLOPIDOGREL) dopo stent coronarico deve assumere gastroprotezione. Perché alcuni IPP (es. omeprazolo) interferiscono con il clopidogrel?',
      opts: ['Perché il clopidogrel è un profarmaco che richiede attivazione da CYP2C19: gli IPP inibitori di CYP2C19 riducono la sua attivazione e l’effetto antiaggregante (rischio trombosi stent!)', 'Perché gli IPP trasformano il clopidogrel in eparina', 'Perché il clopidogrel si assume solo per via EV', 'Non esiste alcuna interazione tra IPP e clopidogrel'],
      ans: 0, hint: 'Clopidogrel = tienopiridina profarmaco (CYP2C19) · Ticagrelor = non-tienopiridinico, NON profarmaco, reversibile!',
      rat: 'L’inibizione del CYP2C19 riduce la quota di metabolita attivo del clopidogrel; anche i FANS tradizionali interferiscono con l’effetto antiaggregante dell’aspirina.',
      reg: 'Il Ticagrelor (orale) non richiede attivazione epatica ed è reversibile; Abciximab/Tirofiban bloccano GPIIb/IIIa EV in angioplastica.',
      tip: 'Clopidogrel (profarmaco CYP2C19) + IPP inibitori = ↓ Effetto antiaggregante! Ticagrelor = NON profarmaco!'
    },
    fa_cv5: {
      id: 'fa_cv5', area: 'Cardio & Coagulazione',
      q: 'Quali vantaggi offrono le Eparine a Basso Peso Molecolare (EBPM / Enoxaparina) rispetto all’Eparina Non Frazionata (UFH)?',
      opts: ['Maggiore biodisponibilità ed emivita (SC ogni 12–24h), risposta prevedibile, minor rischio di piastrinopenia da eparina (HIT), emorragie e osteopenia', 'Si assumono esclusivamente per bocca', 'Richiedono monitoraggio continuo dell’INR ogni ora', 'Lisano istantaneamente i trombi già formati'],
      ans: 0, hint: 'L’eparina potenzia ×1000 l’Antitrombina III inibendo fattore Xa e trombina (IIa).',
      rat: 'Le EBPM (PM < 6 kDa) hanno cinetica più prevedibile, somministrazione sottocutanea comoda e minore incidenza di HIT (in caso di HIT si usano argatroban/bivalirudina).',
      reg: 'Ricorda: né eparine né anticoagulanti orali lisano i trombi già formati (quello è il ruolo dei fibrinolitici!).',
      tip: 'EBPM (Enoxaparina SC 12–24h) = ↑ Emivita/biodisponibilità · ↓ HIT, emorragie e osteopenia!'
    },
    fa_cv6: {
      id: 'fa_cv6', area: 'Cardio & Coagulazione',
      q: 'Quali caratteristiche critiche devi ricordare per il WARFARIN (antagonista Vitamina K)?',
      opts: ['Effetto immediato in 10 minuti e sicuro in gravidanza', 'Inibisce sintesi epatica fattori II, VII, IX, X: latenza di 3–4 giorni all’inizio e 2–5 giorni alla sospensione, richiede monitoraggio INR ed è ASSOLUTAMENTE CONTROINDICATO in gravidanza', 'Non interagisce mai con altri farmaci o alimenti', 'Si somministra solo per via sottocutanea'],
      ans: 1, hint: 'I fattori Vit-K dipendenti già circolanti devono esaurirsi prima che il Warfarin agisca!',
      rat: 'Il Warfarin attraversa la placenta (teratogeno ed emorragie fetali) e ha numerose interazioni (fenobarbital induce il metabolismo riducendone l’effetto; ASA/FANS aumentano il sanguinamento).',
      reg: 'In gravidanza, se serve anticoagulazione, si utilizzano eparine (EBPM/UFH) che non attraversano la placenta.',
      tip: 'Warfarin = Fattori II-VII-IX-X · Latenza 3–4 gg · Monitor INR · MAI in gravidanza!'
    },
    fa_cv7: {
      id: 'fa_cv7', area: 'Cardio & Coagulazione',
      q: 'Quale istruzione infermieristica specifica distingue l’assunzione di RIVAROXABAN (DOAC inibitore diretto Xa) rispetto al Dabigatran (inibitore diretto trombina)?',
      opts: ['Il Rivaroxaban (Xarelto) va assunto a STOMACO PIENO (ai pasti) per garantirne il corretto assorbimento; i DOAC hanno dosi fisse, no monitoraggio INR routinario e non lisano trombi già formati', 'Il Rivaroxaban va assunto solo a digiuno assoluto con latte', 'Tutti i DOAC richiedono controllo INR settimanale', 'Il Dabigatran è un antagonista della vitamina K'],
      ans: 0, hint: 'Dabigatran = inibitore diretto trombina (profarmaco, escrezione renale) · Rivaroxaban/Apixaban/Edoxaban = anti-Xa.',
      rat: 'L’assunzione del Rivaroxaban a stomaco pieno ne ottimizza la biodisponibilità; i DOAC dispongono oggi anche di antidoti specifici in caso di emorragia maggiore.',
      reg: 'Verificare sempre la funzione renale nei pazienti in terapia con DOAC (specie Dabigatran).',
      tip: 'DOAC: Rivaroxaban (anti-Xa) = A STOMACO PIENO · Dabigatran = Anti-IIa (renale) · No INR routinario!'
    },
    fa_cv8: {
      id: 'fa_cv8', area: 'Cardio & Coagulazione',
      q: 'Qual è la differenza di ruolo clinico tra ALTEPLASI / TENECTEPLASI e ACIDO TRANEXAMICO?',
      opts: ['Alteplasi/Tenecteplasi sono FIBRINOLITICI EV (attivano plasminogeno → plasmina per lisare i trombi); l’Acido Tranexamico è un ANTIFIBRINOLITICO (blocca la fibrinolisi per fermare emorragie, rischio trombotico)', 'Entrambi sciolgono i trombi', 'L’acido tranexamico è un trombolitico di 3ª generazione', 'L’alteplasi blocca le emorragie post-operatorie'],
      ans: 0, hint: 'Fibrinolitici = sciolgono il coagulo · Antifibrinolitici = proteggono il coagulo!',
      rat: 'Alteplasi (2ª gen, infusione EV) e Tenecteplasi/Reteplasi (3ª gen, bolo EV, t½ più lunga) degradano la fibrina; l’acido tranexamico riduce i sanguinamenti (post-prostatectomia, estrazioni, emofilia).',
      reg: 'La principale complicanza dei fibrinolitici è l’emorragia (inclusa emorragia cerebrale).',
      tip: 'Alteplasi/Tenecteplasi = Fibrinolitici (lisano trombi) · Ac. Tranexamico = Antifibrinolitico (ferma emorragie)!'
    },
    fa_cv9: {
      id: 'fa_cv9', area: 'Cardio & Coagulazione',
      q: 'Perché le STATINE (inibitori HMG-CoA reduttasi) si somministrano preferibilmente alla SERA e quale parametro ematico segnala la loro complicanza muscolare grave?',
      opts: ['La sintesi endogena di colesterolo ha un ritmo circadiano notturno; mialgie e rialzo marcato di CPK segnalano miopatia/RABDOMIOLISI (inoltre controllare transaminasi; NO in gravidanza)', 'Si assumono solo a digiuno al mattino; non hanno mai effetti muscolari', 'Riducono il colesterolo legando gli acidi biliari nell’intestino', 'Non hanno alcuna interazione con il CYP3A4'],
      ans: 0, hint: 'Blocco HMG-CoA reduttasi → ↑ recettori LDL epatici → ↓ LDL e stabilizzazione della placca.',
      rat: 'Le statine sono metabolizzate dal CYP3A4 (numerose interazioni!) e possono causare miopatia fino a rabdomiolisi (↑ CPK, urine scure, IRA) e aumento delle transaminasi.',
      reg: 'I Fibrati attivano invece PPAR-α riducendo soprattutto i trigliceridi (VLDL); le Resine sequestrano gli acidi biliari (riducono assorbimento di warfarin/tiazidi/furosemide!).',
      tip: 'Statine = Somministrazione SERALE (HMG-CoA) · Monitora CPK (rabdomiolisi!) e transaminasi!'
    },
    fa_cv10: {
      id: 'fa_cv10', area: 'Cardio & Coagulazione',
      q: 'Un paziente in terapia con statina chiede se può aggiungere un integratore di "riso rosso fermentato" per abbassare ancora il colesterolo. Cosa rispondi?',
      opts: ['Sì, è un prodotto naturale del tutto innocuo senza principio attivo', 'NO! Il riso rosso fermentato contiene MONACOLINA K, chimicamente identica a una statina: associarlo alla statina somma i rischi di tossicità muscolare (rabdomiolisi) ed epatica!', 'Sì, annulla gli effetti collaterali della statina', 'Sostituisce completamente gli anticoagulanti'],
      ans: 1, hint: '"Naturale" non significa privo di effetti farmacologici o di tossicità!',
      rat: 'La Monacolina K è una statina naturale (lovastatina) con identico meccanismo e identici effetti avversi (mialgia, rabdomiolisi, epatotossicità) delle statine di sintesi.',
      reg: 'Indagare sempre durante l’anamnesi farmacologica anche integratori, fitoterapici e prodotti da banco.',
      tip: 'Riso rosso fermentato = Monacolina K (= Statina naturale!) → MAI sommare a statine!'
    },

    /* ================= 6. REPARTO ANTIBIOTICI, ANTINEOPLASTICI & DIABETE (10) ================= */
    fa_ch1: {
      id: 'fa_ch1', area: 'Antibiotici, Onco & Diabete',
      q: 'Su cosa si basa la TOSSICITÀ SELETTIVA degli antibiotici e quale affermazione è corretta sul loro impiego?',
      opts: ['Colpiscono bersagli specifici procariotici (parete cellulare, ribosomi 70S vs 80S umani); sono INUTILI sui virus e i battericidi sono indispensabili nelle infezioni gravi', 'Uccidono sia virus sia batteri senza distinzione', 'Hanno la stessa selettività dei disinfettanti da superficie', 'I batteriostatici sono sempre preferiti nello shock settico'],
      ans: 0, hint: 'I disinfettanti non hanno tossicità selettiva (solo uso esterno!); i battericidi lasciano ≤ 0,01% sopravvivenza in 24h.',
      rat: 'La selettività consente uso sistemico sicuro; l’uso improprio nelle infezioni virali favorisce solo l’antibioticoresistenza.',
      reg: 'Prevenzione resistenza: lavaggio mani, vaccinazioni, rispetto di dosi e durata della terapia.',
      tip: 'Antibiotici = Bersagli procarioti (parete/70S) · INUTILI sui virus · Battericidi nelle infezioni gravi!'
    },
    fa_ch2: {
      id: 'fa_ch2', area: 'Antibiotici, Onco & Diabete',
      q: 'Qual è lo scopo dell’ACIDO CLAVULANICO associato all’Amoxicillina (o del Tazobactam con Piperacillina) e quale ceppo copre la Piperacillina/Tazobactam?',
      opts: ['Inibire le β-LATTAMASI batteriche che distruggerebbero l’anello β-lattamico; Piperacillina+Tazobactam (e Ceftazidima/Cefepime) copre anche Pseudomonas aeruginosa', 'Aumentare l’acidità gastrica', 'Uccidere i virus influenzali', 'Rendere il farmaco attivo solo sui funghi'],
      ans: 0, hint: 'Le β-lattamine inibiscono le PBP/transpeptidasi bloccando la sintesi del peptidoglicano.',
      rat: 'Gli inibitori delle β-lattamasi proteggono la penicillina dalla degradazione enzimatica batterica; la Penicillina G invece è gastrolabile (solo parenterale, forme deposito procaina 24h / benzatina 1 mese per sifilide).',
      reg: 'Cefalosporine: 1ª Cefazolina (profilassi pre-op), 3ª Ceftriaxone (attraversa BEE → meningiti!), 5ª Ceftarolina (MRSA!); Carbapenemi (Imipenem+Cilastatina per blocco degradazione renale) = spettro più ampio.',
      tip: 'Clavulanico/Tazobactam = Blocca β-lattamasi · Ceftriaxone = Meningiti · Piperacillina/Ceftazidima = Pseudomonas!'
    },
    fa_ch3: {
      id: 'fa_ch3', area: 'Antibiotici, Onco & Diabete',
      q: 'Per quali infezioni specifiche è riservata la VANCOMICINA (glicopeptide) rispetto all’Aztreonam (monobattame)?',
      opts: ['Vancomicina: SOLO Gram+ multiresistenti (MRSA, Enterococcus), allergici a penicilline e colite pseudomembranosa da C. difficile; Aztreonam: solo Gram− aerobi (inalatorio in Fibrosi Cistica da Pseudomonas)', 'Vancomicina copre solo i Gram− aerobi', 'Aztreonam cura la colite da C. difficile', 'Entrambi si usano per il raffreddore virale'],
      ans: 0, hint: 'Glicopeptidi = Gram+ resistenti (MRSA & C. difficile) · Monobattami = solo Gram−.',
      rat: 'La vancomicina blocca la polimerizzazione del peptidoglicano nei Gram+ resistenti; è preziosa come riserva per MRSA e C. difficile (superinfezione tipica dopo antibiotici ad ampio spettro).',
      reg: 'Attenzione anche alla nefrotossicità quando le cefalosporine vengono associate agli aminoglicosidi!',
      tip: 'Vancomicina = MRSA & C. difficile (solo Gram+) · Aztreonam = Solo Gram− (FC Pseudomonas)!'
    },
    fa_ch4: {
      id: 'fa_ch4', area: 'Antibiotici, Onco & Diabete',
      q: 'Abbina correttamente i chemioterapici classici alla loro TOSSICITÀ D’ORGANO CARATTERISTICA: Ciclofosfamide, Cisplatino, Doxorubicina (antraciclina) e Capecitabina.',
      opts: ['Ciclofosfamide → cistite emorragica · Cisplatino → nefrotossicità/ototossicità/emesi · Doxorubicina → cardiotossicità · Capecitabina → sindrome mano-piede', 'Ciclofosfamide → solo ipoglicemia · Doxorubicina → solo tosse secca', 'Cisplatino → nessuna tossicità renale', 'Capecitabina → solo cistite emorragica'],
      ans: 0, hint: 'Sono le 4 tossicità d’esame più celebri dell’oncologia farmacologica!',
      rat: 'Ciclofosfamide (alchilante profarmaco) irrita la vescica; Cisplatino è altamente nefro/ototossico ed emetogeno; le Antracicline (doxorubicina) generano radicali liberi cardiotossici; Capecitabina (5-FU orale) causa sindrome mano-piede.',
      reg: 'Ricorda anche Methotrexate (blocca DHFR, no BEE → intratecale; mucositi/mielosoppressione) e Antimitotici: Vinca bloccano polimerizzazione vs Tassani bloccano depolimerizzazione microtubuli!',
      tip: 'Ciclofosfamide=Cistite · Cisplatino=Nefro/Oto · Doxorubicina=Cuore · Capecitabina=Mano-piede!'
    },
    fa_ch5: {
      id: 'fa_ch5', area: 'Antibiotici, Onco & Diabete',
      q: 'Cosa indicano i suffissi degli anticorpi monoclonali (`-ximab`, `-zumab`, `-umab`) e quale ADR specifica caratterizza il TRASTUZUMAB (anti-HER2) rispetto al RITUXIMAB (anti-CD20)?',
      opts: ['`-ximab` chimerici, `-zumab` umanizzati, `-umab` umani; Trastuzumab → cardiotossicità; Rituximab → reazioni infusionali (IRR, richiede premedicazione!), sindrome da lisi tumorale e CRS', 'Sono tutti antibiotici β-lattamici', 'Il Rituximab non richiede mai premedicazione', 'Il Trastuzumab è un farmaco ipoglicemizzante'],
      ans: 0, hint: 'Più l’anticorpo è umano (`-umab`), minore è l’immunogenicità!',
      rat: 'Rituximab (protocollo R-CHOP) richiede premedicazione con antistaminico e antipiretico; Trastuzumab (tumore mammella HER2+) richiede monitoraggio cardiaco (FEVS).',
      reg: 'Terapie innovative: ADC (anticorpo+chemio, es. Kadcyla), BiTE (ponte linfociti T–tumore), CAR-T (linfociti T riprogrammati ex-vivo); protocolli FOLFIRI/FOLFOX/R-CHOP.',
      tip: '-ximab/-zumab/-umab · Trastuzumab (HER2) = Cardiotossico · Rituximab (CD20) = Premedicazione / IRR!'
    },
    fa_ch6: {
      id: 'fa_ch6', area: 'Antibiotici, Onco & Diabete',
      q: 'Qual è la differenza di somministrazione e farmacocinetica tra Insuline ULTRARAPIDE (Lispro, Aspart), REGOLARE e BASALE (Glargine)?',
      opts: ['Ultrarapide: 15 min prima del pasto (meno ipoglicemie); Regolare: 30–45 min prima (picco 2–3h, usabile EV!); Glargine: pH 4, precipita SC per rilascio costante 24h (1v/die stessa ora, MAI EV!)', 'Glargine si infonde in bolo EV nell’emergenza', 'I microinfusori utilizzano esclusivamente insulina Glargine', 'L’insulina si assume per via orale come compressa'],
      ans: 0, hint: 'Recettore tirosin-chinasico; 1 UI = 0,035 mg; microinfusori usano SOLO insuline rapide!',
      rat: 'L’insulina è una proteina (digerita per OS): in acuto EV solo rapida/ultrarapida; SC cronico richiede rotazione delle sedi per prevenire lipoipertrofia.',
      reg: 'Interazioni: glucocorticoidi e tiazidici sono iperglicemizzanti; ACE-i, salicilati e fibrati possono potenziare l’ipoglicemia.',
      tip: 'Lispro=-15m · Regolare=-30/45m (EV!) · Glargine=Basale 24h (MAI EV!) · Microinfusori=SOLO rapide!'
    },
    fa_ch7: {
      id: 'fa_ch7', area: 'Antibiotici, Onco & Diabete',
      q: 'Perché la METFORMINA (biguanide, 1ª scelta nel DM2 in sovrappeso) è controindicata in insufficienza renale, epatica, ipossia grave o shock?',
      opts: ['Perché provoca grave aumento di peso corporeo', 'Per il rischio di ACIDOSI LATTICA (inibisce la gluconeogenesi epatica e si accumula in IR/ipossia)', 'Perché stimola eccessivamente la secrezione di insulina causando ipoglicemia', 'Perché causa sindrome mano-piede'],
      ans: 1, hint: 'La metformina NON è ipoglicemizzante ma anti-iperglicemizzante (stimola GLUT-4, riduce gluconeogenesi).',
      rat: 'In condizioni di ipossia o ridotta clearance renale la metformina favorisce l’accumulo di acido lattico con grave acidosi metabolica (NO anche in gravidanza).',
      reg: 'Non causa aumento di peso né ipoglicemia in monoterapia, ma può dare disturbi GI (gonfiore, diarrea).',
      tip: 'Metformina = 1ª scelta DM2 sovrappeso · Anti-iperglicemizzante · Controindicata in IR/ipossia (ACIDOSI LATTICA)!'
    },
    fa_ch8: {
      id: 'fa_ch8', area: 'Antibiotici, Onco & Diabete',
      q: 'Come agiscono le SULFANILUREE e le GLINIDI (Repaglinide) e qual è il loro rischio clinico principale?',
      opts: ['Bloccano il canale del K⁺ (SUR1) sulle cellule β → depolarizzazione → ↑ Ca²⁺ → rilascio di INSULINA (rischio IPOGLICEMIA e aumento di peso; Repaglinide più rapida e con minor rischio ipoglicemia)', 'Inducono glicosuria renale senza toccare l’insulina', 'Bloccano la digestione dell’amido nell’intestino', 'Attivano i recettori PPAR-γ nel tessuto adiposo'],
      ans: 0, hint: 'Secretagoghi insulinici: si assumono prima del pasto (sulfaniluree ~30 min, repaglinide poco prima)!',
      rat: 'Stimolando la secrezione insulinica anche a glicemie basse, le sulfaniluree espongono a ipoglicemia prolungata (la repaglinide ha emivita breve ~4h e minor rischio).',
      reg: 'I Glitazoni (Pioglitazone) attivano invece PPAR-γ (effetto max in 1–2 mesi; ADR edema, ↑ peso, ↑ rischio fratture!); l’Acarbosio inibisce α-glucosidasi (flatulenza/diarrea).',
      tip: 'Sulfaniluree/Repaglinide = Blocco canale K⁺ (SUR1) → Rilascio insulina → Attenzione IPOGLICEMIA!'
    },
    fa_ch9: {
      id: 'fa_ch9', area: 'Antibiotici, Onco & Diabete',
      q: 'Qual è la differenza tra ANALOGHI GLP-1 (Liraglutide, Exenatide) e GLIPTINE (Sitagliptin, Vildagliptin) nella terapia incretinica del diabete?',
      opts: ['Analoghi GLP-1 mimano l’ormone GLP-1 (↑ insulina post-prandiale, ↓ glucagone, rallentano svuotamento gastrico, ↓ appetito e calo ponderale); Gliptine inibiscono l’enzima DPP-4 che degrada le incretine (↑ GLP-1 ×3, 1v/die OS; attenzione pancreatite)', 'Le gliptine sono insuline lente da iniettare', 'Gli analoghi GLP-1 aumentano fortemente il peso corporeo', 'Entrambe causano acidosi lattica immediata'],
      ans: 0, hint: 'Incretine intestinali (GLP-1) = secrezione insulinica glucosio-dipendente + senso di sazietà!',
      rat: 'Gli analoghi GLP-1 favoriscono calo ponderale (ADR nausea/diarrea); le gliptine (inibitori DPP-4) si assumono per bocca (rari casi di pancreatite 0,1–1% e peggioramento scompenso).',
      reg: 'Entrambe le classi hanno bassissimo rischio di ipoglicemia perché stimolano l’insulina in modo glucosio-dipendente.',
      tip: 'GLP-1 (Liraglutide) = Calo peso + Sazietà · Gliptine = Inibitori DPP-4 OS (attenzione pancreatite)!'
    },
    fa_ch10: {
      id: 'fa_ch10', area: 'Antibiotici, Onco & Diabete',
      q: 'Come agiscono gli inibitori SGLT2 (GLIFLOZINE) nel diabete di tipo 2 e quali effetti avversi deve sorvegliare l’infermiere?',
      opts: ['Bloccano il trasportatore renale SGLT2 inducendo GLICOSURIA (↓ glicemia senza ipoglicemia, ↓ peso e ↓ PA); ADR: infezioni urinarie, ipovolemia/ipotensione ortostatica, IRA e chetoacidosi diabetica', 'Bloccano la pompa Na⁺/K⁺ cardiaca', 'Stimolano massivamente il pancreas a produrre insulina', 'Provocano grave ritenzione idrica e ipertensione'],
      ans: 0, hint: 'Derivate dalla florizina: eliminano glucosio (300–500 kcal/die) direttamente con le urine!',
      rat: 'La glicosuria indotta abbassa glicemia a digiuno e post-prandiale senza ipoglicemia e riduce il volume extracellulare, ma la presenza di glucosio nelle urine favorisce infezioni urinarie e disidratazione.',
      reg: 'Educare il paziente a corretta idratazione, igiene intima e riconoscimento dei segni di infezione urinaria o chetoacidosi.',
      tip: 'Gliflozine (SGLT2-i) = Glicosuria (no ipoglicemia, ↓ peso/PA) · Vigilare IVU, ipovolemia e DKA!'
    },

    /* ================= 7. BOSS CLINICO FARMACOLOGIA (8) ================= */
    fa_b1: {
      id: 'fa_b1', area: 'Esame Finale Farmacologia',
      q: 'Un paziente in terapia con Warfarin inizia Fenobarbital (induttore CYP450) e contemporaneamente assume Aspirina. Quale doppia interazione stai osservando?',
      opts: ['Fenobarbital → interazione farmacocinetica (induzione CYP, ↓ concentrazione Warfarin); Aspirina → interazione farmacodinamica (+ spiazzamento proteine, ↑ rischio emorragico)', 'Nessuna interazione clinicamente rilevante', 'Entrambe aumentano solo la pressione arteriosa', 'Solo incompatibilità in siringa'],
      ans: 0, hint: 'Distingui sempre interazioni farmacocinetiche (ADME/CYP) da farmacodinamiche (effetto sinergico/opposto)!',
      rat: 'Gli induttori enzimatici riducono i livelli di Warfarin, mentre l’ASA somma l’azione antiaggregante irreversibile (COX-1) e spiazza il Warfarin dalle proteine plasmatiche.',
      reg: 'Controllo stretto dell’INR e riconciliazione farmacologica a ogni variazione di terapia.',
      tip: 'Fenobarbital+Warfarin = Induzione PK · Aspirina+Warfarin = Sinergia emorragica PD + Spiazzamento!'
    },
    fa_b2: {
      id: 'fa_b2', area: 'Esame Finale Farmacologia',
      q: 'Paziente di 12 anni con influenza e febbre 39,1°C: quale antipiretico scegli e quale farmaco è ASSOLUTAMENTE controindicato?',
      opts: ['Scegli PARACETAMOLO; è assolutamente controindicata l’ASPIRINA (<16 anni nelle infezioni virali per rischio Sindrome di Reye)', 'Scegli Aspirina 1000 mg; vieti il paracetamolo', 'Scegli Ketorolac IM per 10 giorni', 'Scegli Codeina ad alte dosi'],
      ans: 0, hint: 'Sindrome di Reye = encefalopatia + gravi lesioni epatiche nei minori di 16 anni!',
      rat: 'Il paracetamolo è la prima scelta pediatrica (anche la codeina è controindicata nei pazienti pediatrici!).',
      reg: 'Rispettare sempre la dose pro-kg evitando sovradosaggi occulti da farmaci combinati.',
      tip: 'Febbre pediatrica virale = PARACETAMOLO · MAI Aspirina (<16 aa: S. di Reye) · MAI Codeina!'
    },
    fa_b3: {
      id: 'fa_b3', area: 'Esame Finale Farmacologia',
      q: 'Paziente in terapia con Enalapril (ACE-i) + Spironolattone assume anche FANS da banco per lombalgia. Quali due complicanze acute rischi maggiormente?',
      opts: ['IPERKALIEMIA grave (aritmie) e NEFROTOSSICITÀ / Insufficienza Renale Acuta (triplo blocco/riduzione perfusione renale)', 'Ipoglicemia e ipokaliemia severa', 'Sindrome da astinenza da benzodiazepine', 'Solo fotosensibilità cutanea'],
      ans: 0, hint: 'ACE-i + Risparmiatore K⁺ + FANS = combinazione ad altissimo rischio rene/potassio!',
      rat: 'ACE-i e spironolattone trattengono potassio; i FANS inibiscono le prostaglandine renali vasodilatatrici causando ritenzione idrosalina, iperkaliemia e IRA.',
      reg: 'Monitorare creatinina, diuresi e K⁺ sierico; educare il paziente a non assumere FANS da banco in autonomia.',
      tip: 'ACE-i + Spironolattone + FANS = Allarme IPERKALIEMIA + IRA!'
    },
    fa_b4: {
      id: 'fa_b4', area: 'Esame Finale Farmacologia',
      q: 'Un paziente con dolore oncologico passa da Morfina 60 mg/die per OS a Morfina per via EV/SC. Secondo il rapporto di equipotenza (OS:EV = 1:3), qual è la dose parenterale equivalente?',
      opts: ['60 mg/die EV', '20 mg/die EV (rapporto OS:EV = 1:3 per l’effetto di primo passaggio orale!)', '180 mg/die EV', '5 mg/die EV'],
      ans: 1, hint: 'La morfina orale ha biodisponibilità ~25%: per via EV/SC serve 1/3 della dose orale!',
      rat: 'Il rapporto di equipotenza morfina OS : EV = 1:3 (e OS : SC = 1:3; OS : rettale = 1:1). Dare 60 mg EV al posto di 20 mg causerebbe overdose letale!',
      reg: 'Ricorda anche Ossicodone : Morfina = 1:2 (20 mg OxyContin = 40 mg Morfina OS).',
      tip: 'Equipotenza Morfina: OS:EV = 1:3 (60 mg OS → 20 mg EV) · OS:Rettale = 1:1!'
    },
    fa_b5: {
      id: 'fa_b5', area: 'Esame Finale Farmacologia',
      q: 'In reparto devi ricostituire un antibiotico EV in polvere (prescrizione 1,5 g; fiale da 500 mg) e preparare un chemioterapico. Quali regole applichi?',
      opts: ['Antibiotico: 3 fiale (1500/500 mg) verificando diluente compatibile e stabilità; Chemioterapico: preparazione OBBLIGATORIA sotto cappa a flusso laminare verticale', 'Antibiotico: 1 fiala; Chemioterapico: sul bancone aperto del reparto', 'Sciogliere l’antibiotico sempre con calcio gluconato', 'Usare la stessa siringa per entrambi'],
      ans: 0, hint: 'Scala grammi + ricostituzione sicura + protezione operatore/farmaco con cappa verticale.',
      rat: 'La conversione esatta delle unità e il rispetto delle cappe a flusso laminare verticale azzerano errori di dosaggio ed esposizione professionale a mutageni.',
      reg: 'Verificare sempre etichetta, limpidezza della soluzione ricostituita e tempo massimo di stabilità.',
      tip: '1,5 g = 3×500 mg · Antineoplastici = Cappa a flusso laminare VERTICALE!'
    },
    fa_b6: {
      id: 'fa_b6', area: 'Esame Finale Farmacologia',
      q: 'Paziente con sepsi nosocomiale da MRSA (Gram+ multiresistente) allergico alle penicilline: quale classe/molecola è indicata e perché gli antibiotici non vanno sospesi appena passa la febbre?',
      opts: ['VANCOMICINA (glicopeptide) o Ceftarolina (5ª gen se non allergia grave); interrompere prematuramente seleziona ceppi resistenti causando recidive', 'Penicillina V orale per 1 giorno', 'Aztreonam inalatorio', 'Paracetamolo ad alte dosi'],
      ans: 0, hint: 'MRSA = Gram+ resistente alle classiche β-lattamine.',
      rat: 'La vancomicina copre i Gram+ multiresistenti (MRSA, Enterococcus) ed è sicura negli allergici alle penicilline; completare il ciclo previene l’antibioticoresistenza.',
      reg: 'Monitorare funzione renale durante terapia con glicopeptidi o cefalosporine+aminoglicosidi.',
      tip: 'MRSA + Allergia penicilline = VANCOMICINA · Rispettare sempre la durata completa del ciclo!'
    },
    fa_b7: {
      id: 'fa_b7', area: 'Esame Finale Farmacologia',
      q: 'Un paziente con DM2 in terapia con Metformina viene ricoverato per sepsi ipossica con insufficienza renale acuta e lattati 6,4 mmol/L. Quale provvedimento farmacologico è urgente?',
      opts: ['Raddoppiare la metformina per abbassare la glicemia', 'Sospendere SUBITO la Metformina (rischio ACIDOSI LATTICA fatale!) e passare a controllo glicemico ospedaliero con Insulina rapida/ultrarapida secondo prescrizione', 'Aggiungere un corticosteroide per abbassare la glicemia', 'Infondere insulina Glargine in bolo EV'],
      ans: 1, hint: 'Ipossia + IR + Metformina = Acidosi Lattica; in acuto ospedaliero si usa insulina rapida!',
      rat: 'La metformina va sospesa in IR, shock, ipossia o insufficienza epatica; i glucocorticoidi peggiorerebbero l’iperglicemia e la Glargine non si infonde mai EV.',
      reg: 'Monitorare EGA (pH, lattati, HCO₃⁻), glicemia oraria e potassio sierico.',
      tip: 'IR/Ipossia + Lattati ↑ = STOP METFORMINA (acidosi lattica!) → Insulina rapida!'
    },
    fa_b8: {
      id: 'fa_b8', area: 'Esame Finale Farmacologia',
      q: 'Durante somministrazione di un paziente in terapia cronica con Triazolam (BDZ a breve emivita, 4h) e Furosemide per scompenso, quale doppio errore assistenziale devi prevenire?',
      opts: ['MAI sospendere bruscamente la BDZ a breve emivita (crisi d’astinenza severa/convulsioni → scalaggio graduale!) e monitorare K⁺/Ca²⁺/udito con Furosemide (evitando FANS che ne riducono l’efficacia)', 'Sospendere la BDZ di colpo e aggiungere alcol alla sera', 'Dare Furosemide insieme a indometacina per potenziarla', 'Sostituire la Furosemide con Acido Tranexamico'],
      ans: 0, hint: 'Le BDZ a breve emivita danno crisi d’astinenza più severe; i FANS antagonizzano i diuretici dell’ansa!',
      rat: 'La sospensione brusca di BDZ (specie emivita breve) scatena ansia di rimbalzo, tremori e convulsioni; la furosemide induce ipokaliemia, ipocalcemia e ototossicità.',
      reg: 'L’educazione terapeutica infermieristica previene sospensioni brusche, interazioni pericolose e riospedalizzazioni.',
      tip: 'BDZ breve t½ = Scalaggio graduale (NO stop brusco!) · Furosemide = Monitora K⁺/Ca²⁺/udito, NO FANS!'
    }
  };

  var WARD_QUESTIONS = {
    fa_pk: ['fa_pk1', 'fa_pk2', 'fa_pk3', 'fa_pk4', 'fa_pk5', 'fa_pk6', 'fa_pk7', 'fa_pk8', 'fa_pk9', 'fa_pk10'],
    fa_pd: ['fa_pd1', 'fa_pd2', 'fa_pd3', 'fa_pd4', 'fa_pd5', 'fa_pd6', 'fa_pd7', 'fa_pd8', 'fa_pd9', 'fa_pd10'],
    fa_gal: ['fa_gal1', 'fa_gal2', 'fa_gal3', 'fa_gal4', 'fa_gal5', 'fa_gal6', 'fa_gal7', 'fa_gal8', 'fa_gal9', 'fa_gal10'],
    fa_dol: ['fa_dol1', 'fa_dol2', 'fa_dol3', 'fa_dol4', 'fa_dol5', 'fa_dol6', 'fa_dol7', 'fa_dol8', 'fa_dol9', 'fa_dol10'],
    fa_cv: ['fa_cv1', 'fa_cv2', 'fa_cv3', 'fa_cv4', 'fa_cv5', 'fa_cv6', 'fa_cv7', 'fa_cv8', 'fa_cv9', 'fa_cv10'],
    fa_chem: ['fa_ch1', 'fa_ch2', 'fa_ch3', 'fa_ch4', 'fa_ch5', 'fa_ch6', 'fa_ch7', 'fa_ch8', 'fa_ch9', 'fa_ch10']
  };

  var URGENCIES = {
    fa_pk: [
      { id: 'uf_pk1', bedIdx: 0, title: 'Intossicazione Acuta da Acido Debole (Salicilati)', qId: 'fa_pk4', vitals: [{ l: 'pH Urine', v: '5,2 (Acido)', a: true }, { l: 'FR', v: '28/m', a: true }, { l: 'Salicilemia', v: 'ALTA!', a: true }, { l: 'PA', v: '112/70' }], labs: 'Volontario/paziente in intossicazione da acido debole (aspirina): occorre favorire l’eliminazione renale tramite intrappolamento ionico!' },
      { id: 'uf_pk2', bedIdx: 1, title: 'Tossicità da Metabolizzatore Lento CYP2D6', qId: 'fa_pk8', vitals: [{ l: 'TDM Plasma', v: '4,2x MTC!', a: true }, { l: 'CYP2D6', v: 'Lento', a: true }, { l: 'FC', v: '48 bpm', a: true }, { l: 'GCS', v: '13', a: true }], labs: 'Dopo dose standard di farmaco attivo metabolizzato da CYP2D6 compaiono segni di accumulo plasmatico 4x superiore alla norma.' },
      { id: 'uf_pk3', bedIdx: 2, title: 'Fallimento Terapeutico da Induzione Enzimatica', qId: 'fa_pk7', vitals: [{ l: 'TDM Plasma', v: 'SOTTO MEC!', a: true }, { l: 'Co-terapia', v: 'Fenobarbital', a: true }, { l: 'INR', v: '1,2', a: true }, { l: 'PA', v: '136/84' }], labs: 'L’introduzione di un potente induttore enzimatico epatico ha fatto crollare le concentrazioni plasmatiche del farmaco principale.' },
      { id: 'uf_pk4', bedIdx: 3, title: 'Spiazzamento da Proteine Plasmatiche (Albumina)', qId: 'fa_pk9', vitals: [{ l: 'Albumina', v: '2,4 g/dL', a: true }, { l: 'Quota Libera', v: '↑↑ CRITICA', a: true }, { l: 'INR', v: '5,6', a: true }, { l: 'PA', v: '104/62' }], labs: 'Paziente ipoalbuminemico assume salicilati ad alte dosi insieme a warfarin: brusco aumento della frazione farmacologicamente attiva!' },
      { id: 'uf_pk5', bedIdx: 0, title: 'Rischio Tossicità Neonatale (Cinetica Immatura)', qId: 'fa_pk10', vitals: [{ l: 'Età', v: 'Neonato 12 gg', a: true }, { l: 'Metabolismo', v: '-70% Epatico', a: true }, { l: 'BEE', v: 'Immatura', a: true }, { l: 'SpO₂', v: '95%' }], labs: 'Verifica critica di farmacocinetica neonatale prima di allestire una terapia sistemica a rischio accumulo.' },
      { id: 'uf_pk6', bedIdx: 2, title: 'Emergenza Somministrazione EV vs 1° Passaggio', qId: 'fa_pk5', vitals: [{ l: 'Biodisponib.', v: '100% EV', a: true }, { l: 'Accesso', v: 'CVP 18G' }, { l: 'PA', v: '92/58', a: true }, { l: 'FC', v: '116 bpm', a: true }], labs: 'Situazione acuta in cui serve conoscere biodisponibilità, velocità di picco e rischi della via endovenosa.' }
    ],
    fa_pd: [
      { id: 'uf_pd1', bedIdx: 0, title: 'Shock Anafilattico Acuto (Scelta Adrenergica)', qId: 'fa_pd7', vitals: [{ l: 'PA', v: '72/40!', a: true }, { l: 'SpO₂', v: '85%!', a: true }, { l: 'Cute', v: 'Orticaria/Edema', a: true }, { l: 'FC', v: '134 bpm', a: true }], labs: 'Reazione anafilattica fulminante con broncospasmo e collasso pressorio: serve l’agonista adrenergico salvavita!' },
      { id: 'uf_pd2', bedIdx: 1, title: 'Broncospasmo da Antagonismo Fisiologico (β-Bloccante)', qId: 'fa_pd4', vitals: [{ l: 'SpO₂', v: '87%!', a: true }, { l: 'FR', v: '30/m', a: true }, { l: 'Farmaci', v: 'Propranololo', a: true }, { l: 'Sibilo', v: 'Diffuso', a: true }], labs: 'Paziente asmatico in terapia con salbutamolo ha assunto propranololo (β-bloccante non selettivo): crisi broncospastica acuta!' },
      { id: 'uf_pd3', bedIdx: 2, title: 'Curarizzazione senza Sedazione / Apnea', qId: 'fa_pd9', vitals: [{ l: 'FR', v: '0 (Apnea!)', a: true }, { l: 'Coscienza', v: 'SVEGLIO!', a: true }, { l: 'SpO₂', v: '84%!', a: true }, { l: 'FC', v: '132 bpm', a: true }], labs: 'Somministrato bloccante neuromuscolare (succinilcolina/vecuronio): paralisi diaframmatica con coscienza intatta!' },
      { id: 'uf_pd4', bedIdx: 3, title: 'ADR Grave di Tipo B (Ipersensibilità Individuale)', qId: 'fa_pd6', vitals: [{ l: 'Tipo ADR', v: 'Imprevedibile', a: true }, { l: 'Rash', v: 'Diffuso ++', a: true }, { l: 'PA', v: '94/58', a: true }, { l: 'TC', v: '38,2°C', a: true }], labs: 'Insorgenza improvvisa di reazione allergica grave a dose terapeutica: classificazione secondo Aronson & Edwards!' },
      { id: 'uf_pd5', bedIdx: 1, title: 'Inibizione Assorbimento Tetracicline con Calcio', qId: 'fa_pd5', vitals: [{ l: 'Terapia', v: 'Tetraciclina', a: true }, { l: 'Pasto', v: 'Latte + Ferro', a: true }, { l: 'TC', v: '38,6°C', a: true }, { l: 'PCR', v: '118 mg/L', a: true }], labs: 'L’infezione non regredisce perché il paziente assume sempre le compresse di tetraciclina con latte e integratore di ferro.' },
      { id: 'uf_pd6', bedIdx: 0, title: 'Blocco Irreversibile Recettoriale (Emax ↓)', qId: 'fa_pd3', vitals: [{ l: 'Emax', v: '42% (Ridotta!)', a: true }, { l: 'Agonista', v: 'Dose Massima', a: true }, { l: 'PA', v: '88/54', a: true }, { l: 'FC', v: '112 bpm' }], labs: 'Anche aumentando al massimo la dose dell’agonista, la risposta massimale resta dimezzata: che tipo di antagonista è presente?' }
    ],
    fa_gal: [
      { id: 'uf_g1', bedIdx: 0, title: 'Rischio Errore Siringa Insulina 50 UI vs 100 UI', qId: 'fa_gal2', vitals: [{ l: 'Prescrizione', v: '12 UI Rapida', a: true }, { l: 'Siringa', v: '100 UI (2/tacca!)', a: true }, { l: 'HGT', v: '218 mg/dL' }, { l: 'Allerta', v: 'LASA / UI', a: true }], labs: 'Prima di aspirare l’insulina scopri che in cassetto ci sono siringhe da 100 UI invece di 50 UI: rischio dose doppia!' },
      { id: 'uf_g2', bedIdx: 1, title: 'Incompatibilità Calcio + Ceftriaxone in Ricostituzione', qId: 'fa_gal5', vitals: [{ l: 'Solvente', v: 'Contiene Ca²⁺!', a: true }, { l: 'Farmaco', v: 'Polvere EV', a: true }, { l: 'Rischio', v: 'Precipitato!', a: true }, { l: 'Stabilità', v: 'Max 6 ore' }], labs: 'Stai per ricostituire una polvere parenterale EV ma il diluente sul carrello contiene calcio: blocco immediato!' },
      { id: 'uf_g3', bedIdx: 2, title: 'Allestimento Chemioterapico Fuori Cappa', qId: 'fa_gal6', vitals: [{ l: 'Farmaco', v: 'Antineoplastico', a: true }, { l: 'Rischio', v: 'Mutageno!', a: true }, { l: 'Cappa', v: 'Verticale ✓', a: true }, { l: 'DPI', v: 'Obbligatori' }], labs: 'Richiesta urgente di ricostituzione di un antiblastico: quale cappa protegge sia l’operatore sia il farmaco?' },
      { id: 'uf_g4', bedIdx: 3, title: 'Conversione Urgente Scala Grammi (1,8 g / 600 mg)', qId: 'fa_gal1', vitals: [{ l: 'Ordine', v: '1,8 g EV', a: true }, { l: 'Fiale', v: '600 mg/fiala', a: true }, { l: 'TC', v: '39,2°C', a: true }, { l: 'PA', v: '100/60' }], labs: 'Sepsi in atto: devi convertire istantaneamente 1,8 g in mg per prelevare il numero esatto di fiale da 600 mg!' },
      { id: 'uf_g5', bedIdx: 0, title: 'Richiesta Farmaco Off-Label senza Consenso', qId: 'fa_gal7', vitals: [{ l: 'Uso', v: 'OFF-LABEL', a: true }, { l: 'Consenso', v: 'MANCANTE!', a: true }, { l: 'Evidenze', v: 'CTS / AIFA' }, { l: 'Stato', v: 'Stabile' }], labs: 'Proposta di somministrazione off-label di amantadina: quali requisiti legali e clinici sono indispensabili?' },
      { id: 'uf_g6', bedIdx: 2, title: 'Calcolo Rapido Volume da Aspirare (100 mg · 25 mg/mL)', qId: 'fa_gal10', vitals: [{ l: 'Dose', v: '100 mg EV', a: true }, { l: 'Conc.', v: '25 mg/mL', a: true }, { l: 'Flacone', v: '10 mL' }, { l: 'FC', v: '110 bpm' }], labs: 'Verifica critica del volume in mL da aspirare in siringa dalla soluzione ricostituita.' }
    ],
    fa_dol: [
      { id: 'uf_d1', bedIdx: 0, title: 'Overdose Acuta da Oppioidi (Miosi + FR 3/min)', qId: 'fa_dol7', vitals: [{ l: 'FR', v: '3 atti/m!', a: true }, { l: 'Pupille', v: 'MIOSI puntif.', a: true }, { l: 'SpO₂', v: '78%!', a: true }, { l: 'GCS', v: '6 (Coma)', a: true }], labs: 'Paziente in terapia con morfina/fentanyl trovato cianotico, in coma con respiro agonico: somministrare l’antidoto salvavita!' },
      { id: 'uf_d2', bedIdx: 1, title: 'Sovradosaggio Acuto di Paracetamolo (6 ore fa)', qId: 'fa_dol3', vitals: [{ l: 'Dose', v: '12 g (6h fa!)', a: true }, { l: 'AST/ALT', v: 'In rialzo ↑', a: true }, { l: 'NAPQI', v: 'TOSSICO!', a: true }, { l: 'PA', v: '116/72' }], labs: 'Ingestione accidentale massiva di paracetamolo 6 ore fa: esaurimento del glutatione epatico in corso!' },
      { id: 'uf_d3', bedIdx: 2, title: 'Emorragia Gastrica da Ketorolac (8° giorno!)', qId: 'fa_dol2', vitals: [{ l: 'Terapia', v: 'Toradol 8 gg!', a: true }, { l: 'Hb', v: '8,2 g/dL!', a: true }, { l: 'PA', v: '92/56', a: true }, { l: 'Feci', v: 'Melena!', a: true }], labs: 'Paziente ha proseguito autonomamente Ketorolac oltre i 5 giorni massimi consentiti: ulcera sanguinante acuta!' },
      { id: 'uf_d4', bedIdx: 3, title: 'Crisi d’Astinenza da Sospensione Brusca di BDZ', qId: 'fa_dol9', vitals: [{ l: 'Farmaco', v: 'Triazolam STOP', a: true }, { l: 'SNC', v: 'Tremori/Agit.', a: true }, { l: 'FC', v: '122 bpm', a: true }, { l: 'Rischio', v: 'Convulsioni!', a: true }], labs: 'Interruzione improvvisa di benzodiazepina a breve emivita dopo mesi di uso: ansia di rimbalzo, tremori ed eccitabilità!' },
      { id: 'uf_d5', bedIdx: 1, title: 'Scompenso Iperglicemico da Corticosteroidi', qId: 'fa_dol4', vitals: [{ l: 'HGT', v: '346 mg/dL!', a: true }, { l: 'K⁺', v: '3,1 mEq/L', a: true }, { l: 'Terapia', v: 'Prednisone EV', a: true }, { l: 'PA', v: '158/94', a: true }], labs: 'Paziente diabetico in terapia corticosteroidea ad alte dosi sviluppa iperglicemia severa e ipokaliemia.' },
      { id: 'uf_d6', bedIdx: 0, title: 'Rischio Sindrome di Reye in Minore con Influenza', qId: 'fa_dol1', vitals: [{ l: 'Età', v: '13 anni', a: true }, { l: 'TC', v: '39,3°C', a: true }, { l: 'Diagnosi', v: 'Influenza vir.', a: true }, { l: 'Richiesta', v: 'Aspirina?', a: true }], labs: 'Un familiare propone di dare aspirina al ragazzo tredicenne con febbre virale: intervento educativo immediato!' }
    ],
    fa_cv: [
      { id: 'uf_c1', bedIdx: 0, title: 'Angioedema Acuto & Tosse da ACE-Inibitore', qId: 'fa_cv1', vitals: [{ l: 'Labbra', v: 'ANGIOEDEMA!', a: true }, { l: 'SpO₂', v: '91%', a: true }, { l: 'Farmaco', v: 'Enalapril 4° g', a: true }, { l: 'PA', v: '102/64' }], labs: 'Nella prima settimana di ACE-inibitore compaiono tosse stizzosa e gonfiore acuto di labbra/lingua da accumulo di bradichinina!' },
      { id: 'uf_c2', bedIdx: 1, title: 'Iperkaliemia Grave da Spironolattone + ACE-i', qId: 'fa_cv3', vitals: [{ l: 'K⁺', v: '6,5 mEq/L!', a: true }, { l: 'ECG', v: 'Onde T alte!', a: true }, { l: 'Terapia', v: 'Spironol+Ramip', a: true }, { l: 'FC', v: '50 bpm', a: true }], labs: 'Associazione tra risparmiatore di potassio e ACE-inibitore ha indotto iperkaliemia aritmica grave!' },
      { id: 'uf_c3', bedIdx: 2, title: 'Emorragia Maggiore da Warfarin (INR 7,1)', qId: 'fa_cv6', vitals: [{ l: 'INR', v: '7,1!', a: true }, { l: 'Hb', v: '8,4 g/dL', a: true }, { l: 'PA', v: '90/54', a: true }, { l: 'Ematuria', v: 'Franca!', a: true }], labs: 'Sovradosaggio di anticoagulante antagonista della Vitamina K con sanguinamento attivo.' },
      { id: 'uf_c4', bedIdx: 3, title: 'Rabdomiolisi da Statina + Riso Rosso Fermentato', qId: 'fa_cv10', vitals: [{ l: 'CPK', v: '4.850 U/L!', a: true }, { l: 'Urine', v: 'Scure (Cola)', a: true }, { l: 'Mialgia', v: 'Severa ++', a: true }, { l: 'Creat.', v: '2,3 mg/dL', a: true }], labs: 'Il paziente ha aggiunto di nascosto riso rosso fermentato (Monacolina K) alla statina serale: mialgie intense e CPK alle stelle!' },
      { id: 'uf_c5', bedIdx: 0, title: 'Ipokaliemia & Ototossicità da Furosemide EV', qId: 'fa_cv2', vitals: [{ l: 'K⁺', v: '2,8 mEq/L!', a: true }, { l: 'Ca²⁺', v: '7,6 mg/dL', a: true }, { l: 'Acufeni', v: 'Presenti!', a: true }, { l: 'PA', v: '94/56', a: true }], labs: 'Infusione rapida ad alte dosi di diuretico dell’ansa: calo elettrolitico multiplo e comparsa di ipoacusia/acufeni!' },
      { id: 'uf_c6', bedIdx: 2, title: 'Trombosi Subacuta Stent (Clopidogrel + IPP)', qId: 'fa_cv4', vitals: [{ l: 'Dolore', v: 'Toracico 8/10', a: true }, { l: 'ECG', v: 'ST ↑!', a: true }, { l: 'Terapia', v: 'Clopid+Omepraz', a: true }, { l: 'PA', v: '104/66' }], labs: 'Sospetta ridotta attivazione del clopidogrel per interazione farmacocinetica con IPP inibitore di CYP2C19!' }
    ],
    fa_chem: [
      { id: 'uf_m1', bedIdx: 0, title: 'Acidosi Lattica Acuta da Metformina in IRA', qId: 'fa_ch7', vitals: [{ l: 'Lattati', v: '7,8 mmol/L!', a: true }, { l: 'pH', v: '7,19!', a: true }, { l: 'Creat.', v: '3,4 mg/dL', a: true }, { l: 'FR', v: '30/m', a: true }], labs: 'Paziente DM2 disidratato ha continuato la metformina nonostante IRA e ipossia: grave acidosi metabolica lattica!' },
      { id: 'uf_m2', bedIdx: 1, title: 'Cistite Emorragica & Cardiotossicità in Chemio', qId: 'fa_ch4', vitals: [{ l: 'Urine', v: 'Ematuria viva!', a: true }, { l: 'FEVS', v: '40% (↓)', a: true }, { l: 'Terapia', v: 'Ciclof/Doxorub', a: true }, { l: 'PA', v: '102/64' }], labs: 'Paziente in schema R-CHOP sviluppa ematuria macroscopica da ciclofosfamide e dispnea da cardiotossicità da antracicline!' },
      { id: 'uf_m3', bedIdx: 2, title: 'Reazione Infusionale (IRR) da Rituximab EV', qId: 'fa_ch5', vitals: [{ l: 'TC', v: '39,0°C!', a: true }, { l: 'Brividi', v: 'Intensi ++', a: true }, { l: 'PA', v: '88/52', a: true }, { l: 'SpO₂', v: '90%', a: true }], labs: 'Durante la prima infusione di anticorpo monoclonale anti-CD20 (Rituximab) insorge febbre alta, brividi e ipotensione!' },
      { id: 'uf_m4', bedIdx: 3, title: 'Ipoglicemia Severa da Sulfanilurea / Insulina', qId: 'fa_ch6', vitals: [{ l: 'HGT', v: '46 mg/dL!', a: true }, { l: 'Sudor.', v: 'Profusa', a: true }, { l: 'Terapia', v: 'Glargine EV?!', a: true }, { l: 'FC', v: '118 bpm', a: true }], labs: 'Errore critico di somministrazione insulinica: quale insulina può andare EV e quali sono le tempistiche di Lispro, Regolare e Glargine?' },
      { id: 'uf_m5', bedIdx: 1, title: 'Colite Pseudomembranosa / MRSA in Reparto', qId: 'fa_ch3', vitals: [{ l: 'Tampone', v: 'MRSA / C.diff!', a: true }, { l: 'TC', v: '38,7°C', a: true }, { l: 'Allergia', v: 'Penicilline!', a: true }, { l: 'GB', v: '18.200/µL', a: true }], labs: 'Paziente allergico alle penicilline sviluppa infezione da Gram+ multiresistente (MRSA): scelta antibiotica salvavita!' },
      { id: 'uf_m6', bedIdx: 0, title: 'Chetoacidosi & IVU in Terapia con Gliflozine (SGLT2-i)', qId: 'fa_ch10', vitals: [{ l: 'Glicosuria', v: '++++', a: true }, { l: 'Chetoni', v: 'Alti ↑', a: true }, { l: 'PA', v: '92/58', a: true }, { l: 'Disuria', v: 'Febbre 38,5°C', a: true }], labs: 'Paziente in terapia con gliflozina sviluppa ipovolemia, infezione urinaria febbrile e chetoacidosi diabetica!' }
    ]
  };

  var STUDY_SHEETS = {
    fa_0: {
      id: 'fa_0', title: 'Numeri d’Oro & Regole Salvavita di Farmacologia',
      badge: 'SINTESI GENERALE · 13 LEZIONI',
      bullets: [
        '<strong>Responsabilità & Sviluppo:</strong> DM 739/94 (prescrizione medica · somministrazione infermieristica). Fasi cliniche: I sani · II dose/efficacia · III migliaia pz (randomizzato/doppio cieco) · IV farmacovigilanza (AIFA/EMA).',
        '<strong>ADME & CYP450:</strong> EV = biodisponibilità 100% (no 1° passaggio). Intrappolamento ionico: acidi deboli → alcalinizza urine; basi deboli → acidifica urine. Induzione CYP → ↓ concentrazione; Inibizione / Metabolizzatore lento (2–5x) → ↑ tossicità.',
        '<strong>Dosi, UI & Cappa:</strong> 1 g = 1000 mg · Siringa 50 UI = 1 UI/tacca · Siringa 100 UI = 2 UI/tacca · 1 UI insulina ≠ 1 UI eparina · % liquidi = g/100 mL · Antineoplastici SEMPRE sotto cappa a flusso laminare verticale.',
        '<strong>Antidoti & Emergenze:</strong> Oppioidi (miosi + FR 2–3) → <strong>Naloxone</strong> · Paracetamolo (NAPQI) → <strong>N-Acetilcisteina &lt; 10h</strong> · Anafilassi → <strong>Adrenalina</strong> · Aspirina &lt;16 aa → NO (S. di Reye → Paracetamolo).',
        '<strong>Cardio, Antibiotici, Onco & Diabete:</strong> Morfina OS:EV = 1:3 · Ketorolac max 5 gg · ACE-i tosse vs Sartani · Warfarin MAI in gravidanza · Rivaroxaban a stomaco pieno · Vancomicina MRSA/C.diff · Metformina STOP in IR/ipossia (acidosi lattica)!'
      ]
    },
    fa_1: {
      id: 'fa_1', title: 'Lab 1 · Farmacocinetica (ADME), CYP450 & Sviluppo',
      badge: 'LEZIONI 1–3 · ALA LABORATORIO',
      bullets: [
        '<strong>ADME:</strong> Assorbimento (diffusione passiva lipofili; orale subisce 1° passaggio epatico via vena porta; sublinguale/EV lo saltano), Distribuzione (solo quota LIBERA da proteine è attiva!), Metabolismo (Fase I CYP450 catabolica · Fase II coniugazione idrosolubile), Escrezione (renale/biliare + circolo enteroepatico).',
        '<strong>Intrappolamento Ionico:</strong> molecole ionizzate non attraversano le membrane; alcalinizzare urine elimina acidi deboli (aspirina, fenobarbital); acidificare urine elimina basi deboli.',
        '<strong>Variabilità & Genetica:</strong> Neonato (↑ H₂O, ↓ albumina, BEE immatura, metabolismo -70%, rene immaturo); Anziano (↓ albumina/enzimi/rene, politerapia); Metabolizzatori lenti CYP2D6 → concentrazioni 2–5x maggiori.'
      ]
    },
    fa_2: {
      id: 'fa_2', title: 'Lab 2 · Farmacodinamica, Recettori, ADR & SNA',
      badge: 'LEZIONI 4, 7–8 · ALA LABORATORIO',
      bullets: [
        '<strong>Recettori:</strong> GPCR (7 α-eliche: Gs ↑cAMP, Gi ↓cAMP, Gq PLC/IP₃/DAG), Chinasi (dimerizzazione/autofosforilazione → antitumorali/insulina), Nucleari (DNA → glucocorticoidi/estrogeni).',
        '<strong>Dose-Risposta:</strong> EC₅₀ misura Potenza (↓ EC₅₀ = più potente); Emax misura Efficacia (nulla negli antagonisti). Competitivo sposta a destra (Emax salva); Non competitivo abbassa Emax.',
        '<strong>ADR & SNA:</strong> ADR Tipo A (dose/meccanismo) vs Tipo B (allergiche/farmacogenetiche). Adrenalina (α/β → anafilassi/arresto), α₂ (Clonidina → ↓PA), β₂ (Salbutamolo → broncodilatazione vs Propranololo!). Curari = NO BEE (NO coscienza/dolore!) + paralisi respiratoria; Baclofen = GABA-B.'
      ]
    },
    fa_3: {
      id: 'fa_3', title: 'Lab 3 · Galenica, Diluizioni, UI & Off-Label',
      badge: 'LEZIONI 1 & 13 · ALA LABORATORIO',
      bullets: [
        '<strong>Preparazioni EV:</strong> Iniettabili pronte (no ricostituzione); Concentrati (richiedono DILUIZIONE a volume noto); Polveri/liofilizzati (richiedono RICOSTITUZIONE verificando diluente compatibile — es. NO calcio con ceftriaxone! — volume totale e conservazione).',
        '<strong>Unità di Misura:</strong> Scala grammi (1,8 g = 1800 mg = 3×600 mg). UI = effetto biologico (50 UI → 1 UI/tacca · 100 UI → 2 UI/tacca). Percentuali: liquidi g/100 mL (glucosio 5% = 5 g/100 mL); creme g/100 g.',
        '<strong>Sicurezza & Off-Label:</strong> Antineoplastici sotto <strong>cappa a flusso laminare verticale</strong>. Off-Label (es. amantadina nel Parkinson): responsabilità medica + evidenze scientifiche + no alternative + <strong>consenso informato</strong>.'
      ]
    },
    fa_4: {
      id: 'fa_4', title: 'Reparto 4 · FANS, Cortisonici, Oppioidi & Ansiolitici',
      badge: 'LEZIONI 5–7 · ALA CLINICA',
      bullets: [
        '<strong>FANS & Paracetamolo:</strong> Aspirina (COX irreversibile: 100 mg antiaggregante, 500–1000 antalgico, 3000 antinfiammatorio; MAI &lt;16 aa = S. di Reye). Ketorolac max 5 gg (gastrolesivo!). Coxib = ↑ rischio CV. Paracetamolo max 3–4 g/die (overdose NAPQI → <strong>N-Acetilcisteina &lt; 10h</strong>).',
        '<strong>Cortisonici & Dolore:</strong> Glucocorticoidi → ↑ glicemia, osteoporosi, Cushing, infezioni, ↓ K⁺, soppressione HPA. Dolore neuropatico NON risponde ai FANS. Codeina effetto tetto 240 mg/24h (NO pediatria); Morfina NO tetto (OS:EV = 1:3); Ossicodone:Morfina = 1:2 (+Naloxone anti-stipsi); Overdose oppioidi → <strong>Naloxone</strong>.',
        '<strong>Ansiolitici:</strong> GABA-A (Cl⁻): BDZ potenziano GABA (NO alcol, NO gravidanza, NO sospensione brusca specie emivita breve come triazolam!); Barbiturici Cl⁻ indipendente (rischio coma/morte). Buspirone (5-HT₁A): ansia generalizzata, no sedazione, latenza &gt; 2 settimane.'
      ]
    },
    fa_5: {
      id: 'fa_5', title: 'Reparto 5 · Cardio-Vascolare, Diuretici & Coagulazione',
      badge: 'LEZIONI 8–10 · ALA CLINICA',
      bullets: [
        '<strong>SRAA & Diuretici:</strong> ACE-i (↑ bradichinina → tosse secca/angioedema, 1ª dose ipotensione, ↑ K⁺, NO gravidanza, NO stenosi renale bilaterale) vs Sartani (NO tosse, MAI con ACE-i!). Ansa/Furosemide (↓ K⁺, ↓ Ca²⁺, ototossico, ridotto da FANS) · Tiazidici (↑ Ca²⁺, ↑ glicemia) · Risparmiatori K⁺ (Spironolattone ginecomastia vs Eplerenone; ↑↑ K⁺ con ACE-i!).',
        '<strong>Antiaggreganti & Anticoagulanti:</strong> Clopidogrel (profarmaco CYP2C19 → inibito da IPP!) vs Ticagrelor (reversibile, no profarmaco). EBPM (SC 12–24h, ↓ HIT). Warfarin (II-VII-IX-X, latenza 3–4 gg, INR, MAI gravidanza). DOAC: Rivaroxaban a <strong>stomaco pieno</strong>, Dabigatran renale.',
        '<strong>Fibrinolisi & Lipidi:</strong> Alteplasi/Tenecteplasi (lisano trombi) vs Ac. Tranexamico (antifibrinolitico). Statine (HMG-CoA, <strong>sera</strong>, CYP3A4 → CPK/rabdomiolisi; NO riso rosso/Monacolina K!). Fibrati = PPAR-α (↓ TG).'
      ]
    },
    fa_6: {
      id: 'fa_6', title: 'Reparto 6 · Antibiotici, Antineoplastici & Diabete',
      badge: 'LEZIONI 11–13 · ALA CLINICA',
      bullets: [
        '<strong>Antibiotici:</strong> Tossicità selettiva (INUTILI sui virus!). β-lattamine: Amoxicillina+Clavulanico, Piperacillina/Tazobactam &amp; Ceftazidima (Pseudomonas), Cefazolina (1ª profilassi), Ceftriaxone (3ª meningiti), Ceftarolina (5ª MRSA), Imipenem+Cilastatina. Vancomicina = MRSA &amp; C. difficile; Aztreonam = solo Gram− (FC).',
        '<strong>Oncologia:</strong> Ciclofosfamide (cistite emorragica), Cisplatino (nefro/ototossico, emesi), Capecitabina (mano-piede), MTX (DHFR, intratecale), Vinca (polim.) vs Tassani (depolim.), Doxorubicina &amp; Trastuzumab (cardiotossici!), Rituximab (anti-CD20, premedicazione/IRR), ADC/BiTE/CAR-T.',
        '<strong>Diabete:</strong> Lispro/Aspart (-15m), Regolare (-30/45m, EV!), Glargine (basale 24h, MAI EV). Metformina (1ª scelta DM2 sovrappeso, anti-iperglicemizzante → STOP in IR/ipossia per <strong>acidosi lattica</strong>!). Sulfaniluree/Repaglinide (canale K⁺ → ipoglicemia), GLP-1 (↓ peso), Gliptine (DPP-4), Gliflozine (SGLT2 glicosuria → IVU/ipovolemia/DKA).'
      ]
    }
  };

  var MEDAL_LIST = [
    { id: 'fa_m1', name: 'Medaglia ADME & CYP', ward: 'Lab Farmacocinetica' },
    { id: 'fa_m2', name: 'Medaglia Recettori & SNA', ward: 'Lab Farmacodinamica' },
    { id: 'fa_m3', name: 'Medaglia Galenica & Dosi', ward: 'Lab Galenica & UI' },
    { id: 'fa_m4', name: 'Medaglia Dolore & Antidoti', ward: 'Reparto Dolore & FANS' },
    { id: 'fa_m5', name: 'Medaglia Cardio & INR', ward: 'Reparto Cardio & Coag.' },
    { id: 'fa_m6', name: 'Medaglia Chemio & Diabete', ward: 'Reparto ATB, Onco & Diab.' }
  ];

  var ROOMS = {
    fa_esterno: {
      name: 'PIAZZALE CENTRO FARMACOLOGIA', isExterior: true,
      floor: '#4ade80', floorAlt: '#22c55e', wall: '#14532d',
      doors: [
        { x: 9, y: 5, to: 'fa_hall', tx: 9, ty: 11, label: 'ENTRA NEL CENTRO', color: '#7c3aed' },
        { x: 10, y: 5, to: 'fa_hall', tx: 10, ty: 11, label: 'ENTRA NEL CENTRO', color: '#7c3aed' }
      ],
      props: [
        { kind: 'tree', x: 1, y: 2 }, { kind: 'tree', x: 2, y: 4 }, { kind: 'tree', x: 17, y: 2 }, { kind: 'tree', x: 18, y: 4 },
        { kind: 'tree', x: 1, y: 9 }, { kind: 'tree', x: 18, y: 9 }, { kind: 'tree', x: 2, y: 12 }, { kind: 'tree', x: 17, y: 12 },
        { kind: 'lamp', x: 7, y: 6 }, { kind: 'lamp', x: 12, y: 6 }, { kind: 'lamp', x: 7, y: 10 }, { kind: 'lamp', x: 12, y: 10 },
        { kind: 'flowerbed', x: 4, y: 6 }, { kind: 'flowerbed', x: 14, y: 6 }, { kind: 'bench', x: 5, y: 9 }, { kind: 'bench', x: 14, y: 9 },
        { kind: 'ambulance', x: 14, y: 10, w: 3, h: 2 }
      ],
      npcs: [],
      pc: null, coffee: null
    },
    fa_hall: {
      name: 'HALL CENTRALE — LAB & CLINICA',
      floor: '#e2e8f0', floorAlt: '#cbd5e1', wall: '#334155', wallTop: '#64748b',
      splitHall: { leftLabel: '🧪 ALA LABORATORIO', rightLabel: '🏥 ALA CLINICA & TERAPIA' },
      doors: [
        { x: 9, y: 12, to: 'fa_esterno', tx: 9, ty: 7, label: 'USCITA', color: '#64748b' },
        { x: 10, y: 12, to: 'fa_esterno', tx: 10, ty: 7, label: 'USCITA', color: '#64748b' },
        { x: 1, y: 3, to: 'fa_pk', tx: 17, ty: 7, label: 'LAB ADME', color: '#7c3aed' },
        { x: 1, y: 7, to: 'fa_pd', tx: 17, ty: 7, label: 'LAB RECETTORI', color: '#0891b2' },
        { x: 1, y: 10, to: 'fa_gal', tx: 17, ty: 7, label: 'LAB GALENICA', color: '#2563eb' },
        { x: 18, y: 3, to: 'fa_dol', tx: 2, ty: 7, label: 'DOLORE/FANS', color: '#db2777' },
        { x: 18, y: 7, to: 'fa_cv', tx: 2, ty: 7, label: 'CARDIO/INR', color: '#dc2626' },
        { x: 18, y: 10, to: 'fa_chem', tx: 2, ty: 7, label: 'ATB/ONCO/DIAB', color: '#059669' },
        { x: 10, y: 1, to: 'fa_boss', tx: 10, ty: 11, label: 'BOSS CLINICO', color: '#eab308', requireMedals: 6 }
      ],
      props: [
        { kind: 'reception', x: 8, y: 3, w: 4, label: 'RECEPTION' },
        { kind: 'microscope', x: 4, y: 5 }, { kind: 'beakers', x: 5, y: 5 },
        { kind: 'trolley', x: 14, y: 5 }, { kind: 'cabinet', x: 15, y: 5 },
        { kind: 'chair', x: 4, y: 9 }, { kind: 'chair', x: 5, y: 9 }, { kind: 'chair', x: 14, y: 9 }, { kind: 'chair', x: 15, y: 9 },
        { kind: 'plant', x: 2, y: 1 }, { kind: 'plant', x: 17, y: 1 }, { kind: 'plant', x: 2, y: 11 }, { kind: 'plant', x: 17, y: 11 },
        { kind: 'gel', x: 7, y: 3 }, { kind: 'gel', x: 12, y: 3 }
      ],
      npcs: [
        {
          id: 'fa_recep', name: 'Nicole Ferri', role: 'Receptionist · Accettazione', x: 10, y: 4,
          style: 'receptionist', isGuide: true, qs: []
        }
      ],
      pc: { x: 11, y: 2, label: 'PC Numeri d’Oro Farmacologia', sheetId: 'fa_0' },
      coffee: { x: 8, y: 2, label: 'Angolo Caffè' }
    },

    /* -------- ALA SINISTRA: 3 LABORATORI DI FARMACOLOGIA -------- */
    fa_pk: {
      name: 'LAB FARMACOCINETICA (ADME & CYP)',
      floor: '#f5f3ff', floorAlt: '#ede9fe', wall: '#4c1d95', wallTop: '#7c3aed',
      medal: 'fa_m1', medalName: 'Medaglia ADME & CYP',
      zoneSign: { wallTitle: '🧪 ALA LAB · FARMACOCINETICA ADME & CYP450', accent: '#a78bfa', textCol: '#f5f3ff', floorTitle: 'LAB FARMACOCINETICA', floorSub: 'ADME · pKa · CYP450 · SPERIMENTAZIONE', floorBg: 'rgba(124, 58, 237, 0.08)', floorBorder: 'rgba(124, 58, 237, 0.28)', floorTextCol: '#6d28d9', floorY: 7.5 },
      doors: [{ x: 18, y: 7, to: 'fa_hall', tx: 2, ty: 3, label: 'HALL', color: '#64748b' }],
      props: [
        { kind: 'bed', x: 3, y: 3 }, { kind: 'microscope', x: 4, y: 3 }, { kind: 'bed', x: 3, y: 10 }, { kind: 'beakers', x: 4, y: 10 },
        { kind: 'bed', x: 12, y: 3 }, { kind: 'microscope', x: 13, y: 3 }, { kind: 'bed', x: 12, y: 10 }, { kind: 'beakers', x: 13, y: 10 },
        { kind: 'fumehood', x: 6, y: 1, w: 2, label: 'CAPPA LAB' }, { kind: 'labbench', x: 15, y: 2, w: 2 },
        { kind: 'cabinet', x: 1, y: 2 }, { kind: 'gel', x: 17, y: 5 }, { kind: 'bin', x: 17, y: 9 }
      ],
      npcs: [
        { id: 'fa_pk_med', name: 'Dr.ssa Nicole Rizzo', role: 'Farmacologa · Medaglia ADME', x: 10, y: 5, style: 'stoma', qs: WARD_QUESTIONS.fa_pk }
      ],
      pc: { x: 10, y: 1, label: 'PC Cartelle Cliniche', sheetId: 'fa_1' },
      egaMachine: { x: 15, y: 4, label: 'Analizzatore TDM / Lab' },
      labStation: { x: 14, y: 1, type: 'pk_lab', icon: '🧪', color: '#7c3aed', shortLabel: 'PK LAB', label: 'Lab ADME · Curva Plasmatica & pKa' },
      coffee: null
    },
    fa_pd: {
      name: 'LAB FARMACODINAMICA & RECETTORI',
      floor: '#ecfeff', floorAlt: '#cffafe', wall: '#164e63', wallTop: '#0891b2',
      medal: 'fa_m2', medalName: 'Medaglia Recettori & SNA',
      zoneSign: { wallTitle: '🧪 ALA LAB · FARMACODINAMICA, RECETTORI & SNA', accent: '#22d3ee', textCol: '#ecfeff', floorTitle: 'LAB RECETTORI & SNA', floorSub: 'GPCR · EC50 · ANTAGONISTI · ADR', floorBg: 'rgba(8, 145, 178, 0.08)', floorBorder: 'rgba(8, 145, 178, 0.28)', floorTextCol: '#0e7490', floorY: 7.5 },
      doors: [{ x: 18, y: 7, to: 'fa_hall', tx: 2, ty: 7, label: 'HALL', color: '#64748b' }],
      props: [
        { kind: 'bed', x: 3, y: 3 }, { kind: 'beakers', x: 4, y: 3 }, { kind: 'bed', x: 3, y: 10 }, { kind: 'microscope', x: 4, y: 10 },
        { kind: 'bed', x: 12, y: 3 }, { kind: 'ecg', x: 13, y: 3 }, { kind: 'bed', x: 12, y: 10 }, { kind: 'beakers', x: 13, y: 10 },
        { kind: 'labbench', x: 6, y: 1, w: 2 }, { kind: 'fumehood', x: 15, y: 2, w: 2, label: 'BANCO SNA' },
        { kind: 'crash', x: 1, y: 2 }, { kind: 'gel', x: 17, y: 5 }, { kind: 'bin', x: 17, y: 9 }
      ],
      npcs: [
        { id: 'fa_pd_med', name: 'Dr. Stefano Marini', role: 'Farmacologo · Medaglia Recettori', x: 10, y: 5, style: 'anesth', qs: WARD_QUESTIONS.fa_pd }
      ],
      pc: { x: 10, y: 1, label: 'PC Cartelle Cliniche', sheetId: 'fa_2' },
      egaMachine: { x: 15, y: 4, label: 'Analizzatore TDM / Lab' },
      labStation: { x: 14, y: 1, type: 'pd_lab', icon: '📈', color: '#0891b2', shortLabel: 'RECETTORI', label: 'Lab Recettori · Dose-Risposta & GPCR' },
      coffee: null
    },
    fa_gal: {
      name: 'LAB GALENICA, DILUIZIONI & OFF-LABEL',
      floor: '#eff6ff', floorAlt: '#dbeafe', wall: '#1e3a8a', wallTop: '#2563eb',
      medal: 'fa_m3', medalName: 'Medaglia Galenica & Dosi',
      zoneSign: { wallTitle: '🧪 ALA LAB · GALENICA, DILUIZIONI, UI & CAPPA', accent: '#60a5fa', textCol: '#eff6ff', floorTitle: 'LAB GALENICA & DOSI', floorSub: 'RICOSTITUZIONE · UI · % · CAPPA VERTICALE', floorBg: 'rgba(37, 99, 235, 0.08)', floorBorder: 'rgba(37, 99, 235, 0.28)', floorTextCol: '#1d4ed8', floorY: 7.5 },
      doors: [{ x: 18, y: 7, to: 'fa_hall', tx: 2, ty: 10, label: 'HALL', color: '#64748b' }],
      props: [
        { kind: 'bed', x: 3, y: 3 }, { kind: 'beakers', x: 4, y: 3 }, { kind: 'bed', x: 3, y: 10 }, { kind: 'microscope', x: 4, y: 10 },
        { kind: 'bed', x: 12, y: 3 }, { kind: 'beakers', x: 13, y: 3 }, { kind: 'bed', x: 12, y: 10 }, { kind: 'trolley', x: 13, y: 10 },
        { kind: 'fumehood', x: 6, y: 1, w: 2, label: 'CAPPA VERTICALE' }, { kind: 'labbench', x: 15, y: 2, w: 2 },
        { kind: 'cabinet', x: 1, y: 2 }, { kind: 'gel', x: 17, y: 5 }, { kind: 'bin', x: 17, y: 9 }
      ],
      npcs: [
        { id: 'fa_gal_med', name: 'Dr. Andrea Ferretti', role: 'Farmacista Ospedaliero · Medaglia', x: 10, y: 5, style: 'surgeon', qs: WARD_QUESTIONS.fa_gal }
      ],
      pc: { x: 10, y: 1, label: 'PC Cartelle Cliniche', sheetId: 'fa_3' },
      egaMachine: { x: 15, y: 4, label: 'Analizzatore TDM / Lab' },
      labStation: { x: 14, y: 1, type: 'gal_lab', icon: '💉', color: '#2563eb', shortLabel: 'GALENICA', label: 'Banco Siringa 50/100 UI & Cappa' },
      coffee: null
    },

    /* -------- ALA DESTRA: 3 REPARTI CLINICI OSPEDALIERI -------- */
    fa_dol: {
      name: 'REPARTO DOLORE, FANS & PSICOFARMACI',
      floor: '#fdf2f8', floorAlt: '#fce7f3', wall: '#831843', wallTop: '#db2777',
      medal: 'fa_m4', medalName: 'Medaglia Dolore & Antidoti',
      zoneSign: { wallTitle: '🏥 ALA CLINICA · TERAPIA DOLORE, FANS & ANTIDOTI', accent: '#f472b6', textCol: '#fdf2f8', floorTitle: 'REPARTO DOLORE & FANS', floorSub: 'FANS · OPPIOIDI · NALOXONE · BDZ', floorBg: 'rgba(219, 39, 119, 0.08)', floorBorder: 'rgba(219, 39, 119, 0.28)', floorTextCol: '#be185d', floorY: 7.5 },
      doors: [{ x: 1, y: 7, to: 'fa_hall', tx: 17, ty: 3, label: 'HALL', color: '#64748b' }],
      props: [
        { kind: 'bed', x: 5, y: 3 }, { kind: 'ecg', x: 6, y: 3 }, { kind: 'bed', x: 5, y: 10 }, { kind: 'ecg', x: 6, y: 10 },
        { kind: 'bed', x: 15, y: 3 }, { kind: 'ecg', x: 16, y: 3 }, { kind: 'bed', x: 15, y: 10 }, { kind: 'ecg', x: 16, y: 10 },
        { kind: 'trolley', x: 11, y: 3 }, { kind: 'cabinet', x: 18, y: 2 }, { kind: 'crash', x: 18, y: 5 },
        { kind: 'gel', x: 2, y: 5 }, { kind: 'bin', x: 2, y: 9 }
      ],
      npcs: [
        { id: 'fa_dol_med', name: 'Dr. Stefano Greco', role: 'Algologo · Medaglia Dolore', x: 11, y: 5, style: 'anesth', qs: WARD_QUESTIONS.fa_dol }
      ],
      pc: { x: 8, y: 1, label: 'PC Cartelle Cliniche', sheetId: 'fa_4' },
      egaMachine: { x: 4, y: 1, label: 'Analizzatore TDM / EGA' },
      labStation: { x: 12, y: 1, type: 'dol_lab', icon: '👁️', color: '#db2777', shortLabel: 'ANTIDOTI', label: 'Console Antidoti · Naloxone & NAC' },
      coffee: null
    },
    fa_cv: {
      name: 'REPARTO CARDIO-VASCOLARE & COAGULAZIONE',
      floor: '#fef2f2', floorAlt: '#fee2e2', wall: '#7f1d1d', wallTop: '#dc2626',
      medal: 'fa_m5', medalName: 'Medaglia Cardio & INR',
      zoneSign: { wallTitle: '🏥 ALA CLINICA · CARDIO-VASCOLARE & COAGULAZIONE', accent: '#f87171', textCol: '#fef2f2', floorTitle: 'REPARTO CARDIO & INR', floorSub: 'SRAA · DIURETICI · WARFARIN · DOAC · STATINE', floorBg: 'rgba(220, 38, 38, 0.08)', floorBorder: 'rgba(220, 38, 38, 0.28)', floorTextCol: '#b91c1c', floorY: 7.5 },
      doors: [{ x: 1, y: 7, to: 'fa_hall', tx: 17, ty: 7, label: 'HALL', color: '#64748b' }],
      props: [
        { kind: 'bed', x: 5, y: 3 }, { kind: 'ecg', x: 6, y: 3 }, { kind: 'bed', x: 5, y: 10 }, { kind: 'ecg', x: 6, y: 10 },
        { kind: 'bed', x: 15, y: 3 }, { kind: 'ecg', x: 16, y: 3 }, { kind: 'bed', x: 15, y: 10 }, { kind: 'ecg', x: 16, y: 10 },
        { kind: 'trolley', x: 11, y: 3 }, { kind: 'cabinet', x: 18, y: 2 }, { kind: 'crash', x: 18, y: 5 },
        { kind: 'gel', x: 2, y: 5 }, { kind: 'bin', x: 2, y: 9 }
      ],
      npcs: [
        { id: 'fa_cv_med', name: 'Dr.ssa Nicole Fontana', role: 'Cardiologa · Medaglia Cardio/INR', x: 11, y: 5, style: 'surgeon', qs: WARD_QUESTIONS.fa_cv }
      ],
      pc: { x: 8, y: 1, label: 'PC Cartelle Cliniche', sheetId: 'fa_5' },
      egaMachine: { x: 4, y: 1, label: 'Analizzatore INR / EGA' },
      labStation: { x: 12, y: 1, type: 'cv_lab', icon: '🫀', color: '#dc2626', shortLabel: 'CARDIO LAB', label: 'Monitor Nefrone, SRAA & INR/DOAC' },
      coffee: null
    },
    fa_chem: {
      name: 'REPARTO ANTIBIOTICI, ONCO & DIABETE',
      floor: '#ecfdf5', floorAlt: '#d1fae5', wall: '#064e3b', wallTop: '#059669',
      medal: 'fa_m6', medalName: 'Medaglia Chemio & Diabete',
      zoneSign: { wallTitle: '🏥 ALA CLINICA · ANTIBIOTICI, ONCO & DIABETE', accent: '#34d399', textCol: '#ecfdf5', floorTitle: 'ATB · ONCO · DIABETE', floorSub: 'BETA-LATTAMINE · mAb · INSULINE · METFORMINA', floorBg: 'rgba(5, 150, 105, 0.08)', floorBorder: 'rgba(5, 150, 105, 0.28)', floorTextCol: '#047857', floorY: 7.5 },
      doors: [{ x: 1, y: 7, to: 'fa_hall', tx: 17, ty: 10, label: 'HALL', color: '#64748b' }],
      props: [
        { kind: 'bed', x: 5, y: 3 }, { kind: 'ecg', x: 6, y: 3 }, { kind: 'bed', x: 5, y: 10 }, { kind: 'ecg', x: 6, y: 10 },
        { kind: 'bed', x: 15, y: 3 }, { kind: 'ecg', x: 16, y: 3 }, { kind: 'bed', x: 15, y: 10 }, { kind: 'ecg', x: 16, y: 10 },
        { kind: 'trolley', x: 11, y: 3 }, { kind: 'cabinet', x: 18, y: 2 }, { kind: 'crash', x: 18, y: 5 },
        { kind: 'gel', x: 2, y: 5 }, { kind: 'bin', x: 2, y: 9 }
      ],
      npcs: [
        { id: 'fa_ch_med', name: 'Dr.ssa Nicole Gallo', role: 'Specialista · Medaglia Chemio/Diab.', x: 11, y: 5, style: 'stoma', qs: WARD_QUESTIONS.fa_chem }
      ],
      pc: { x: 8, y: 1, label: 'PC Cartelle Cliniche', sheetId: 'fa_6' },
      egaMachine: { x: 4, y: 1, label: 'Analizzatore TDM / EGA' },
      labStation: { x: 12, y: 1, type: 'chem_lab', icon: '🧬', color: '#059669', shortLabel: 'CHEMIO LAB', label: 'Monitor ATB, Target Onco & Insuline' },
      coffee: null
    },
    fa_boss: {
      name: 'STUDIO DEL BOSS CLINICO — FARMACOLOGIA',
      floor: '#fef3c7', floorAlt: '#fde68a', wall: '#78350f', wallTop: '#d97706',
      doors: [{ x: 10, y: 12, to: 'fa_hall', tx: 10, ty: 2, label: 'HALL', color: '#64748b' }],
      props: [
        { kind: 'reception', x: 8, y: 3, w: 4, label: 'COMMISSIONE' },
        { kind: 'microscope', x: 5, y: 3 }, { kind: 'beakers', x: 14, y: 3 },
        { kind: 'plant', x: 2, y: 2 }, { kind: 'plant', x: 17, y: 2 }, { kind: 'plant', x: 2, y: 10 }, { kind: 'plant', x: 17, y: 10 }
      ],
      npcs: [{
        id: 'fa_boss_npc', name: 'Prof.ssa Nicole Rinaldi', role: 'Boss Clinico (8 Round)', x: 10, y: 5,
        style: 'boss', isBoss: true,
        qs: ['fa_b1', 'fa_b2', 'fa_b3', 'fa_b4', 'fa_b5', 'fa_b6', 'fa_b7', 'fa_b8']
      }],
      pc: null, coffee: null
    }
  };

  var BED_PATIENTS = {
    fa_pk: [
      { x: 3, y: 3, name: 'Volontario Lorenzo B.', role: 'Postazione 1 · Studio pKa', hair: '#1e293b', bedStyle: 'default', qId: 'fa_pk4', note: 'Monitoraggio escrezione urinaria acidi deboli (intrappolamento ionico).' },
      { x: 3, y: 10, name: 'Paziente Marta V.', role: 'Postazione 2 · CYP2D6', hair: '#92400e', bedStyle: 'default', qId: 'fa_pk8', note: 'Profilo farmacogenetico: metabolizzatore lento CYP2D6 in monitoraggio TDM.' },
      { x: 12, y: 3, name: 'Paziente Paolo S.', role: 'Postazione 3 · Induzione CYP', hair: '#475569', bedStyle: 'default', qId: 'fa_pk7', note: 'Co-somministrazione di induttore enzimatico epatico con calo livelli plasmatici.' },
      { x: 12, y: 10, name: 'Paziente Elena G.', role: 'Postazione 4 · Albumina ↓', hair: '#b45309', bedStyle: 'default', qId: 'fa_pk9', note: 'Ipoalbuminemia severa: sorveglianza quota libera di farmaci legati alle proteine.' }
    ],
    fa_pd: [
      { x: 3, y: 3, name: 'Paziente Chiara F.', role: 'Postazione 1 · Anafilassi', hair: '#7c2d12', bedStyle: 'oxygen', qId: 'fa_pd7', note: 'Osservazione post-reazione allergica acuta; protocollo adrenalina pronto.' },
      { x: 3, y: 10, name: 'Paziente Matteo L.', role: 'Postazione 2 · Asma & β₂', hair: '#1e293b', bedStyle: 'oxygen', qId: 'fa_pd4', note: 'Asmatico in terapia con salbutamolo: verifica interazioni con β-bloccanti.' },
      { x: 12, y: 3, name: 'Paziente Davide P.', role: 'Postazione 3 · Placca Motrice', hair: '#334155', bedStyle: 'default', qId: 'fa_pd9', note: 'Monitoraggio post-bloccante neuromuscolare e sorveglianza respiratoria.' },
      { x: 12, y: 10, name: 'Paziente Giulia R.', role: 'Postazione 4 · ADR Tipo B', hair: '#92400e', bedStyle: 'default', qId: 'fa_pd6', note: 'Valutazione reazione avversa di tipo B e interazioni farmacodinamiche.' }
    ],
    fa_gal: [
      { x: 3, y: 3, name: 'Paziente Luca M.', role: 'Postazione 1 · Insulina UI', hair: '#1e293b', bedStyle: 'default', qId: 'fa_gal2', note: 'Controllo calibrazione siringhe 50 UI vs 100 UI prima della somministrazione.' },
      { x: 3, y: 10, name: 'Paziente Sara D.', role: 'Postazione 2 · Ricostituzione', hair: '#7c2d12', bedStyle: 'default', qId: 'fa_gal5', note: 'Infusione antibiotica da polvere liofilizzata: verifica compatibilità diluente.' },
      { x: 12, y: 3, name: 'Paziente Marco T.', role: 'Postazione 3 · Cappa Verticale', hair: '#475569', bedStyle: 'default', qId: 'fa_gal6', note: 'Attesa infusione antiblastica preparata sotto cappa a flusso laminare verticale.' },
      { x: 12, y: 10, name: 'Paziente Anna C.', role: 'Postazione 4 · Off-Label', hair: '#b45309', bedStyle: 'default', qId: 'fa_gal7', note: 'Protocollo terapeutico off-label: verifica documentazione scientifica e consenso.' }
    ],
    fa_dol: [
      { x: 5, y: 3, name: 'Sig. Roberto N.', role: 'Letto 1 · PCA Morfina', hair: '#475569', bedStyle: 'oxygen', qId: 'fa_dol7', note: 'Terapia oppioide per dolore severo: sorveglianza FR, miosi e sedazione.' },
      { x: 5, y: 10, name: 'Sig.ra Elisa B.', role: 'Letto 2 · Paracetamolo', hair: '#7c2d12', bedStyle: 'default', qId: 'fa_dol3', note: 'Osservazione tossicologica da sovradosaggio di paracetamolo (protocollo NAC).' },
      { x: 15, y: 3, name: 'Sig. Giorgio M.', role: 'Letto 3 · FANS / Ketorolac', hair: '#334155', bedStyle: 'default', qId: 'fa_dol2', note: 'Terapia antalgica post-operatoria: verifica durata max 5 gg e gastroprotezione.' },
      { x: 15, y: 10, name: 'Sig.ra Silvia P.', role: 'Letto 4 · BDZ & Ansia', hair: '#92400e', bedStyle: 'default', qId: 'fa_dol9', note: 'Piano di scalaggio graduale da benzodiazepina a breve emivita.' }
    ],
    fa_cv: [
      { x: 5, y: 3, name: 'Sig. Franco R.', role: 'Letto 1 · ACE-i / SRAA', hair: '#475569', bedStyle: 'default', qId: 'fa_cv1', note: 'Inizio terapia con ACE-inibitore: monitoraggio PA 1ª dose, tosse e K⁺.' },
      { x: 5, y: 10, name: 'Sig.ra Carla L.', role: 'Letto 2 · Diuretici & K⁺', hair: '#7c2d12', bedStyle: 'default', qId: 'fa_cv3', note: 'Scompenso cardiaco in terapia con furosemide e spironolattone.' },
      { x: 15, y: 3, name: 'Sig. Piero G.', role: 'Letto 3 · Warfarin / INR', hair: '#1e293b', bedStyle: 'default', qId: 'fa_cv6', note: 'Fibrillazione atriale in TAO con Warfarin: controllo INR e interazioni.' },
      { x: 15, y: 10, name: 'Sig.ra Nadia T.', role: 'Letto 4 · Statine & CPK', hair: '#92400e', bedStyle: 'default', qId: 'fa_cv9', note: 'Terapia ipolipemizzante serale con statina: controllo mialgie e CPK.' }
    ],
    fa_chem: [
      { x: 5, y: 3, name: 'Sig. Gianni C.', role: 'Letto 1 · Metformina & EGA', hair: '#475569', bedStyle: 'oxygen', qId: 'fa_ch7', note: 'DM2 ricoverato con IRA: controllo lattati ed eventuale passaggio a insulina.' },
      { x: 5, y: 10, name: 'Sig.ra Rosa V.', role: 'Letto 2 · Chemio R-CHOP', hair: '#7c2d12', bedStyle: 'default', qId: 'fa_ch4', note: 'Ciclo chemioterapico con ciclofosfamide e doxorubicina: vigilanza cistite/cuore.' },
      { x: 15, y: 3, name: 'Sig. Alberto S.', role: 'Letto 3 · Rituximab EV', hair: '#334155', bedStyle: 'default', qId: 'fa_ch5', note: 'Infusione di anticorpo monoclonale anti-CD20 previa premedicazione.' },
      { x: 15, y: 10, name: 'Sig.ra Teresa F.', role: 'Letto 4 · Insulina & MRSA', hair: '#92400e', bedStyle: 'default', qId: 'fa_ch6', note: 'Gestione schema basal-bolus (Lispro + Glargine) e profilassi infezioni.' }
    ]
  };

  var CCE_DATA = {
    fa_pk: [
      { bed: 'Letto 1', patient: 'Volontario Lorenzo B., 34 aa', dx: 'Intossicazione acido debole (pKa)', op: 'Protocollo alcalinizzazione urine', day: 'Ora 1', vitals: [{ l: 'PA', v: '116/74' }, { l: 'FC', v: '88 bpm' }, { l: 'pH Urine', v: '5,2 (Acido)', a: true }, { l: 'SpO₂', v: '98%' }], labs: 'Salicilemia in monitoraggio · pH urinario acido.', devices: 'CVP 18G · Catetere urinario per pH orario.', handover: 'Intrappolamento ionico: urine basiche eliminano gli acidi deboli (A⁻)!' },
      { bed: 'Letto 2', patient: 'Paziente Marta V., 51 aa', dx: 'Metabolizzatore lento CYP2D6', op: 'Riduzione dosaggio & TDM', day: 'Giorno 1', vitals: [{ l: 'PA', v: '108/68' }, { l: 'FC', v: '56 bpm', a: true }, { l: 'SpO₂', v: '97%' }, { l: 'TC', v: '36,5°C' }], labs: 'Fenotipo genetico: metabolizzatore lento CYP2D6.', devices: 'CVP 20G · Monitor FC/PA.', handover: 'Rischio concentrazioni 2–5× superiori alla soglia tossica (MTC)!' },
      { bed: 'Letto 3', patient: 'Paziente Paolo S., 62 aa', dx: 'Induzione CYP450 da Fenobarbital', op: 'Riconciliazione farmacologica', day: 'Giorno 2', vitals: [{ l: 'PA', v: '134/82' }, { l: 'FC', v: '78 bpm' }, { l: 'INR', v: '1,3 (Basso)', a: true }, { l: 'SpO₂', v: '98%' }], labs: 'Livelli plasmatici sotto MEC dopo avvio fenobarbital.', devices: 'CVP 20G.', handover: 'Induzione enzimatica epatica accelera eliminazione riducendo efficacia!' },
      { bed: 'Letto 4', patient: 'Paziente Elena G., 74 aa', dx: 'Ipoalbuminemia & Legame Proteico', op: 'Monitoraggio quota libera', day: 'Giorno 2', vitals: [{ l: 'PA', v: '106/64' }, { l: 'FC', v: '82 bpm' }, { l: 'Albumina', v: '2,4 g/dL', a: true }, { l: 'SpO₂', v: '97%' }], labs: 'Albumina 2,4 g/dL · Evitare spiazzamento con salicilati.', devices: 'CVP 20G.', handover: 'Solo la quota LIBERA del farmaco è attiva e filtrabile!' }
    ],
    fa_pd: [
      { bed: 'Letto 1', patient: 'Paziente Chiara F., 29 aa', dx: 'Osservazione Post-Anafilassi', op: 'Protocollo emergenza adrenergica', day: 'Ora 2', vitals: [{ l: 'PA', v: '112/70' }, { l: 'FC', v: '92 bpm' }, { l: 'SpO₂', v: '97%' }, { l: 'FR', v: '18/m' }], labs: 'Triptasi inviata · Kit Adrenalina pronto al letto.', devices: 'CVP 18G · O₂ · Monitor continuo.', handover: 'Adrenalina (agonista α/β) è il farmaco salvavita in shock anafilattico!' },
      { bed: 'Letto 2', patient: 'Paziente Matteo L., 45 aa', dx: 'Asma in Terapia β₂-Agonista', op: 'Controllo interazioni SNA', day: 'Giorno 1', vitals: [{ l: 'PA', v: '124/76' }, { l: 'FC', v: '84 bpm' }, { l: 'SpO₂', v: '95%' }, { l: 'FR', v: '18/m' }], labs: 'In terapia con Salbutamolo inalatorio.', devices: 'Distanziatore · Saturimetro.', handover: 'VIETATI β-bloccanti non selettivi (Propranololo = antagonismo fisiologico)!' },
      { bed: 'Letto 3', patient: 'Paziente Davide P., 56 aa', dx: 'Sorveglianza Post-Curarizzazione', op: 'Monitoraggio placca motrice', day: 'Ora 1', vitals: [{ l: 'PA', v: '122/74' }, { l: 'FC', v: '76 bpm' }, { l: 'SpO₂', v: '98%' }, { l: 'FR', v: '15/m' }], labs: 'Elettroliti in controllo · Monitor TOF attivo.', devices: 'CVP · Monitor ECG/SpO₂.', handover: 'I curari NON attraversano la BEE: mai senza anestesia e ventilazione!' },
      { bed: 'Letto 4', patient: 'Paziente Giulia R., 38 aa', dx: 'Reazione Avversa Tipo B', op: 'Segnalazione Farmacovigilanza', day: 'Giorno 1', vitals: [{ l: 'PA', v: '114/72' }, { l: 'FC', v: '80 bpm' }, { l: 'TC', v: '37,4°C' }, { l: 'SpO₂', v: '98%' }], labs: 'Rash cutaneo da ipersensibilità individuale.', devices: 'CVP 20G.', handover: 'ADR Tipo B = allergiche o farmacogenetiche (Aronson & Edwards).' }
    ],
    fa_gal: [
      { bed: 'Letto 1', patient: 'Paziente Luca M., 58 aa', dx: 'Terapia Insulinica SC (UI)', op: 'Controllo siringhe 50/100 UI', day: 'Giorno 1', vitals: [{ l: 'HGT', v: '188 mg/dL', a: true }, { l: 'PA', v: '128/78' }, { l: 'FC', v: '74 bpm' }, { l: 'SpO₂', v: '98%' }], labs: 'Prescrizione: 10 UI insulina rapida SC.', devices: 'Siringa 50 UI (1 tacca = 1 UI).', handover: 'Attenzione: nella siringa 100 UI ogni tacca vale 2 UI! 1 UI ins ≠ 1 UI epar.' },
      { bed: 'Letto 2', patient: 'Paziente Sara D., 49 aa', dx: 'Antibiotico EV da Ricostituire', op: 'Ricostituzione polvere sterile', day: 'Giorno 1', vitals: [{ l: 'TC', v: '38,1°C', a: true }, { l: 'PA', v: '118/72' }, { l: 'FC', v: '88 bpm' }, { l: 'SpO₂', v: '97%' }], labs: 'Ceftriaxone 2 g EV in polvere liofilizzata.', devices: 'CVP 20G · Solvente senza calcio.', handover: 'NO diluenti contenenti calcio con Ceftriaxone! Stabilità max 6 ore.' },
      { bed: 'Letto 3', patient: 'Paziente Marco T., 64 aa', dx: 'Allestimento Chemioterapico', op: 'Preparazione cappa verticale', day: 'Giorno 1', vitals: [{ l: 'PA', v: '124/76' }, { l: 'FC', v: '76 bpm' }, { l: 'SpO₂', v: '98%' }, { l: 'TC', v: '36,5°C' }], labs: 'Emocromo pre-ciclo in verifica.', devices: 'PICC · DPI chemioterapia.', handover: 'Preparare sempre sotto cappa a flusso laminare VERTICALE!' },
      { bed: 'Letto 4', patient: 'Paziente Anna C., 67 aa', dx: 'Terapia Off-Label (Parkinson)', op: 'Amantadina off-label', day: 'Giorno 2', vitals: [{ l: 'PA', v: '126/74' }, { l: 'FC', v: '72 bpm' }, { l: 'SpO₂', v: '98%' }, { l: 'TC', v: '36,4°C' }], labs: 'Documentazione scientifica CTS/AIFA + consenso informato.', devices: 'Terapia orale.', handover: 'Off-Label: responsabilità medica, evidenze, no alternative, consenso firmato!' }
    ],
    fa_dol: [
      { bed: 'Letto 1', patient: 'Sig. Roberto N., 66 aa', dx: 'Dolore Oncologico (Morfina)', op: 'Titolazione Morfina EV', day: 'Giorno 2', vitals: [{ l: 'NRS', v: '3/10' }, { l: 'FR', v: '13/m' }, { l: 'SpO₂', v: '96%' }, { l: 'PA', v: '120/74' }], labs: 'Equipotenza OS:EV = 1:3 · Naloxone pronto in reparto.', devices: 'Pompa PCA EV · Monitor FR/SpO₂.', handover: 'Sorvegliare FR, miosi e sedazione; controindicata in trauma cranico!' },
      { bed: 'Letto 2', patient: 'Sig.ra Elisa B., 31 aa', dx: 'Sovradosaggio Paracetamolo', op: 'Protocollo N-Acetilcisteina EV', day: 'Ora 6', vitals: [{ l: 'PA', v: '118/74' }, { l: 'FC', v: '84 bpm' }, { l: 'SpO₂', v: '99%' }, { l: 'TC', v: '36,6°C' }], labs: 'AST/ALT e INR seriati ogni 6 ore.', devices: 'CVP 18G · Infusione NAC.', handover: 'N-Acetilcisteina entro 10 ore rigenera glutatione neutralizzando NAPQI!' },
      { bed: 'Letto 3', patient: 'Sig. Giorgio M., 59 aa', dx: 'Dolore Post-Op (FANS)', op: 'Analgesia con Ketorolac + IPP', day: 'Giorno 3', vitals: [{ l: 'PA', v: '126/78' }, { l: 'NRS', v: '4/10' }, { l: 'Hb', v: '12,1 g/dL' }, { l: 'FC', v: '76 bpm' }], labs: 'Hb e creatinina stabili · Gastroprotezione attiva.', devices: 'CVP 20G.', handover: 'Ketorolac è il FANS più gastrolesivo: MAX 5 giorni, NO antipiretico!' },
      { bed: 'Letto 4', patient: 'Sig.ra Silvia P., 72 aa', dx: 'Scalaggio BDZ Breve Emivita', op: 'Riduzione graduale Triazolam', day: 'Giorno 2', vitals: [{ l: 'PA', v: '132/80' }, { l: 'FC', v: '78 bpm' }, { l: 'RASS', v: '0' }, { l: 'SpO₂', v: '97%' }], labs: 'Valutazione switch a Buspirone per ansia generalizzata.', devices: 'Monitoraggio sonno/ansia.', handover: 'Mai sospendere bruscamente BDZ (astinenza/convulsioni); NO alcol!' }
    ],
    fa_cv: [
      { bed: 'Letto 1', patient: 'Sig. Franco R., 63 aa', dx: 'Ipertensione in ACE-Inibitore', op: 'Avvio Enalapril · Check SRAA', day: 'Giorno 2', vitals: [{ l: 'PA', v: '136/82' }, { l: 'FC', v: '74 bpm' }, { l: 'K⁺', v: '4,6 mEq/L' }, { l: 'SpO₂', v: '98%' }], labs: 'Creatinina e K⁺ in monitoraggio.', devices: 'Bracciale PA.', handover: 'Se tosse secca da bradichinina → valutare Sartano (MAI ACE-i + Sartano!).' },
      { bed: 'Letto 2', patient: 'Sig.ra Carla L., 75 aa', dx: 'Scompenso (Furosemide + Spironol.)', op: 'Bilancio idroelettrolitico', day: 'Giorno 3', vitals: [{ l: 'PA', v: '112/68' }, { l: 'K⁺', v: '4,9 mEq/L' }, { l: 'Diuresi', v: '1400 mL' }, { l: 'FC', v: '78 bpm' }], labs: 'K⁺, Ca²⁺, Mg²⁺ e peso quotidiano.', devices: 'CVP 20G · Bilancia.', handover: 'Furosemide perde K⁺/Ca²⁺ (ridotta da FANS); Spironolattone trattiene K⁺!' },
      { bed: 'Letto 3', patient: 'Sig. Piero G., 71 aa', dx: 'FA in Warfarin (TAO)', op: 'Monitoraggio INR & Anticoag.', day: 'Giorno 2', vitals: [{ l: 'PA', v: '128/76' }, { l: 'FC', v: '72 bpm' }, { l: 'INR', v: '2,5 (OK)' }, { l: 'Hb', v: '13,2 g/dL' }], labs: 'INR in target 2,0–3,0 · No FANS/ASA.', devices: 'Terapia orale serale.', handover: 'Warfarin: latenza 3–4 gg, MAI gravidanza · Rivaroxaban a stomaco pieno!' },
      { bed: 'Letto 4', patient: 'Sig.ra Nadia T., 61 aa', dx: 'Dislipidemia in Statina Serale', op: 'Controllo CPK & Educazione', day: 'Giorno 1', vitals: [{ l: 'PA', v: '124/74' }, { l: 'FC', v: '70 bpm' }, { l: 'CPK', v: '110 U/L' }, { l: 'ALT', v: '24 U/L' }], labs: 'Profilo lipidico e CPK nella norma.', devices: 'Terapia serale.', handover: 'Statina alla sera; VIETATO riso rosso fermentato (Monacolina K)!' }
    ],
    fa_chem: [
      { bed: 'Letto 1', patient: 'Sig. Gianni C., 68 aa', dx: 'DM2 & Monitoraggio Metformina', op: 'Controllo renale e lattati', day: 'Giorno 1', vitals: [{ l: 'HGT', v: '158 mg/dL' }, { l: 'Lattati', v: '1,4 mmol/L' }, { l: 'Creat.', v: '1,2 mg/dL' }, { l: 'PA', v: '130/78' }], labs: 'EGA venoso e funzione renale monitorati.', devices: 'CVP 20G · Glucometro.', handover: 'Sospendere subito Metformina in IRA/ipossia/shock (acidosi lattica!)!' },
      { bed: 'Letto 2', patient: 'Sig.ra Rosa V., 57 aa', dx: 'Chemioterapia R-CHOP', op: 'Ciclofosfamide + Doxorubicina', day: 'Giorno 1', vitals: [{ l: 'PA', v: '118/72' }, { l: 'FC', v: '80 bpm' }, { l: 'SpO₂', v: '98%' }, { l: 'TC', v: '36,6°C' }], labs: 'Emocromo e funzione cardiaca (FEVS) basali.', devices: 'PICC · Idratazione EV.', handover: 'Ciclofosfamide → cistite emorragica · Doxorubicina → cardiotossicità!' },
      { bed: 'Letto 3', patient: 'Sig. Alberto S., 62 aa', dx: 'Infusione Rituximab (Anti-CD20)', op: 'Premedicazione & Infusione lenta', day: 'Giorno 1', vitals: [{ l: 'PA', v: '122/76' }, { l: 'TC', v: '36,6°C' }, { l: 'SpO₂', v: '98%' }, { l: 'FC', v: '76 bpm' }], labs: 'Antistaminico + antipiretico somministrati pre-infusione.', devices: 'Pompa infusionale · Monitor PV.', handover: 'Vigilare reazioni infusionali (IRR), brividi e sindrome da lisi tumorale!' },
      { bed: 'Letto 4', patient: 'Sig.ra Teresa F., 54 aa', dx: 'Schema Basal-Bolus & Infezione', op: 'Lispro + Glargine · Sorv. MRSA', day: 'Giorno 2', vitals: [{ l: 'HGT', v: '134 mg/dL' }, { l: 'PA', v: '120/74' }, { l: 'TC', v: '36,8°C' }, { l: 'SpO₂', v: '98%' }], labs: 'Tampone colturale in corso · Sedi SC ruotate.', devices: 'Penna Lispro (-15m) + Glargine sera.', handover: 'MAI Glargine EV! Ruotare sedi SC contro lipoipertrofia; Vancomicina se MRSA!' }
    ]
  };

  var AMBIENT_STAFF = {
    fa_esterno: [
      { id: 'amb_fa_ext', name: 'Inf. Nicole Valenti', role: 'Infermiera di Ricerca · Accoglienza', style: 'nurse', speed: 0.34, x: 9 * TILE, y: 8 * TILE, wps: [[8, 8], [11, 8]], wpIdx: 0, dir: 'down', msg: 'Benvenuto al Centro di Farmacologia & Clinica! Entra nella porta davanti a te: a sinistra trovi i 3 Laboratori (ADME, Recettori, Galenica) e a destra i 3 Reparti Clinici (Dolore, Cardio, ATB/Onco/Diabete)!' }
    ],
    fa_hall: [
      { id: 'amb_fa_doc', name: 'Dr. Andrea Valeri', role: 'Farmacologo Clinico · Hall', style: 'resident', speed: 0.38, x: 13 * TILE, y: 4 * TILE, wps: [[12, 4], [14, 4], [14, 6], [12, 6]], wpIdx: 0, dir: 'down', msg: 'Sono il Dr. Andrea Valeri: esplora l’Ala Laboratorio a sinistra e l’Ala Clinica a destra! Se un paziente riceve una risposta sbagliata verrà da me per chiarirla insieme.' },
      { id: 'amb_fa_oss1', name: 'OSS Stefano', role: 'Trasporto Campioni Lab', style: 'oss', speed: 0.38, x: 6 * TILE, y: 7 * TILE, wps: [[6, 7], [6, 10], [8, 10], [8, 7]], wpIdx: 0, dir: 'down', msg: 'Porto i campioni dal Laboratorio di Farmacocinetica all’Ala Clinica!' },
      { id: 'amb_fa_oss2', name: 'OSS Nicole', role: 'Logistica Farmacia', style: 'oss', speed: 0.38, x: 13 * TILE, y: 7 * TILE, wps: [[13, 7], [13, 10], [11, 10], [11, 7]], wpIdx: 0, dir: 'down', msg: 'Consegno i carrelli terapia e i kit antidoto nei 3 reparti clinici!' }
    ],
    fa_pk: [{ id: 'amb_fa_pk', name: 'Inf. Stefano Conti', role: 'Infermiere di Ricerca · ADME', style: 'nurse', speed: 0.36, x: 8 * TILE, y: 9 * TILE, wps: [[8, 9], [11, 9], [11, 6], [8, 6]], wpIdx: 0, dir: 'right', msg: 'Ricorda: i campioni TDM vanno sempre etichettati con l’orario esatto dell’ultima dose! Prova anche il Monitor PK Lab!' }],
    fa_pd: [{ id: 'amb_fa_pd', name: 'Inf. Andrea Moretti', role: 'Infermiere Lab Recettori', style: 'nurse', speed: 0.36, x: 8 * TILE, y: 9 * TILE, wps: [[8, 9], [11, 9], [11, 6], [8, 6]], wpIdx: 0, dir: 'right', msg: 'Carrello emergenze con Adrenalina controllato e sigillato! Prova il simulatore di curva dose-risposta.' }],
    fa_gal: [{ id: 'amb_fa_gal', name: 'Inf. Nicole Serra', role: 'Infermiera Allestimento Sterile', style: 'nurse', speed: 0.36, x: 8 * TILE, y: 9 * TILE, wps: [[8, 9], [11, 9], [11, 6], [8, 6]], wpIdx: 0, dir: 'right', msg: 'Cappa a flusso laminare verticale verificata! Attenzione alla differenza tra siringhe 50 UI e 100 UI!' }],
    fa_dol: [{ id: 'amb_fa_dol', name: 'Inf. Nicole De Luca', role: 'Infermiera Terapia Dolore', style: 'nurse', speed: 0.36, x: 10 * TILE, y: 9 * TILE, wps: [[10, 9], [13, 9], [13, 6], [10, 6]], wpIdx: 0, dir: 'left', msg: 'Fiale di Naloxone e N-acetilcisteina (<10h) sempre pronte nel carrello urgenze!' }],
    fa_cv: [{ id: 'amb_fa_cv', name: 'Inf. Andrea Bellini', role: 'Infermiere Cardio & INR', style: 'nurse', speed: 0.36, x: 10 * TILE, y: 9 * TILE, wps: [[10, 9], [13, 9], [13, 6], [10, 6]], wpIdx: 0, dir: 'left', msg: 'Warfarin MAI in gravidanza, Rivaroxaban a stomaco pieno e mai sommare riso rosso fermentato alle statine!' }],
    fa_chem: [{ id: 'amb_fa_chem', name: 'Inf. Stefano Lombardi', role: 'Infermiere Chemio & Diabete', style: 'nurse', speed: 0.36, x: 10 * TILE, y: 9 * TILE, wps: [[10, 9], [13, 9], [13, 6], [10, 6]], wpIdx: 0, dir: 'left', msg: 'Metformina STOP in IRA/ipossia (acidosi lattica!), Vancomicina per MRSA/C. difficile e mai Glargine EV!' }]
  };

  var ROAMING_PATIENTS = {
    fa_hall: [
      { id: 'rp_fa_1', name: 'Sig. Andrea B.', role: 'Paziente Ambulatoriale', style: 'patient', speed: 0.34, runSpeed: 1.8, x: 5 * TILE, y: 11 * TILE, wps: [[5, 11], [8, 11], [8, 8], [5, 8]], wpIdx: 0, dir: 'right', state: 'roam', doctorTarget: { x: 13 * TILE, y: 4 * TILE }, qId: 'fa_dol1', altQIds: ['fa_pk4', 'fa_gal2', 'fa_ch1'], asked: false, bubble: '', intro: 'Buongiorno infermiere! Posso farle una domanda veloce sull’Aspirina e sui bambini con febbre?' },
      { id: 'rp_fa_2', name: 'Sig.ra Nicole C.', role: 'Familiare in Attesa', style: 'visitor', speed: 0.34, runSpeed: 1.8, x: 14 * TILE, y: 11 * TILE, wps: [[14, 11], [11, 11], [11, 8], [14, 8]], wpIdx: 0, dir: 'left', state: 'roam', doctorTarget: { x: 13 * TILE, y: 4 * TILE }, qId: 'fa_cv10', altQIds: ['fa_cv7', 'fa_pd5', 'fa_dol10'], asked: false, bubble: '', intro: 'Scusi, mio padre prende la statina alla sera e vuole aggiungere il riso rosso fermentato: è sicuro?' }
    ],
    fa_dol: [
      { id: 'rp_fa_3', name: 'Sig. Stefano D.', role: 'Familiare in Reparto', style: 'visitor', speed: 0.34, runSpeed: 1.75, x: 8 * TILE, y: 11 * TILE, wps: [[8, 11], [12, 11], [12, 8], [8, 8]], wpIdx: 0, dir: 'right', state: 'roam', doctorTarget: { x: 11 * TILE, y: 5 * TILE }, qId: 'fa_dol10', altQIds: ['fa_dol5', 'fa_dol8'], asked: false, bubble: '', intro: 'Mi spiega per favore la differenza tra Buspirone e Benzodiazepine per l’ansia?' }
    ],
    fa_cv: [
      { id: 'rp_fa_4', name: 'Sig.ra Nicole M.', role: 'Paziente in Dimissione', style: 'patient2', speed: 0.34, runSpeed: 1.75, x: 8 * TILE, y: 11 * TILE, wps: [[8, 11], [12, 11], [12, 8], [8, 8]], wpIdx: 0, dir: 'right', state: 'roam', doctorTarget: { x: 11 * TILE, y: 5 * TILE }, qId: 'fa_cv7', altQIds: ['fa_cv5', 'fa_cv8'], asked: false, bubble: '', intro: 'Mi ricorda come va assunto a casa il Rivaroxaban rispetto al Warfarin?' }
    ],
    fa_chem: [
      { id: 'rp_fa_5', name: 'Sig. Andrea P.', role: 'Paziente Diabetico', style: 'patient', speed: 0.34, runSpeed: 1.75, x: 8 * TILE, y: 11 * TILE, wps: [[8, 11], [12, 11], [12, 8], [8, 8]], wpIdx: 0, dir: 'right', state: 'roam', doctorTarget: { x: 11 * TILE, y: 5 * TILE }, qId: 'fa_ch10', altQIds: ['fa_ch8', 'fa_ch9'], asked: false, bubble: '', intro: 'Il medico mi ha prescritto una gliflozina (SGLT2): come funziona e a cosa devo stare attento?' }
    ]
  };

  function makeNewPat(shortName, role, hair, bedStyle, qId, note, dx, op) {
    return {
      bedData: { shortName: shortName, role: role, bedStyle: bedStyle || 'default', hair: hair || '#334155', qId: qId, note: note },
      cceData: {
        patient: shortName + ', 58 aa', dx: dx, op: op, day: 'Nuovo Ingresso',
        vitals: [{ l: 'PA', v: '122/76' }, { l: 'FC', v: '76 bpm' }, { l: 'SpO₂', v: '98%' }, { l: 'TC', v: '36,6°C' }],
        labs: 'Esami di ingresso e profilo TDM in corso.',
        devices: 'CVP 20G · Monitoraggio basale.',
        handover: note
      }
    };
  }

  var NEW_PATIENT_POOL = {
    fa_pk: [makeNewPat('Sig. Andrea L.', 'Monitoraggio ADME', '#1e293b', 'default', 'fa_pk6', 'Valutazione biotrasformazione epatica Fase I/II e CYP450.', 'Studio TDM CYP450', 'Riconciliazione ADME')],
    fa_pd: [makeNewPat('Sig.ra Nicole V.', 'Osservazione Recettori', '#7c2d12', 'oxygen', 'fa_pd8', 'Verifica selettività adrenergica α₂/β₂ e tollerabilità.', 'Valutazione SNA', 'Monitoraggio PV')],
    fa_gal: [makeNewPat('Sig. Stefano R.', 'Allestimento EV', '#475569', 'default', 'fa_gal4', 'Preparazione soluzione parenterale ricostituita e diluita.', 'Terapia Parenterale EV', 'Doppio controllo dose')],
    fa_dol: [makeNewPat('Sig.ra Nicole G.', 'Terapia Antalgica', '#b45309', 'default', 'fa_dol6', 'Titolazione analgesica e sorveglianza effetti collaterali oppioidi.', 'Dolore Cronico', 'Scala OMS & NRS')],
    fa_cv: [makeNewPat('Sig. Andrea M.', 'Terapia Antitrombotica', '#334155', 'default', 'fa_cv5', 'Profilassi con EBPM sottocutanea e controllo coagulazione.', 'Rischio Trombotico', 'EBPM SC 12–24h')],
    fa_chem: [makeNewPat('Sig. Stefano B.', 'Terapia Incretinica', '#1e293b', 'default', 'fa_ch9', 'Educazione su analoghi GLP-1, gliptine e monitoraggio glicemico.', 'Diabete Tipo 2', 'Schema incretinico')]
  };

  /* Esami Ematici / TDM / EGA mirati per ciascuno dei 6 ambienti di Farmacologia
     (Range normali & diagnosi svelati SOLO DOPO la risposta nella tabella di confronto!) */
  var WARD_EGA_CASES = {
    fa_pk: [
      {
        id: 'egafa_pk1', bedIdx: 0, reqType: 'arterioso', isDanger: true,
        focus: 'intossicazione acuta da salicilati (pH & salicilemia)',
        title: 'Farmacocinetica · Sovradosaggio Salicilati & Acidosi Metabolica',
        summary: 'Salicilemia 58 mg/dL · pH 7,26 · HCO₃⁻ 15 mEq/L · pH Urinario 5,1',
        params: [
          { name: 'Salicilemia (TDM)', measured: '58 mg/dL', range: '15 – 30 mg/dL (Toss. > 40)', status: 'crit' },
          { name: 'pH arterioso', measured: '7,26', range: '7,35 – 7,45', status: 'crit' },
          { name: 'HCO₃⁻', measured: '15 mEq/L', range: '22 – 26 mEq/L', status: 'low' },
          { name: 'pH urinario', measured: '5,1', range: 'Alcalinizzare > 7,5 in intoss.', status: 'low' }
        ],
        explanation: 'Grave intossicazione da acido debole (salicilato) con acidosi metabolica: urgenza di alcalinizzare le urine (intrappolamento ionico A⁻) per accelerarne l’escrezione renale!'
      },
      {
        id: 'egafa_pk2', bedIdx: 1, reqType: 'venoso', isDanger: true,
        focus: 'TDM in metabolizzatore lento CYP2D6 & albumina',
        title: 'Farmacocinetica · Accumulo Plasmatico Oltre Soglia Tossica (MTC)',
        summary: 'Livello Farmaco 4,4× MTC · Albumina 2,3 g/dL · eGFR 34 mL/min · AST 112 U/L',
        params: [
          { name: 'TDM Plasmatico', measured: '4,4× MTC', range: 'Entro Finestra Terapeutica', status: 'crit' },
          { name: 'Albumina sierica', measured: '2,3 g/dL', range: '3,5 – 5,0 g/dL', status: 'crit' },
          { name: 'eGFR (Renale)', measured: '34 mL/min', range: '> 90 mL/min', status: 'low' },
          { name: 'AST (Epatico)', measured: '112 U/L', range: '10 – 40 U/L', status: 'high' }
        ],
        explanation: 'Metabolizzatore lento CYP2D6 + ipoalbuminemia (aumento della frazione libera attiva!) e ridotta clearance renale: grave rischio di tossicità sistemica, serve sospensione/riduzione dose!'
      },
      {
        id: 'egafa_pk3', bedIdx: 2, reqType: 'venoso', isDanger: false,
        focus: 'controllo TDM di routine in finestra terapeutica',
        title: 'Farmacocinetica · TDM & Profilo Epato-Renale nella Norma',
        summary: 'TDM in Finestra · Albumina 4,2 g/dL · Creatinina 0,9 mg/dL · ALT 22 U/L',
        params: [
          { name: 'TDM Plasmatico', measured: 'In target', range: 'Entro Finestra Terapeutica', status: 'ok' },
          { name: 'Albumina sierica', measured: '4,2 g/dL', range: '3,5 – 5,0 g/dL', status: 'ok' },
          { name: 'Creatinina', measured: '0,9 mg/dL', range: '0,7 – 1,2 mg/dL', status: 'ok' },
          { name: 'ALT', measured: '22 U/L', range: '10 – 40 U/L', status: 'ok' }
        ],
        explanation: 'Concentrazione plasmatica stabile nella finestra terapeutica con albumina, rene e fegato normali.'
      }
    ],
    fa_pd: [
      {
        id: 'egafa_pd1', bedIdx: 0, reqType: 'arterioso', isDanger: true,
        focus: 'EGA & lattati durante shock anafilattico',
        title: 'Farmacodinamica · Ipossiemia & Acidosi Lattica da Shock Anafilattico',
        summary: 'PaO₂ 54 mmHg · Lattati 5,2 mmol/L · pH 7,28 · Triptasi ↑↑',
        params: [
          { name: 'PaO₂', measured: '54 mmHg', range: '80 – 100 mmHg', status: 'crit' },
          { name: 'Lattati', measured: '5,2 mmol/L', range: '0,5 – 2,0 mmol/L', status: 'crit' },
          { name: 'pH arterioso', measured: '7,28', range: '7,35 – 7,45', status: 'crit' },
          { name: 'Triptasi sierica', measured: '68 µg/L', range: '< 11,4 µg/L', status: 'crit' }
        ],
        explanation: 'Quadro di anafilassi severa con ipoperfusione e ipossiemia: priorità assoluta ad Adrenalina (agonista α/β), O₂ e riempimento volemico!'
      },
      {
        id: 'egafa_pd2', bedIdx: 2, reqType: 'arterioso', isDanger: true,
        focus: 'EGA & potassio post-bloccante neuromuscolare (succinilcolina)',
        title: 'SNA · Iperkaliemia & Ipercapnia da Curarizzazione/Succinilcolina',
        summary: 'pH 7,22 · PaCO₂ 66 mmHg · K⁺ 6,4 mEq/L · CPK 2.400 U/L',
        params: [
          { name: 'pH arterioso', measured: '7,22', range: '7,35 – 7,45', status: 'crit' },
          { name: 'PaCO₂', measured: '66 mmHg', range: '35 – 45 mmHg', status: 'crit' },
          { name: 'Potassio (K⁺)', measured: '6,4 mEq/L', range: '3,5 – 5,0 mEq/L', status: 'crit' },
          { name: 'CPK (Rabdomiolisi)', measured: '2.400 U/L', range: '30 – 200 U/L', status: 'crit' }
        ],
        explanation: 'Ipoventilazione acuta da paralisi muscolare respiratoria + rabdomiolisi e iperkaliemia da succinilcolina: emergenza ventilatoria e cardiologica immediata!'
      },
      {
        id: 'egafa_pd3', bedIdx: 3, reqType: 'venoso', isDanger: false,
        focus: 'controllo elettroliti e scambi post-stabilizzazione',
        title: 'Farmacodinamica · Parametri Ematici nella Norma',
        summary: 'pH 7,40 · PaCO₂ 40 mmHg · K⁺ 4,1 mEq/L · CPK 95 U/L',
        params: [
          { name: 'pH arterioso', measured: '7,40', range: '7,35 – 7,45', status: 'ok' },
          { name: 'PaCO₂', measured: '40 mmHg', range: '35 – 45 mmHg', status: 'ok' },
          { name: 'Potassio (K⁺)', measured: '4,1 mEq/L', range: '3,5 – 5,0 mEq/L', status: 'ok' },
          { name: 'CPK', measured: '95 U/L', range: '30 – 200 U/L', status: 'ok' }
        ],
        explanation: 'Scambi respiratori, potassio ed enzimi muscolari perfettamente nella norma.'
      }
    ],
    fa_gal: [
      {
        id: 'egafa_g1', bedIdx: 0, reqType: 'venoso', isDanger: true,
        focus: 'controllo glicemico & potassio dopo sospetto errore siringa UI',
        title: 'Galenica · Ipoglicemia Grave & Ipokaliemia da Errore Siringa 100 UI',
        summary: 'Glicemia 42 mg/dL · K⁺ 3,0 mEq/L · Na⁺ 139 mEq/L · Lattati 1,8 mmol/L',
        params: [
          { name: 'Glicemia plasmatica', measured: '42 mg/dL', range: '70 – 100 mg/dL (Crit. < 55)', status: 'crit' },
          { name: 'Potassio (K⁺)', measured: '3,0 mEq/L', range: '3,5 – 5,0 mEq/L', status: 'crit' },
          { name: 'Sodio (Na⁺)', measured: '139 mEq/L', range: '135 – 145 mEq/L', status: 'ok' },
          { name: 'Lattati', measured: '1,8 mmol/L', range: '0,5 – 2,0 mmol/L', status: 'ok' }
        ],
        explanation: 'Sovradosaggio accidentale di insulina da confusione tra siringa 50 UI (1 UI/tacca) e 100 UI (2 UI/tacca): ipoglicemia severa + shift intracellulare di K⁺!'
      },
      {
        id: 'egafa_g2', bedIdx: 2, reqType: 'venoso', isDanger: true,
        focus: 'emocromo pre-allestimento chemioterapico in cappa',
        title: 'Galenica · Mielosoppressione Critica Pre-Chemioterapia',
        summary: 'Neutrofili 380 /µL · Piastrine 44.000 /µL · Hb 8,6 g/dL · Creatinina 1,9 mg/dL',
        params: [
          { name: 'Neutrofili (ANC)', measured: '380 /µL', range: '1.800 – 7.500 /µL', status: 'crit' },
          { name: 'Piastrine (PLT)', measured: '44.000 /µL', range: '150.000 – 450.000 /µL', status: 'crit' },
          { name: 'Emoglobina (Hb)', measured: '8,6 g/dL', range: '12,0 – 16,0 g/dL', status: 'low' },
          { name: 'Creatinina', measured: '1,9 mg/dL', range: '0,7 – 1,2 mg/dL', status: 'high' }
        ],
        explanation: 'Neutropenia e piastrinopenia severe: NON procedere con la somministrazione chemioterapica senza immediata rivalutazione oncologica (rinvio ciclo/riduzione dose)!'
      },
      {
        id: 'egafa_g3', bedIdx: 3, reqType: 'venoso', isDanger: false,
        focus: 'verifica esami basali pre-infusione',
        title: 'Galenica · Esami Pre-Infusione nella Norma',
        summary: 'Glicemia 94 mg/dL · K⁺ 4,2 mEq/L · Neutrofili 3.600 /µL · Creatinina 0,8 mg/dL',
        params: [
          { name: 'Glicemia', measured: '94 mg/dL', range: '70 – 100 mg/dL', status: 'ok' },
          { name: 'Potassio (K⁺)', measured: '4,2 mEq/L', range: '3,5 – 5,0 mEq/L', status: 'ok' },
          { name: 'Neutrofili (ANC)', measured: '3.600 /µL', range: '1.800 – 7.500 /µL', status: 'ok' },
          { name: 'Creatinina', measured: '0,8 mg/dL', range: '0,7 – 1,2 mg/dL', status: 'ok' }
        ],
        explanation: 'Esami di sicurezza completamente nella norma per la prosecuzione del piano infusionale.'
      }
    ],
    fa_dol: [
      {
        id: 'egafa_d1', bedIdx: 0, reqType: 'arterioso', isDanger: true,
        focus: 'EGA arterioso in paziente sedato con morfina/fentanyl',
        title: 'Dolore · Acidosi Respiratoria Acuta da Overdose Oppioidi',
        summary: 'pH 7,21 · PaCO₂ 69 mmHg · PaO₂ 52 mmHg · HCO₃⁻ 25 mEq/L',
        params: [
          { name: 'pH arterioso', measured: '7,21', range: '7,35 – 7,45', status: 'crit' },
          { name: 'PaCO₂', measured: '69 mmHg', range: '35 – 45 mmHg', status: 'crit' },
          { name: 'PaO₂', measured: '52 mmHg', range: '80 – 100 mmHg', status: 'crit' },
          { name: 'HCO₃⁻', measured: '25 mEq/L', range: '22 – 26 mEq/L', status: 'ok' }
        ],
        explanation: 'Depressione respiratoria acuta da oppioidi (PaCO₂ 69, pH 7,21 senza compenso renale): somministrare immediatamente NALOXONE EV e assistere la ventilazione!'
      },
      {
        id: 'egafa_d2', bedIdx: 1, reqType: 'venoso', isDanger: true,
        focus: 'transaminasi & coagulazione dopo sovradosaggio paracetamolo',
        title: 'Dolore · Epatotossicità Acuta da Paracetamolo (NAPQI)',
        summary: 'AST 1.480 U/L · ALT 1.690 U/L · INR 2,4 · Bilirubina 3,6 mg/dL',
        params: [
          { name: 'AST (GOT)', measured: '1.480 U/L', range: '10 – 40 U/L', status: 'crit' },
          { name: 'ALT (GPT)', measured: '1.690 U/L', range: '10 – 40 U/L', status: 'crit' },
          { name: 'INR', measured: '2,4', range: '0,8 – 1,2', status: 'crit' },
          { name: 'Bilirubina tot.', measured: '3,6 mg/dL', range: '0,2 – 1,2 mg/dL', status: 'high' }
        ],
        explanation: 'Necrosi epatocellulare acuta da metabolita NAPQI (esaurimento glutatione): urgenza assoluta di N-ACETILCISTEINA EV e monitoraggio epatico/coagulativo!'
      },
      {
        id: 'egafa_d3', bedIdx: 2, reqType: 'venoso', isDanger: false,
        focus: 'controllo emocromo e fegato in terapia antalgica',
        title: 'Dolore · Profilo Epato-Ematico nella Norma',
        summary: 'Hb 13,4 g/dL · AST 24 U/L · ALT 26 U/L · Creatinina 0,9 mg/dL',
        params: [
          { name: 'Emoglobina (Hb)', measured: '13,4 g/dL', range: '12,0 – 16,0 g/dL', status: 'ok' },
          { name: 'AST', measured: '24 U/L', range: '10 – 40 U/L', status: 'ok' },
          { name: 'ALT', measured: '26 U/L', range: '10 – 40 U/L', status: 'ok' },
          { name: 'Creatinina', measured: '0,9 mg/dL', range: '0,7 – 1,2 mg/dL', status: 'ok' }
        ],
        explanation: 'Nessun segno di sanguinamento occulto da FANS né di tossicità epatica o renale.'
      }
    ],
    fa_cv: [
      {
        id: 'egafa_c1', bedIdx: 2, reqType: 'venoso', isDanger: true,
        focus: 'INR, emocromo e potassio in terapia anticoagulante & SRAA',
        title: 'Cardio · Sovradosaggio Warfarin & Iperkaliemia Critica',
        summary: 'INR 7,1 · Hb 8,3 g/dL · K⁺ 6,4 mEq/L · Creatinina 2,1 mg/dL',
        params: [
          { name: 'INR (TAO)', measured: '7,1', range: '2,0 – 3,0 (Target TAO)', status: 'crit' },
          { name: 'Emoglobina (Hb)', measured: '8,3 g/dL', range: '12,0 – 16,0 g/dL', status: 'crit' },
          { name: 'Potassio (K⁺)', measured: '6,4 mEq/L', range: '3,5 – 5,0 mEq/L', status: 'crit' },
          { name: 'Creatinina', measured: '2,1 mg/dL', range: '0,7 – 1,2 mg/dL', status: 'high' }
        ],
        explanation: 'INR sovraterapeutico critico con anemizzazione emorragica (stop Warfarin + Vitamina K/antagonizzazione) e iperkaliemia grave da ACE-i/spironolattone!'
      },
      {
        id: 'egafa_c2', bedIdx: 3, reqType: 'venoso', isDanger: true,
        focus: 'CPK e funzione renale in paziente con mialgie da statina',
        title: 'Cardio · Rabdomiolisi Acuta da Statina + Monacolina K',
        summary: 'CPK 5.120 U/L · Creatinina 2,4 mg/dL · AST 196 U/L · K⁺ 5,7 mEq/L',
        params: [
          { name: 'CPK sierica', measured: '5.120 U/L', range: '30 – 200 U/L', status: 'crit' },
          { name: 'Creatinina', measured: '2,4 mg/dL', range: '0,7 – 1,2 mg/dL', status: 'crit' },
          { name: 'AST', measured: '196 U/L', range: '10 – 40 U/L', status: 'high' },
          { name: 'Potassio (K⁺)', measured: '5,7 mEq/L', range: '3,5 – 5,0 mEq/L', status: 'high' }
        ],
        explanation: 'Grave rabdomiolisi da associazione statina + riso rosso fermentato (Monacolina K): sospendere subito entrambi, idratazione EV e monitoraggio renale/K⁺!'
      },
      {
        id: 'egafa_c3', bedIdx: 0, reqType: 'venoso', isDanger: false,
        focus: 'controllo INR, elettroliti e CPK di routine',
        title: 'Cardio · Profilo TAO, Elettroliti e CPK in Target',
        summary: 'INR 2,4 (in TAO) · K⁺ 4,3 mEq/L · CPK 104 U/L · Creatinina 0,9 mg/dL',
        params: [
          { name: 'INR (TAO)', measured: '2,4', range: '2,0 – 3,0 (Target TAO)', status: 'ok' },
          { name: 'Potassio (K⁺)', measured: '4,3 mEq/L', range: '3,5 – 5,0 mEq/L', status: 'ok' },
          { name: 'CPK', measured: '104 U/L', range: '30 – 200 U/L', status: 'ok' },
          { name: 'Creatinina', measured: '0,9 mg/dL', range: '0,7 – 1,2 mg/dL', status: 'ok' }
        ],
        explanation: 'Terapia cardiovascolare e anticoagulante perfettamente in equilibrio terapeutico.'
      }
    ],
    fa_chem: [
      {
        id: 'egafa_m1', bedIdx: 0, reqType: 'arterioso', isDanger: true,
        focus: 'EGA & lattati in paziente DM2 in terapia con metformina',
        title: 'Diabete · Acidosi Lattica Severa da Metformina in IRA',
        summary: 'pH 7,18 · Lattati 7,9 mmol/L · HCO₃⁻ 12 mEq/L · Creatinina 3,3 mg/dL',
        params: [
          { name: 'pH arterioso', measured: '7,18', range: '7,35 – 7,45', status: 'crit' },
          { name: 'Lattati', measured: '7,9 mmol/L', range: '0,5 – 2,0 mmol/L', status: 'crit' },
          { name: 'HCO₃⁻', measured: '12 mEq/L', range: '22 – 26 mEq/L', status: 'crit' },
          { name: 'Creatinina', measured: '3,3 mg/dL', range: '0,7 – 1,2 mg/dL', status: 'crit' }
        ],
        explanation: 'Acidosi metabolica lattica grave da accumulo di Metformina in insufficienza renale acuta: SOSPENDERE IMMEDIATAMENTE la metformina, supporto emodinamico/emodialisi e insulina rapida!'
      },
      {
        id: 'egafa_m2', bedIdx: 1, reqType: 'venoso', isDanger: true,
        focus: 'indici cardiaci, renali ed emocromo post-chemioterapia',
        title: 'Oncologia · Tossicità Multiorgano Post-Antracicline/Cisplatino',
        summary: 'Troponina hs 118 ng/L · Creatinina 2,6 mg/dL · Neutrofili 410 /µL · Hb 8,9 g/dL',
        params: [
          { name: 'Troponina hs', measured: '118 ng/L', range: '< 14 ng/L', status: 'crit' },
          { name: 'Creatinina', measured: '2,6 mg/dL', range: '0,7 – 1,2 mg/dL', status: 'crit' },
          { name: 'Neutrofili (ANC)', measured: '410 /µL', range: '1.800 – 7.500 /µL', status: 'crit' },
          { name: 'Emoglobina (Hb)', measured: '8,9 g/dL', range: '12,0 – 16,0 g/dL', status: 'low' }
        ],
        explanation: 'Cardiotossicità (doxorubicina/trastuzumab), nefrotossicità (cisplatino) e neutropenia severa (<500/µL): emergenza oncologica!'
      },
      {
        id: 'egafa_m3', bedIdx: 3, reqType: 'venoso', isDanger: false,
        focus: 'controllo metabolico & emocromo in paziente stabile',
        title: 'Chemio & Diabete · Parametri in Range Terapeutico',
        summary: 'Glicemia 112 mg/dL · Lattati 1,1 mmol/L · Neutrofili 3.400 /µL · Creatinina 0,9 mg/dL',
        params: [
          { name: 'Glicemia', measured: '112 mg/dL', range: '70 – 140 mg/dL (osped.)', status: 'ok' },
          { name: 'Lattati', measured: '1,1 mmol/L', range: '0,5 – 2,0 mmol/L', status: 'ok' },
          { name: 'Neutrofili (ANC)', measured: '3.400 /µL', range: '1.800 – 7.500 /µL', status: 'ok' },
          { name: 'Creatinina', measured: '0,9 mg/dL', range: '0,7 – 1,2 mg/dL', status: 'ok' }
        ],
        explanation: 'Compenso glicemico, lattati, neutrofili e funzione renale pienamente nella norma.'
      }
    ]
  };

  var EGA_CASES = [
    WARD_EGA_CASES.fa_pk[0],
    WARD_EGA_CASES.fa_pd[0],
    WARD_EGA_CASES.fa_gal[0],
    WARD_EGA_CASES.fa_dol[0],
    WARD_EGA_CASES.fa_cv[0],
    WARD_EGA_CASES.fa_chem[0]
  ];

  /* 18 Minigiochi Grafici Interattivi (3 per ogni stanza di Farmacologia!) */
  var WARD_LABS = {
    fa_pk: [
      {
        id: 'labfa_pk1', title: 'Simulatore Curva Plasmatica: Induzione vs Inibizione CYP450',
        signs: [{ l: 'Co-farmaco', v: 'Inibitore CYP!', a: true }, { l: 'Curva PK', v: 'Sopra MTC!', a: true }, { l: 'Finestra', v: 'Ristretta', a: true }, { l: 'Via', v: 'OS / EV' }],
        q: 'Usa i pulsanti EV/OS e Induttore/Inibitore CYP sul grafico live! Cosa succede alla curva plasmatica in presenza di un INIBITORE CYP450 (o in un metabolizzatore lento CYP2D6)?',
        opts: ['La curva scende sotto la MEC azzerando ogni rischio', 'Il metabolismo rallenta, la concentrazione plasmatica sale 2–5x superando la MTC (soglia tossica) con alto rischio di tossicità', 'La biodisponibilità EV scende al 10%', 'Il farmaco viene eliminato in 1 minuto'],
        ans: 1,
        explain: 'Inibendo il CYP450 (o nei metabolizzatori lenti) il farmaco attivo si accumula superando la soglia tossica (MTC); al contrario gli induttori abbassano la curva verso l’inefficacia.',
        tip: 'Inibizione CYP / Lento = Curva ↑ sopra MTC (Tossicità) · Induzione CYP = Curva ↓ sotto MEC!'
      },
      {
        id: 'labfa_pk2', title: 'Intrappolamento Ionico & pH Urinario (Salicilati)',
        signs: [{ l: 'Molecola', v: 'Acido Debole (ASA)', a: true }, { l: 'pH Urine', v: '5,1 (Acido!)', a: true }, { l: 'Riassorb.', v: 'Alto (Indissoc.)', a: true }, { l: 'Obiettivo', v: '↑ Escrezione' }],
        q: 'Premi "Alcalinizza Urine" sul simulatore ADME! Perché alcalinizzare le urine accelera l’eliminazione di un acido debole (aspirina, fenobarbital)?',
        opts: ['Perché rende l’acido debole completamente liposolubile', 'Perché in ambiente basico l’acido debole passa in forma ionizzata (A⁻) che non attraversa le membrane tubulari e viene eliminato con le urine', 'Perché blocca la filtrazione glomerulare', 'Perché attiva il circolo enteroepatico'],
        ans: 1,
        explain: 'Le molecole ionizzate non possono diffondere passivamente attraverso la membrana lipidica tubulare: alcalinizzare le urine intrappola gli acidi deboli in forma A⁻.',
        tip: 'Intrappolamento Ionico: Acido debole → ALCALINIZZA urine · Base debole → ACIDIFICA urine!'
      },
      {
        id: 'labfa_pk3', title: 'Via Endovenosa (100%) vs Orale (1° Passaggio Epatico)',
        signs: [{ l: 'Via EV', v: 'Biodisp. 100%', a: false }, { l: 'Via OS', v: '1° Passaggio!', a: true }, { l: 'Subling.', v: 'Salta fegato ✓', a: false }, { l: 'Emergenza', v: 'Effetto rapido' }],
        q: 'Confronta la curva Via EV e Via OS sullo schermo! Quale affermazione è esatta sul metabolismo di primo passaggio epatico?',
        opts: ['Solo la via EV subisce il primo passaggio epatico', 'I farmaci orali assorbiti nell’intestino passano prima dalla vena porta al fegato (riducendo la biodisponibilità); le vie EV e sublinguale evitano il primo passaggio', 'La via orale ha sempre biodisponibilità del 100%', 'La via EV è facilmente reversibile dopo l’iniezione'],
        ans: 1,
        explain: 'Il circolo portale convoglia i farmaci orali al fegato prima della circolazione sistemica (effetto di primo passaggio); la via EV garantisce il 100% ma con picco immediato non reversibile.',
        tip: 'OS = 1° Passaggio epatico (vena porta) · EV/Sublinguale = Saltano il 1° passaggio!'
      }
    ],
    fa_pd: [
      {
        id: 'labfa_pd1', title: 'Curva Dose-Risposta: Competitivo vs Non Competitivo',
        signs: [{ l: 'Curva', v: 'Spostata a DX', a: true }, { l: 'EC₅₀', v: 'Aumentata ↑', a: true }, { l: 'Emax', v: '100% (Salva ✓)', a: false }, { l: 'Legame', v: 'Reversibile' }],
        q: 'Commuta tra Agonista, Competitivo e Non Competitivo sul grafico! Cosa distingue l’antagonista COMPETITIVO dal NON COMPETITIVO?',
        opts: ['Competitivo sposta la curva a destra (↑ EC₅₀, Emax raggiungibile aumentando l’agonista); Non competitivo abbassa l’Emax irreversibilmente anche ad alte dosi', 'Competitivo abbassa Emax a zero; Non competitivo sposta a sinistra', 'Entrambi aumentano l’efficacia dell’agonista', 'Gli antagonisti hanno efficacia del 100%'],
        ans: 0,
        explain: 'L’antagonista competitivo compete sullo stesso sito reversibilmente (sormontabile aumentando l’agonista); quello non competitivo (irreversibile/allosterico) riduce l’effetto massimo Emax.',
        tip: 'Competitivo = Sposta a DX (Emax salva) · Non Competitivo = ↓ Emax!'
      },
      {
        id: 'labfa_pd2', title: 'Trasduzione del Segnale GPCR (Gs, Gi, Gq)',
        signs: [{ l: 'Struttura', v: '7 α-Eliche', a: false }, { l: 'Gs (β₁/β₂)', v: '↑ cAMP', a: false }, { l: 'Gi (α₂)', v: '↓ cAMP / ↑ K⁺', a: false }, { l: 'Gq (α₁)', v: 'PLC → IP₃/DAG', a: true }],
        q: 'Testa i pulsanti Gs, Gi e Gq sul monitor recettoriale! Quale coppia recettore–secondo messaggero è corretta?',
        opts: ['Gs attiva adenilato ciclasi (↑ cAMP); Gi inibisce adenilato ciclasi (↓ cAMP); Gq attiva fosfolipasi C (IP₃ + DAG → ↑ Ca²⁺)', 'Gs distrugge il DNA nucleare', 'Gq inibisce il calcio intracellulare', 'I cortisonici agiscono esclusivamente su proteine Gs'],
        ans: 0,
        explain: 'I GPCR a 7 α-eliche attivano Gs (↑cAMP), Gi (↓cAMP) o Gq (PLC → IP₃/DAG); i cortisonici invece agiscono sui recettori nucleari intracellulari.',
        tip: 'GPCR: Gs=↑cAMP · Gi=↓cAMP · Gq=PLC (IP₃/DAG) · Cortisonici=Recettori Nucleari!'
      },
      {
        id: 'labfa_pd3', title: 'Antagonismo Fisiologico & Sicurezza SNA',
        signs: [{ l: 'Paziente', v: 'Asma Cronico', a: true }, { l: 'Terapia', v: 'Salbutamolo β₂', a: false }, { l: 'Rischio', v: 'Propranololo!', a: true }, { l: 'Effetto', v: 'Broncospasmo!', a: true }],
        q: 'Un paziente asmatico assume Salbutamolo (agonista β₂). Perché la somministrazione di Propranololo (β-bloccante non selettivo) è pericolosa?',
        opts: ['Causa ipoglicemia immediata', 'Antagonismo fisiologico/recettoriale sui recettori β₂ bronchiali: annulla la broncodilatazione scatenando broncocostrizione severa!', 'Induce il metabolismo epatico del salbutamolo', 'Provoca cistite emorragica'],
        ans: 1,
        explain: 'I β-bloccanti non selettivi bloccano anche i recettori β₂ polmonari contrastando il salbutamolo e inducendo broncospasmo negli asmatici.',
        tip: 'Asma + Salbutamolo (β₂) = VIETATO Propranololo (β-bloccante non selettivo)!'
      }
    ],
    fa_gal: [
      {
        id: 'labfa_g1', title: 'Calibrazione Siringa Insulina (50 UI vs 100 UI)',
        targetMl: 2,
        signs: [{ l: 'Siringa 50 UI', v: '1 tacca = 1 UI', a: false }, { l: 'Siringa 100 UI', v: '1 tacca = 2 UI!', a: true }, { l: 'UI', v: 'Effetto biolog.', a: false }, { l: 'Regola', v: '1 UI ins ≠ epar', a: true }],
        q: 'Commuta tra Siringa 50 UI e 100 UI sul banco grafico! Se un operatore aspira 10 tacchette su una siringa da 100 UI pensando valgano 1 UI ciascuna, quante UI sta somministrando in realtà?',
        opts: ['5 UI', '10 UI', '20 UI (il DOPPIO della dose prescritta, perché nella 100 UI ogni tacca vale 2 UI!)', '100 UI'],
        ans: 2,
        explain: 'Nelle siringhe da 50 UI ogni tacca = 1 UI; in quelle da 100 UI ogni tacca = 2 UI. Aspirare 10 tacche su una 100 UI equivale a 20 UI (rischio ipoglicemia grave!).',
        tip: 'Siringa 50 UI = 1 UI/tacca · Siringa 100 UI = 2 UI/tacca!'
      },
      {
        id: 'labfa_g2', title: 'Sicurezza in Cappa a Flusso Laminare Verticale',
        targetMl: 4,
        signs: [{ l: 'Preparato', v: 'Chemioterapico', a: true }, { l: 'Pericolo', v: 'Mutageno/Canc.', a: true }, { l: 'Cappa', v: 'Flusso Verticale', a: false }, { l: 'Calcolo', v: '100mg / 25mg/mL', a: false }],
        q: 'Attiva la Cappa a Flusso Laminare e imposta 4,0 mL sullo slider! Perché gli antineoplastici si preparano SOLO sotto cappa a flusso laminare VERTICALE?',
        opts: ['Solo per riscaldare la fiala più in fretta', 'Perché protegge contemporaneamente sia il preparato sterile sia l’operatore sanitario dall’inalazione/contatto con agenti mutageni e cancerogeni', 'Perché il flusso orizzontale è vietato per i farmaci orali', 'Non serve alcuna cappa per gli antiblastici'],
        ans: 1,
        explain: 'La cappa a flusso laminare verticale crea una cortina d’aria che impedisce agli aerosol citotossici di investire l’operatore mantenendo sterile il farmaco.',
        tip: 'Chemioterapici = CAPPA A FLUSSO LAMINARE VERTICALE + 4 mL (100/25)!'
      },
      {
        id: 'labfa_g3', title: 'Ricostituzione Polveri EV & Percentuali (%)',
        targetMl: 3,
        signs: [{ l: 'Ordine', v: '1,8 g EV', a: true }, { l: 'Fiale', v: '600 mg/fiala', a: false }, { l: 'Soluzione', v: 'Glucosio 5%', a: false }, { l: 'Diluente', v: 'NO Calcio!', a: true }],
        q: 'Verifica lo stantuffo sul banco galenico: quante fiale da 600 mg servono per 1,8 g e quanti grammi di glucosio ci sono in 100 mL di soluzione al 5%?',
        opts: ['3 fiale (1800/600 mg) e 5 g di glucosio in 100 mL', '2 fiale e 50 g in 100 mL', '6 fiale e 0,5 g in 100 mL', '1 fiala e 5 mg in 100 mL'],
        ans: 0,
        explain: '1,8 g = 1800 mg → 3 fiale da 600 mg. Nelle soluzioni liquide la % indica g/100 mL, quindi Glucosio 5% = 5 g di glucosio in 100 mL.',
        tip: '1,8 g = 3×600 mg · Soluzione 5% = 5 g / 100 mL!'
      }
    ],
    fa_dol: [
      {
        id: 'labfa_d1', title: 'Emergenza Overdose Oppioidi: Pupille & Antidoto',
        signs: [{ l: 'Pupille', v: 'MIOSI puntiforme!', a: true }, { l: 'FR', v: '3 atti/min!', a: true }, { l: 'Coscienza', v: 'Coma (GCS 6)', a: true }, { l: 'Fentanyl', v: '2 mg = letale!', a: true }],
        q: 'Premi "Naloxone EV" sulla console e osserva pupilla e respiro! Qual è il meccanismo del Naloxone nell’overdose acuta da oppioidi?',
        opts: ['Agonista parziale GABA-A', 'Antagonista puro dei recettori oppioidi (μ/κ/δ): spiazza l’oppioide ripristinando respiro e coscienza (ricordando il monitoraggio per possibile ri-sedazione!)', 'Inibitore della COX-2', 'Rigenera il glutatione epatico'],
        ans: 1,
        explain: 'Il naloxone antagonizza istantaneamente i recettori oppioidi risolvendo depressione respiratoria, miosi e coma; va monitorato il paziente perché può avere emivita più breve dell’oppioide.',
        tip: 'Overdose Oppioidi (Miosi + FR 3 + Coma) = NALOXONE EV!'
      },
      {
        id: 'labfa_d2', title: 'Intossicazione da Paracetamolo & Finestra delle 10 Ore',
        signs: [{ l: 'Farmaco', v: 'Paracetamolo 11 g', a: true }, { l: 'Metabolita', v: 'NAPQI Tossico!', a: true }, { l: 'Glutatione', v: 'ESAURITO!', a: true }, { l: 'Finestra', v: 'Entro 10 ore!', a: true }],
        q: 'Testa "N-Acetilcisteina (<10h)" sulla barra Glutatione! Perché la N-acetilcisteina entro 10 ore è un farmaco salvavita nell’overdose da paracetamolo?',
        opts: ['Blocca i recettori oppioidi nel tronco encefalico', 'Ripristina le scorte epatiche di glutatione neutralizzando il metabolita tossico NAPQI prima che distrugga le proteine epatiche', 'Alcalinizza le urine eliminando il paracetamolo', 'Riduce la febbre nei bambini'],
        ans: 1,
        explain: 'Quando il paracetamolo supera 3–4 g/die (adulto), il glutatione si esaurisce e il NAPQI causa necrosi epatica; la N-acetilcisteina entro 10h rigenera il glutatione.',
        tip: 'Overdose Paracetamolo (NAPQI) = N-ACETILCISTEINA entro 10 ore!'
      },
      {
        id: 'labfa_d3', title: 'Scelta Sicura FANS, Ketorolac & Pediatria',
        signs: [{ l: 'Ketorolac', v: 'Max 5 gg!', a: true }, { l: 'Aspirina', v: 'NO < 16 anni!', a: true }, { l: 'Coxib', v: 'Rischio CV ↑', a: true }, { l: 'Morfina', v: 'OS:EV = 1:3', a: false }],
        q: 'Verifica i pulsanti Paracetamolo Ped. e Stop Ketorolac sulla console! Quale affermazione è 100% corretta?',
        opts: ['Il Ketorolac si usa per 15 giorni contro la febbre', 'L’Aspirina è vietata sotto i 16 anni nelle infezioni virali (Sindrome di Reye → usare Paracetamolo) e il Ketorolac non supera i 5 giorni per altissima gastrolesività', 'I Coxib sono ideali nell’infarto miocardico recente', 'La codeina è la prima scelta nei bambini di 5 anni'],
        ans: 1,
        explain: 'Aspirina < 16 aa rischia Sindrome di Reye (encefalopatia + epatopatia); Ketorolac è il FANS più gastrolesivo (max 5 gg, solo dolore acuto); Codeina è controindicata in pediatria.',
        tip: 'Bambini = Paracetamolo (NO ASA/Codeina) · Ketorolac = Max 5 gg!'
      }
    ],
    fa_cv: [
      {
        id: 'labfa_c1', title: 'Mappa Interattiva del Nefrone: Diuretici & Elettroliti',
        signs: [{ l: 'Ansa (Furos.)', v: '↓ K⁺ ↓ Ca²⁺ ↓ Mg²⁺', a: true }, { l: 'TCD (Tiazidi)', v: '↓ K⁺ ↑ Ca²⁺', a: false }, { l: 'Collettore', v: '↑ K⁺ (Spironol.)', a: true }, { l: 'FANS', v: 'Riducono Furos.!', a: true }],
        q: 'Clicca Ansa, TCD e Collettore sul nefrone animato! Quale diuretico AUMENTA il riassorbimento di Calcio (utile in osteoporosi) e quale invece lo fa PERDERE (utile in ipercalcemia)?',
        opts: ['Tiazidici (TCD) aumentano il riassorbimento di Ca²⁺; Diuretici dell’Ansa (Furosemide) fanno perdere Ca²⁺ (e K⁺, Mg²⁺ + ototossicità)', 'Furosemide aumenta il calcio; Tiazidici causano iperkaliemia', 'Spironolattone causa ipokaliemia grave', 'Mannitolo agisce solo sul tubulo collettore'],
        ans: 0,
        explain: 'La furosemide inibisce Na⁺/K⁺/2Cl⁻ nell’ansa causando perdita di Ca²⁺ e K⁺; i tiazidici sul TCD risparmiano Ca²⁺ (ma riducono la tolleranza al glucosio).',
        tip: 'Ansa (Furosemide) = ↓ Ca²⁺ & ↓ K⁺ · Tiazidici = ↑ Ca²⁺ · Risparmiatori = ↑ K⁺!'
      },
      {
        id: 'labfa_c2', title: 'SRAA: Tosse da ACE-Inibitori vs Sartani (ARB)',
        signs: [{ l: 'Sintomo', v: 'Tosse secca ++', a: true }, { l: 'Mediatore', v: 'Bradichinina ↑', a: true }, { l: 'Rischio', v: 'Angioedema / ↑ K⁺', a: true }, { l: 'Gravidanza', v: 'VIETATI!', a: true }],
        q: 'Clicca "Tosse ACEi→Sartano" sul monitor! Quale scelta è corretta se un paziente sviluppa tosse secca da Enalapril?',
        opts: ['Associare Enalapril + Losartan insieme per togliere la tosse', 'Valutare col medico lo switch a un Sartano (antagonista AT1, che non accumula bradichinina), ricordando che ACE-i + Sartano è controindicato ed entrambi sono vietati in gravidanza', 'Aggiungere un FANS ad alte dosi e potassio', 'Raddoppiare la dose di Enalapril'],
        ans: 1,
        explain: 'I Sartani bloccano direttamente AT1 senza inibire la degradazione della bradichinina (no tosse secca); la doppia associazione ACE-i + Sartano aumenta iperkaliemia e IRA.',
        tip: 'Tosse da ACE-i → Switch a Sartano · MAI ACE-i + Sartano · MAI in gravidanza!'
      },
      {
        id: 'labfa_c3', title: 'Sicurezza Anticoagulanti: Warfarin vs DOAC (Rivaroxaban)',
        signs: [{ l: 'Warfarin', v: 'Latenza 3–4 gg', a: false }, { l: 'Gravidanza', v: 'Warfarin NO!', a: true }, { l: 'Rivaroxaban', v: 'Stomaco PIENO!', a: true }, { l: 'Clopidogrel', v: 'No IPP CYP2C19', a: true }],
        q: 'Premi "Check INR / DOAC" sul monitor! Quale istruzione infermieristica è corretta per i farmaci antitrombotici?',
        opts: ['Warfarin agisce in 10 minuti ed è sicuro in gravidanza', 'Warfarin richiede monitoraggio INR ed è vietato in gravidanza; Rivaroxaban (anti-Xa) va assunto a STOMACO PIENO; gli IPP inibitori di CYP2C19 riducono l’attivazione del Clopidogrel', 'I DOAC sciolgono istantaneamente i trombi vecchi di mesi', 'L’acido tranexamico è un anticoagulante orale'],
        ans: 1,
        explain: 'Warfarin ha latenza 3–4 gg ed è teratogeno; Rivaroxaban richiede cibo per l’assorbimento ottimale; il Clopidogrel è un profarmaco attivato da CYP2C19.',
        tip: 'Warfarin = INR & NO gravidanza · Rivaroxaban = Stomaco pieno · Clopidogrel = Attenzione IPP!'
      }
    ],
    fa_chem: [
      {
        id: 'labfa_m1', title: 'Antibiogramma Live: Spettro β-Lattamine & Vancomicina',
        signs: [{ l: 'MRSA / C.diff', v: 'Vancomicina ✓', a: true }, { l: 'Pseudomonas', v: 'Piperac/Ceftaz.', a: false }, { l: 'Meningiti', v: 'Ceftriaxone ✓', a: false }, { l: 'Virus', v: 'ATB INUTILI!', a: true }],
        q: 'Esplora la piastra Antibiogramma! Quale abbinamento antibiotico–indicazione clinica è ESATTO?',
        opts: ['Vancomicina → MRSA e C. difficile (solo Gram+); Ceftriaxone (3ª gen) → meningiti (passa BEE); Piperacillina/Tazobactam o Ceftazidima → Pseudomonas', 'Aztreonam → MRSA e colite da C. difficile', 'Penicillina G orale → meningiti virali', 'Amoxicillina semplice → tutti i virus influenzali'],
        ans: 0,
        explain: 'La selettività di spettro guida la scelta: Vancomicina per Gram+ multiresistenti (MRSA/C.diff), Ceftriaxone per meningiti, Piperacillina/Tazobactam e Ceftazidima per Pseudomonas, Aztreonam solo Gram−.',
        tip: 'Vancomicina=MRSA/C.diff · Ceftriaxone=Meningiti · Piperacillina/Ceftazidima=Pseudomonas!'
      },
      {
        id: 'labfa_m2', title: 'Curve Insuline: Ultrarapida vs Regolare vs Basale',
        signs: [{ l: 'Lispro/Aspart', v: '-15 min pasto', a: false }, { l: 'Regolare', v: '-30/45m · EV ✓', a: false }, { l: 'Glargine', v: '24h · MAI EV!', a: true }, { l: 'Microinfusore', v: 'SOLO Rapide!', a: true }],
        q: 'Premi "Curve Insuline" per confrontare i 3 picchi! Quale insulina si inietta 15 minuti prima del pasto e quale NON va mai somministrata per via endovenosa?',
        opts: ['Ultrarapida (Lispro/Aspart) 15 min prima del pasto; la Basale (Glargine, pH 4) NON va MAI in vena (e i microinfusori usano solo insuline rapide!)', 'Glargine si infonde in bolo EV ogni 15 minuti', 'La Regolare si assume per bocca 2 ore dopo il pasto', 'Non occorre mai ruotare le sedi sottocutanee'],
        ans: 0,
        explain: 'Le ultrarapide agiscono in ~15 min riducendo le ipoglicemie tardive; la Glargine precipita nel sottocute rilasciando insulina per 24h ed è vietata in vena; ruotare sempre le sedi SC contro la lipoipertrofia.',
        tip: 'Lispro=-15m · Regolare=EV! · Glargine=Basale 24h (MAI EV!) · Microinfusori=SOLO rapide!'
      },
      {
        id: 'labfa_m3', title: 'Allerta Lattati (Metformina) & Tossicità Oncologica',
        signs: [{ l: 'Metformina', v: 'STOP in IRA!', a: true }, { l: 'Lattati', v: 'Acidosi Lattica', a: true }, { l: 'Doxorub./Trast.', v: 'Cardiotossici!', a: true }, { l: 'Ciclofosfamide', v: 'Cistite emorr.!', a: true }],
        q: 'Confronta i pannelli "Target Oncologici" e "Metformina / Lattati"! Quale combinazione di vigilanza infermieristica è corretta?',
        opts: ['Sospendere Metformina in IRA/ipossia/shock (acidosi lattica!), sorvegliare cuore con Doxorubicina/Trastuzumab, ematuria con Ciclofosfamide e premedicazione/IRR con Rituximab', 'Continuare Metformina nello shock settico', 'Doxorubicina e Trastuzumab non richiedono mai controllo cardiaco', 'Rituximab non dà mai reazioni infusionali'],
        ans: 0,
        explain: 'Queste 4 vigilanze salvavita coprono i rischi maggiori di diabetologia e oncologia farmacologica.',
        tip: 'Metformina=Acidosi lattica · Doxorub./Trastuz.=Cuore · Ciclofosf.=Cistite · Rituximab=IRR!'
      }
    ]
  };

  var URGENCY_DEBRIEF_DETAILS = {
    fa_pk4: 'Nell’intossicazione da acido debole (salicilati, fenobarbital), alcalinizzare le urine trasforma il farmaco in forma ionizzata (A⁻) non riassorbibile accelerandone l’escrezione renale (intrappolamento ionico).',
    fa_pk8: 'Un metabolizzatore lento CYP2D6 accumula farmaco attivo fino a 2–5 volte oltre la norma con rischio di grave tossicità; al contrario, con un profarmaco (es. codeina) non ottiene analgesia.',
    fa_pd7: 'Nello shock anafilattico l’Adrenalina è il farmaco salvavita di prima scelta: agisce su recettori α e β garantendo vasocostrizione, sostegno cardiaco e broncodilatazione immediata.',
    fa_pd9: 'I bloccanti neuromuscolari agiscono sulla placca motrice paralizzando anche il diaframma ma NON attraversano la BEE: non tolgono coscienza né dolore e richiedono sempre ventilazione e sedazione!',
    fa_gal2: 'La siringa da 50 UI ha 1 UI per tacchetta, mentre quella da 100 UI ha 2 UI per tacchetta: confonderle raddoppia la dose di insulina! E ricorda: 1 UI di eparina NON equivale a 1 UI di insulina.',
    fa_gal6: 'Gli antineoplastici sono mutageni e cancerogeni: vanno allestiti obbligatoriamente sotto cappa a flusso laminare VERTICALE per proteggere sia l’operatore sia la sterilità del farmaco.',
    fa_dol3: 'Nel sovradosaggio da paracetamolo (>3–4 g/die) il glutatione si esaurisce e il NAPQI necrotizza il fegato: la N-Acetilcisteina entro 10 ore è l’antidoto salvavita!',
    fa_dol7: 'La triade miosi puntiforme + FR 2–3 atti/min + coma identifica l’overdose da oppioidi: somministrare subito NALOXONE EV (antagonista puro) + assistenza respiratoria.',
    fa_cv1: 'Gli ACE-inibitori accumulano bradichinina causando tosse secca e angioedema (1ª settimana); i Sartani non danno tosse ma non vanno mai associati agli ACE-i ed entrambi sono vietati in gravidanza.',
    fa_cv10: 'Il riso rosso fermentato contiene Monacolina K (una statina naturale): sommarlo a una statina aumenta drasticamente il rischio di miopatia e rabdomiolisi (CPK ↑↑)!',
    fa_ch7: 'La Metformina è controindicata in insufficienza renale, epatica, ipossia grave o shock per l’alto rischio di ACIDOSI LATTICA: va sospesa subito passando a insulina rapida ospedaliera.'
  };

  window.TIROCINIO.registerSubject({
    id: 'farmacologia',
    active: true,
    year: 2,
    saveKey: 'nurse_quest_farmacologia_v1',
    title: 'Farmacologia',
    icon: '💊',
    topics: 'Metà Laboratorio & Metà Ospedale: 3 Lab (ADME/CYP, Recettori/SNA, Galenica/Dosi) + 3 Reparti (Dolore/FANS, Cardio/INR, ATB/Onco/Diabete), 68 domande, 36 urgenze, 18 minigiochi animati ed esami TDM/EGA con range normali.',
    exteriorTitle: 'CENTRO FARMACOLOGIA & CLINICA',
    startRoom: 'fa_esterno',
    hallRoom: 'fa_hall',
    bossRoom: 'fa_boss',
    lodeRoom: null,
    defaultSheetId: 'fa_0',
    hasLode: false,
    hasEga: true,
    hasEcgLab: false,
    guideHtml:
      '<p style="margin-top:0;">Benvenuto in <strong>Farmacologia</strong>! L’edificio è strutturato in due ali collegate a questa Hall:</p>' +
      '<ul><li><strong>🧪 Ala Laboratorio (Sinistra):</strong> Lab Farmacocinetica (ADME &amp; CYP450), Lab Farmacodinamica &amp; Recettori (GPCR/SNA/ADR), Lab Galenica &amp; Calcolo Dosi (UI, %, Cappa Verticale, Off-Label)</li>' +
      '<li><strong>🏥 Ala Clinica &amp; Terapia (Destra):</strong> Reparto Dolore, FANS &amp; Antidoti (Oppioidi/BDZ), Reparto Cardio-Vascolare &amp; Coagulazione (SRAA/Diuretici/Warfarin/DOAC/Statine), Reparto Antibiotici, Oncologia &amp; Diabete</li>' +
      '<li><strong>🏆 In alto:</strong> Esame Finale — Boss Clinico di Farmacologia (richiede le 6 medaglie)</li></ul>' +
      '<p>Ogni stanza include <strong>10 domande uniche</strong> (senza ripetizioni se rispondi correttamente!), <strong>6 urgenze farmacologiche</strong>, un <strong>minigioco grafico interattivo animato</strong> sul monitor dedicato e l’<strong>Analizzatore TDM / EGA</strong> con tabella di confronto rispetto ai range normali svelata solo dopo la risposta!</p>',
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

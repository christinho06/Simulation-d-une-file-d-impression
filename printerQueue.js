// ================================================================
//  SIMULATION D'IMPRIMANTE PARTAGÉE — File d'attente FIFO
// ================================================================


// ----------------------------------------------------------------
//  CLASSE QUEUE — file d'attente générique
// ----------------------------------------------------------------

class Queue {
  constructor() {
    this.items = [];
  }

  enqueue(item) {
    this.items.push(item);
  }

  dequeue() {
    if (this.isEmpty()) return null;
    return this.items.shift();
  }

  peek() {
    if (this.isEmpty()) return null;
    return this.items[0];
  }

  isEmpty() {
    return this.items.length === 0;
  }

  size() {
    return this.items.length;
  }
}


// ----------------------------------------------------------------
//  CLASSE PRINTERJOB — représente un travail d'impression
// ----------------------------------------------------------------

class PrinterJob {
  constructor(name, pages) {
    this.name  = name;
    this.pages = pages;
  }
}


// ----------------------------------------------------------------
//  CLASSE PRINTERQUEUE — gestion de l'imprimante
// ----------------------------------------------------------------

class PrinterQueue {
  constructor() {
    this.queue    = new Queue();
    this.processed = [];
  }

  // Ajouter un travail d'impression
  addJob(name, pages) {
    if (pages <= 0) {
      console.log(`  Erreur : le travail "${name}" a un nombre de pages invalide (${pages}).`);
      return;
    }
    const job = new PrinterJob(name, pages);
    this.queue.enqueue(job);
    console.log(`  + Ajout    : "${name}" (${pages} pages)`);
  }

  // Traiter le prochain travail dans la file
  processNext() {
    if (this.queue.isEmpty()) {
      console.log("  Aucun travail en attente.");
      return;
    }
    const job = this.queue.dequeue();
    this.processed.push(job);
    console.log(`  > Impression : "${job.name}" — ${job.pages} pages  [OK]`);
  }

  // Traiter tous les travaux un par un
  processAll() {
    if (this.queue.isEmpty()) {
      console.log("  La file est vide, rien a traiter.");
      return;
    }
    console.log("  Traitement de tous les travaux :\n");
    while (!this.queue.isEmpty()) {
      this.processNext();
    }
  }

  // Afficher le prochain travail sans le retirer
  peekNext() {
    const job = this.queue.peek();
    if (!job) {
      console.log("  File vide, aucun travail en attente.");
      return;
    }
    console.log(`  Prochain travail : "${job.name}" (${job.pages} pages)`);
  }

  // Afficher tous les travaux en attente
  displayQueue() {
    if (this.queue.isEmpty()) {
      console.log("  File vide.");
      return;
    }
    console.log(`  Travaux en attente (${this.queue.size()}) :`);
    this.queue.items.forEach((job, i) => {
      const tag = i === 0 ? " <-- prochain" : "";
      console.log(`    ${i + 1}. "${job.name}" — ${job.pages} pages${tag}`);
    });
  }

  // Afficher l'historique des travaux traités
  displayHistory() {
    if (this.processed.length === 0) {
      console.log("  Aucun travail traite pour l'instant.");
      return;
    }
    const total = this.processed.reduce((sum, j) => sum + j.pages, 0);
    console.log(`  Travaux traites (${this.processed.length}) — Total : ${total} pages`);
    this.processed.forEach((job, i) => {
      console.log(`    ${i + 1}. "${job.name}" — ${job.pages} pages`);
    });
  }
}


// ================================================================
//  UTILITAIRE
// ================================================================

function section(title) {
  console.log(`\n${"=".repeat(55)}`);
  console.log(`  ${title}`);
  console.log("=".repeat(55) + "\n");
}


// ================================================================
//  TESTS
// ================================================================

const printer = new PrinterQueue();

// -- Ajout des travaux --
section("ÉTAPE 1 — Ajout des travaux d'impression");
printer.addJob("Rapport mensuel",    42);
printer.addJob("Contrat client",     8);
printer.addJob("Presentation slides", 15);
printer.addJob("Facture fournisseur", 2);
printer.addJob("Manuel utilisateur", 120);

// Cas limite : pages invalides
printer.addJob("Document vide", 0);
printer.addJob("Document negatif", -5);

// -- Affichage de la file --
section("ÉTAPE 2 — État de la file d'attente");
printer.displayQueue();

// -- Prochain travail --
section("ÉTAPE 3 — Prochain travail (peek)");
printer.peekNext();

// -- Traitement du premier travail --
section("ÉTAPE 4 — Traitement du premier travail");
printer.processNext();

// -- File apres un traitement --
section("ÉTAPE 5 — File apres le premier traitement");
printer.displayQueue();

// -- Ajout d'un nouveau travail en cours de file --
section("ÉTAPE 6 — Ajout d'un nouveau travail en cours de route");
printer.addJob("Note de service", 3);
printer.displayQueue();

// -- Traitement de tous les travaux restants --
section("ÉTAPE 7 — Traitement de tous les travaux restants");
printer.processAll();

// -- Cas limite : traiter quand la file est vide --
section("ÉTAPE 8 — Tentative de traitement sur file vide");
printer.processNext();
printer.peekNext();

// -- Historique complet --
section("ÉTAPE 9 — Historique des travaux traités");
printer.displayHistory();

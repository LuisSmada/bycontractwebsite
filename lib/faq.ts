export interface FaqEntry {
  question: string;
  answer: string;
}

export const FAQ_DATA: FaqEntry[] = [
  {
    question: "Qu’est-ce que BYCONTRACT ?",
    answer:
      "BYCONTRACT est un logiciel de gestion de contrats en ligne. Il réunit la création, les parties, la signature, le suivi des statuts et les échéances de vos contrats dans un seul espace, sans la complexité d’un CLM traditionnel.",
  },
  {
    question: "À qui s’adresse BYCONTRACT ?",
    answer:
      "Aux freelances, indépendants, startups, TPE, PME et équipes administratives ou RH qui n’ont pas besoin d’un CLM complexe.",
  },
  {
    question: "Puis-je utiliser mes propres modèles ?",
    answer:
      "Oui. Vous pouvez créer vos modèles dans la bibliothèque et les réutiliser, ou partir d’un document vierge.",
  },
  {
    question: "Puis-je créer un contrat à partir d’un modèle ?",
    answer:
      "Oui. Le contrat créé est indépendant du modèle : le modifier ne change jamais le modèle d’origine.",
  },
  {
    question: "Puis-je gérer des contrats avec des particuliers ?",
    answer:
      "Oui. Dans l’annuaire, une partie peut être une entreprise ou une personne physique.",
  },
  {
    question: "Le destinataire doit-il avoir un compte BYCONTRACT ?",
    answer:
      "Non. Votre client ou partenaire peut consulter et signer le contrat sans créer de compte.",
  },
  {
    question: "Puis-je suivre les échéances de mes contrats ?",
    answer:
      "Oui. Expirations, renouvellements, préavis et échéances personnalisées sont regroupés, classés par urgence.",
  },
  {
    question: "Puis-je télécharger mes contrats ?",
    answer: "Oui. Vous pouvez télécharger le document de vos contrats.",
  },
  {
    question: "BYCONTRACT remplace-t-il un avocat ?",
    answer:
      "Non. BYCONTRACT aide à créer, organiser et suivre vos contrats, mais ne remplace pas le conseil d’un professionnel du droit.",
  },
  {
    question: "Que se passe-t-il après les 30 jours gratuits ?",
    answer:
      "L’essai dure 30 jours, sans carte bancaire. À son terme, vous vous abonnez pour continuer à créer et modifier vos contrats. Sans abonnement, votre compte passe en lecture seule.",
  },
  {
    question: "Mes données restent-elles accessibles après l’essai ?",
    answer:
      "Oui. Après l’essai, vos données restent accessibles en lecture seule : vous pouvez les consulter, mais plus rien créer ni modifier tant que vous n’êtes pas abonné.",
  },
];

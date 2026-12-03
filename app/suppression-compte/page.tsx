import type { Metadata } from "next";
import { Markdown } from "@/components/Markdown";

export const metadata: Metadata = { title: "Supprimer mon compte" };

const source = `# Supprimer ton compte Ndolo

Tu peux demander la suppression de ton compte Ndolo et des données associées, ou seulement d’une partie de tes données.

## Comment faire la demande

- Écris à **support@ndolo.online** depuis l’adresse e-mail de ton compte.
- Indique en objet « Suppression de compte » ou « Suppression de données ».
- Pour une suppression partielle, précise les données concernées (photos, numéro de téléphone, position…).

Nous répondons dans un délai d’un mois. Nous pouvons te demander de prouver ton identité.

## Données supprimées

Ton compte, ton profil, tes photos, tes matchs et tes messages. La suppression est définitive. Les photos à vue unique non ouvertes sont effacées sous 8 jours.

## Données pouvant être conservées

| Données | Durée |
|---|---|
| Paiements | Jusqu’à 10 ans (obligations comptables OHADA) |
| Signalements, sanctions et messages joints à un signalement | 3 ans au plus après la clôture du compte |
| Preuve d’acceptation des CGU et de la politique | 5 ans après la clôture du compte |`;

export default function SuppressionComptePage() {
  return (
    <main className="wrap legal">
      <Markdown source={source} />
    </main>
  );
}

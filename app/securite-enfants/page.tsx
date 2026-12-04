import type { Metadata } from "next";
import { Markdown } from "@/components/Markdown";

export const metadata: Metadata = {
  title: "Normes de sécurité des enfants",
  description: "Normes de Ndolo contre l’exploitation et les abus sexuels sur mineurs (CSAE / CSAM).",
};

const source = `# Normes de Ndolo contre l’exploitation et les abus sexuels sur mineurs

Ces normes s’appliquent à l’application de rencontres **Ndolo** et à tous ses utilisateurs.

## Tolérance zéro

Ndolo interdit strictement l’exploitation et les abus sexuels sur mineurs (child sexual abuse and exploitation, CSAE), ainsi que tout contenu les représentant (child sexual abuse material, CSAM). Il est notamment interdit :

- de publier, envoyer, demander ou stocker un contenu sexuel impliquant un mineur, y compris un contenu généré ou retouché ;
- de sexualiser un mineur, par des images, des textes ou des commentaires ;
- de solliciter ou de manipuler un mineur à des fins sexuelles (grooming) ;
- de menacer ou de faire chanter un mineur avec des images ou des conversations (sextorsion) ;
- de proposer, d’organiser ou de promouvoir la traite ou l’exploitation sexuelle d’un mineur ;
- d’utiliser Ndolo pour orienter quelqu’un vers de tels contenus ou services.

## Application réservée aux adultes

Ndolo est interdite aux moins de **18 ans**. La date de naissance est demandée à la création du profil. Nous pouvons demander une preuve d’âge, et tout compte d’une personne mineure est supprimé dès que nous en avons connaissance.

## Signaler un contenu ou un comportement

**Dans l’application** : ouvre le profil ou la conversation, touche le menu, puis **Signaler**. Le motif « Personne mineure » est prévu, et tu peux ajouter une description. Tu peux aussi **bloquer** la personne.

**Sans compte** : écris à **support@ndolo.online**, avec en objet « Sécurité des enfants ».

Les messages de Ndolo sont chiffrés de bout en bout : nous ne pouvons les examiner que si tu joins toi-même les messages concernés à ton signalement. N’enregistre pas, ne copie pas et ne transfère à personne une image d’abus sur mineur : décris-la dans ton signalement.

Si un enfant est en danger immédiat, contacte d’abord la police ou les services d’urgence de ton pays.

## Ce que nous faisons

- Nous examinons en priorité chaque signalement concernant un mineur.
- Dès que nous avons connaissance d’un contenu d’abus sur mineur, nous le retirons et nous suspendons ou supprimons le compte concerné.
- Nous signalons les cas confirmés aux autorités compétentes, au Gabon ou dans le pays concerné, et le cas échéant au NCMEC (CyberTipline).
- Nous conservons les éléments nécessaires à l’enquête, dans les conditions et durées prévues par la loi.
- Nous répondons aux demandes des autorités formulées conformément à la loi.

Nous respectons les lois applicables à la protection de l’enfance.

## Contact

Référent sécurité des enfants : **support@ndolo.online**

Ndolo, Haut de Gué-Gué, Libreville, Gabon`;

export default function SecuriteEnfantsPage() {
  return (
    <main className="wrap legal">
      <Markdown source={source} />
    </main>
  );
}

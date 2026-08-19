# DESIGN.md — L'Arrosoir

## Vue d'ensemble
Page statique one-page (frontend uniquement) pour cabinet de thérapies naturelles à Noiraigue (Suisse). Ton: professionnel, chaleureux, apaisant. Cible: clients cherchant soins alternatifs (réflexologie, Reiki, émotion code, etc.).

## Palette OKLCH
| Token | OKLCH | Rôle | Hex approx. |
|---|---|---|---|
| --background | 0.65 0.05 165 | Vert sauge — fond | #7a9d96 |
| --foreground | 0.25 0.04 230 | Bleu profond — texte | #22313a |
| --card | 0.91 0.02 75 | Beige crème — cartes | #ebe0d3 |
| --secondary | 0.85 0.04 70 | Beige doré — accents | #e7cdb0 |
| --accent | 0.76 0.09 50 | Pêche/corail — CTA/highlights | #e4a087 |
| --muted | 0.72 0.07 75 | Doré — muted | #c8a574 |
| --coral | 0.70 0.08 45 | Corail — accents chauds | #d69a85 |
| --ink | 0.22 0.03 220 | Encre foncée — texte fort | rgba(25,40,44,.85) |
| --deep | 0.25 0.04 230 | Bleu profond — sections sombres | #22313a |

## Typographie
| Rôle | Police | Usage |
|---|---|---|
| Display (titres) | Lora | H1-H6, titres de sections |
| Body (corps) | Nunito | Paragraphes, navigation, texte courant |
| CTA | Inter | Boutons, liens d'action, labels |
| Subtitle | Cormorant Garamond | Sous-titres, citations, accents éditoriaux |

## Langage de forme
- Rayons doux: `--radius: 0.75rem` (12px) — cartes, boutons, inputs
- Coins légèrement arrondis, jamais coupants, jamais bulles
- Bordures fines `1px` en beige doré pour séparer sans alourdir
- Ombres: `subtle` (cartes au repos), `elevated` (cartes hover/featured)

## Structure des zones
1. **Header** — logo L'Arrosoir haut gauche + navigation ancres discrète à droite (Accueil, Thérapeutes, Tarifs, Contact)
2. **Hero** — titre Lora + sous-titre Cormorant, fond vert sauge, CTA pêche/corail
3. **Thérapeutes** — 2 cartes (Christa Weber, Arthur Avedis) beige crème, photo + nom + spécialités + tarifs
4. **Tarifs** — tableau/grille éditorial beige crème, lignes alternées beige doré
5. **Contact** — coordonnées cliquables (mailto, tel, adresse) sans formulaire
6. **Footer** — logo + copyright, fond encre foncée/bleu profond, texte beige crème

## Animations
- `fade-in-up` à l'entrée des sections (0.7s, easing doux)
- `float` sur éléments décoratifs (6s, léger -10px)
- Transitions `transition-smooth` sur hover cartes/boutons

## Ton visuel
Éditorial spa bien-être: textures douces, hiérarchie typographique forte (Lora titres), respiration généreuse, palette terre & nature. Éviter le générique tech/SaaS. Privilégier chaleur, artisanat, sérénité.

## Contraintes
- Page en français
- Coordonnées cliquables, pas de formulaire
- Liens thérapies = placeholders cliquables (vraies URLs plus tard)
- Pas de pages dédiées par thérapie, pas de RDV en ligne, pas de témoignages

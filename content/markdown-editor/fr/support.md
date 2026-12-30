# Aide et documentation — Native Markdown for Jira

**Contact :** support@origami-labs.fr. Nous répondons en français ou en anglais, en général sous
2 jours ouvrés. Indiquez l'adresse de votre site (`xxx.atlassian.net`), la clé du ticket et une capture
d'écran.

Cette page garde les noms anglais des boutons de l'app.

## Pour commencer

1. Ouvrez un ticket.
2. Cliquez sur **•••** (en haut à droite), puis sur **Edit in Markdown** pour modifier la description, ou
   sur **Copy as Markdown** pour copier le ticket.
3. Dans l'éditeur, écrivez en Markdown à gauche. L'aperçu est à droite. **Save** (ou `Ctrl/⌘ + Entrée`)
   enregistre le vrai champ Description du ticket.

## Menu d'insertion

Tapez `/` en début de ligne ou après un espace pour ouvrir le menu d'insertion, comme dans l'éditeur de
Jira : mention, statut, date, emoji, titre, listes, liste de tâches, bloc de code, citation, panneaux
d'information et d'avertissement, tableau, séparateur. Continuez à taper pour filtrer (`/sta` → Status),
puis appuyez sur Entrée pour insérer. Le menu écrit le Markdown à votre place : pas besoin d'apprendre la
syntaxe ci-dessous.

## Ce que vous pouvez écrire

| Markdown | Dans Jira |
|---|---|
| `## Titre` | Titre |
| `**gras**`, `_italique_`, `~~barré~~`, `` `code` `` | Mise en forme du texte |
| `[texte](https://…)` | Lien |
| `https://…` tapé tel quel | Lien intelligent |
| `- élément`, `1. élément` (décalez pour imbriquer) | Listes |
| `- [ ] à faire` / `- [x] fait` | Liste de tâches |
| ```` ```js ```` … ```` ``` ```` | Bloc de code |
| `> citation` | Citation |
| `> [!NOTE]`, `[!TIP]`, `[!WARNING]`, `[!CAUTION]`, `[!IMPORTANT]` | Panneaux info, succès, avertissement, erreur, note |
| Tableaux `\| a \| b \|` | Tableau |
| `---` | Séparateur |
| `![alt](https://…/image.png)` | Image externe |
| `@` puis choisissez une personne → `@[Marie Dupont]` | Mention |
| `:status[EN REVUE]{color=yellow}` (couleurs : neutral, purple, blue, red, yellow, green) | Statut |
| `:date[2026-12-24]` | Date |
| `:rocket:` (tapez `:` pour chercher) | Emoji |

## Mentions

Tapez `@` et choisissez une personne dans les suggestions : l'éditeur écrit `@[Son nom]`. Vous pouvez
copier, déplacer ou supprimer une mention comme du texte normal. Un nom tapé à la main que l'app ne peut
pas associer à une personne bloque l'enregistrement : une mention ne devient donc jamais du simple texte
sans que vous le sachiez.

## Pastilles grises

Certains éléments de Jira n'ont pas d'équivalent en Markdown : images jointes, blocs dépliables, tableaux
avec cellules fusionnées ou colorées, texte souligné ou coloré, emojis personnalisés. Ils apparaissent
sous forme de **pastilles grises** et sont enregistrés tels quels. Vous pouvez déplacer une pastille ou la
supprimer avec un retour arrière, mais pas modifier son contenu. Pour cela, utilisez l'éditeur normal de
Jira.

## Questions fréquentes

**Mon contenu change-t-il si j'ouvre et j'enregistre sans rien modifier ?**
Non. Vous retrouvez exactement la même description.

**Quelqu'un a modifié le ticket pendant que j'écrivais.**
L'app n'écrase pas sa modification. Copiez votre texte, cliquez sur **Reload**, puis refaites votre
modification.

**Je ne vois pas « Edit in Markdown ».**
Ce bouton apparaît seulement si vous pouvez modifier le ticket. **Copy as Markdown** est disponible pour
toutes les personnes qui peuvent le voir.

**L'éditeur est en lecture seule, avec un bandeau jaune.**
La licence de l'app est inactive sur votre site, ou un administrateur ne vous a pas donné accès. Contactez
un administrateur Jira.

**La copie indique que le presse-papiers est bloqué.**
Certains navigateurs le bloquent dans les fenêtres de Jira. Le Markdown est alors sélectionné pour vous :
appuyez sur `Ctrl+C` (`⌘C` sur Mac).

**Puis-je modifier les commentaires en Markdown ?**
Pas encore. C'est prévu.

**Comment annuler un enregistrement ?**
Ouvrez l'historique du ticket : Jira conserve chaque modification de la description.

# Aide et documentation — Native Markdown Editor for Confluence

**Contact :** support@origami-labs.fr. Nous répondons en français ou en anglais, en général sous
2 jours ouvrés. Indiquez l'adresse de votre site (`xxx.atlassian.net`), un lien vers la page et une
capture d'écran.

Cette page garde les noms anglais des boutons de l'app.

## Pour commencer

1. Ouvrez une page ou un article de blog.
2. Cliquez sur **•••** (en haut à droite), puis sur **Edit in Markdown** pour modifier la page, ou sur
   **Copy as Markdown** pour la copier.
3. Dans l'éditeur, écrivez en Markdown à gauche. L'aperçu, avec les diagrammes Mermaid, est à droite.
   **Publish** enregistre la vraie page Confluence, comme nouvelle version.

Il n'y a pas de macro : la page reste une page Confluence normale, que tout le monde peut lire et
modifier sans l'app.

## Menu d'insertion

Tapez `/` en début de ligne ou après un espace pour ouvrir le menu d'insertion : mention, statut, date,
emoji, titre, listes, liste de tâches, bloc de code, citation, panneaux, tableau, séparateur et diagramme
Mermaid. Continuez à taper pour filtrer, puis appuyez sur Entrée pour insérer. Le menu écrit le Markdown
à votre place : pas besoin d'apprendre la syntaxe ci-dessous.

## Ce que vous pouvez écrire

| Markdown | Dans Confluence |
|---|---|
| `## Titre` | Titre |
| `**gras**`, `_italique_`, `~~barré~~`, `` `code` `` | Mise en forme du texte |
| `[texte](https://…)` | Lien |
| `- élément`, `1. élément` (décalez pour imbriquer) | Listes |
| `- [ ] à faire` / `- [x] fait` | Liste de tâches |
| ```` ```js ```` … ```` ``` ```` | Bloc de code |
| `> citation` | Citation |
| `> [!NOTE]`, `[!TIP]`, `[!WARNING]`, `[!CAUTION]`, `[!IMPORTANT]` | Panneaux info, succès, avertissement, erreur, note |
| Tableaux `\| a \| b \|` | Tableau |
| `---` | Séparateur |
| `@` puis choisissez une personne → `@[Marie Dupont]` | Mention |
| `:status[EN REVUE]{color=yellow}` | Statut |
| `:date[2026-12-24]` | Date |
| `:rocket:` | Emoji |
| ```` ```mermaid ```` … ```` ``` ```` | Diagramme Mermaid |

## Mises en page et blocs dépliables

Les mises en page (colonnes) et les blocs dépliables apparaissent sous forme de repères bleus, comme
`▦ Column 2` ou `▸ Details` … `▸ End of expand`. Le texte entre les repères est du Markdown normal, que
vous pouvez modifier. Si vous supprimez un repère de fin, le bloc se ferme avant la mise en page suivante
ou à la fin de la page. Si vous supprimez un repère de début, le texte reste. Rien n'est perdu.

## Images et texte collé

Collez une capture d'écran ou déposez une image dans l'éditeur : elle est jointe à la page, affichée comme
une pastille grise, puis publiée comme une image Confluence normale. Le texte collé depuis Google Docs,
Word ou une page web est converti en Markdown.

## Pastilles grises

Certains éléments de Confluence n'ont pas d'équivalent en Markdown : macros (table des matières, tickets
Jira, extraits…), images, tableaux avec cellules fusionnées, commentaires en ligne, paragraphes centrés
et décisions. Ils apparaissent sous forme de **pastilles grises** et sont publiés tels quels. Vous pouvez
déplacer une pastille ou la supprimer avec un retour arrière, mais pas modifier son contenu. Pour cela,
utilisez l'éditeur normal de Confluence.

## Diagrammes Mermaid

Écrivez un bloc ` ```mermaid ` : l'éditeur le dessine dans l'aperçu. Sur la page publiée, Confluence
affiche le bloc comme du code, et les lecteurs cliquent sur **Diagrams** sous le titre de la page pour voir
tous ses diagrammes dessinés.

## Questions fréquentes

**Quelqu'un a publié la page pendant que je la modifiais.**
L'app relit la page avant de publier et n'écrase pas cette version. Copiez votre texte, cliquez sur
**Reload**, puis refaites votre modification.

**Je ne vois pas « Edit in Markdown ».**
Ce bouton apparaît seulement si vous pouvez modifier la page. **Copy as Markdown** est disponible pour
toutes les personnes qui peuvent la voir.

**L'éditeur est en lecture seule, avec un bandeau jaune.**
La licence de l'app est inactive sur votre site, ou un administrateur ne vous a pas donné accès. Contactez
un administrateur Confluence.

**La copie indique que le presse-papiers est bloqué.**
Certains navigateurs le bloquent dans les fenêtres de Confluence. Le Markdown est alors sélectionné pour
vous : appuyez sur `Ctrl+C` (`⌘C` sur Mac).

**Comment annuler une publication ?**
Ouvrez l'historique de la page : Confluence conserve toutes les versions.

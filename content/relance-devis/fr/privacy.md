# Politique de confidentialité — Relance Devis

_Dernière mise à jour : 24 décembre 2026_

Cette politique explique comment **Relance Devis** (l'« App »), publiée par **Origami Labs**
(« nous »), traite les données. Questions : **support@origami-labs.fr**.

## En résumé

L'App suit les devis (commandes provisoires) d'une boutique Shopify et demande à Shopify d'envoyer
des relances pour ceux qui ne sont pas payés. Elle garde les numéros, montants et dates des devis.
Elle ne demande jamais à Shopify le nom, l'e-mail, le téléphone ni l'adresse de vos clients. Nous ne
vendons pas les données et ne les utilisons pas pour la publicité.

## Ce que l'App consulte

L'App demande deux autorisations Shopify :

- `write_draft_orders`, pour lire vos devis et demander à Shopify de les renvoyer ;
- `read_orders`, pour savoir si un devis a été payé, et pour quel montant.

Shopify envoie lui-même les relances, à l'adresse enregistrée sur la commande provisoire. L'App ne
voit pas cette adresse.

## Ce que l'App enregistre

| Données | Pourquoi |
|---|---|
| Adresse de la boutique (`xxx.myshopify.com`) et clés d'accès fournies par Shopify | Se connecter à votre boutique |
| Vos réglages : langue, délais, objets et messages des relances, pause | Envoyer vos relances |
| Pour chaque devis envoyé : identifiant Shopify, numéro, montant, devise, statut, dates, identifiant de la commande liée et montant payé | Savoir quand relancer, quand s'arrêter, et afficher le tableau de bord |
| Pour chaque relance : date, résultat et éventuel message d'erreur de Shopify | Ne jamais envoyer deux fois la même relance |

Ces informations peuvent être rattachées à un de vos clients grâce à vos propres données Shopify.
Nous les traitons donc comme des données personnelles. N'écrivez pas d'informations personnelles sur
un client dans vos modèles de relance : ils servent pour tous vos devis.

## Où sont les données

Les données sont hébergées par Amazon Web Services (AWS) dans la région de Paris, en France. Elles
sont chiffrées pendant le stockage et les échanges. Les pages de l'App passent par le réseau mondial
d'AWS (CloudFront) : une requête peut donc transiter par un serveur proche de vous.

## Combien de temps

- **Devis :** un an après leur dernière mise à jour par l'App. Les devis non payés sont suivis
  jusqu'à leur paiement ou leur suppression dans Shopify.
- **Clés d'accès :** supprimées quand vous désinstallez l'App.
- **Toutes les autres données de la boutique :** supprimées quand Shopify nous le demande,
  normalement 48 heures après la désinstallation.
- **Journaux techniques**, qui peuvent contenir l'adresse de la boutique : 30 jours.
- **Sauvegardes :** jusqu'à 35 jours après la suppression.

Quand Shopify nous transmet une demande de suppression des données d'un client, nous supprimons les
devis liés aux commandes indiquées.

## Qui a accès aux données

Seulement Origami Labs, AWS en tant qu'hébergeur, et Shopify, qui fournit la plateforme et envoie les
e-mails. Shopify applique sa propre politique : https://www.shopify.com/fr/legal/confidentialite

## Cookies et suivi

L'App n'utilise ni publicité, ni mesure d'audience, ni suivi. Shopify peut utiliser des cookies dans
son admin.

## Notre rôle et vos droits

Pour les données de vos clients, vous êtes responsable du traitement et nous sommes votre
sous-traitant, dans les conditions prévues par nos
[conditions d'utilisation](/relance-devis/fr/terms/). Pour votre compte, les demandes d'aide et la
sécurité de l'App, nous sommes responsables du traitement.

Vous pouvez demander à consulter, corriger ou supprimer vos données à support@origami-labs.fr. Si vous
êtes client d'une boutique qui utilise l'App, contactez d'abord cette boutique : nous l'aiderons à
vous répondre. Vous pouvez aussi adresser une réclamation à la CNIL : https://www.cnil.fr

## Demandes d'aide

Quand vous nous écrivez, nous utilisons votre message pour vous répondre et le supprimons quand il
n'est plus utile.

## Modifications

Si le traitement des données change, nous mettrons à jour cette page et sa date avant de publier ce
changement.

## Contact

Origami Labs — support@origami-labs.fr

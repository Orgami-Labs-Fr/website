# Aide et documentation — Quotami

**Contact :** support@origami-labs.fr. Nous répondons en français ou en anglais, en général sous
2 jours ouvrés. Indiquez le domaine de votre boutique (`xxx.myshopify.com`), le numéro de la
commande provisoire et une capture d'écran. N'envoyez pas de données personnelles de vos clients.

## Pour commencer

1. Ouvrez **Quotami** dans votre admin Shopify. Les relances sont en pause à l'installation.
2. Relisez les trois messages dans les **Réglages** et adaptez-les à votre ton.
3. Revenez au tableau de bord et cliquez sur **Activer les relances**.

Un devis est une commande provisoire Shopify. L'application le suit dès que vous avez envoyé
sa facture au client depuis Shopify.

## Quand partent les relances

Par défaut, les relances partent 3, 7 et 14 jours après l'envoi du devis. Vous pouvez modifier
chaque délai, objet et message. L'application vérifie vos devis toutes les heures.

- Les relances s'arrêtent quand le devis est payé, supprimé ou exclu.
- Deux e-mails sur un même devis sont toujours espacés d'au moins 24 heures, y compris ceux que
  vous envoyez à la main.
- Une relance en retard de plus de 48 heures est ignorée. Activer les relances n'envoie donc pas
  un e-mail à tous vos anciens devis.

Dans vos messages, `{quote}` est remplacé par le numéro du devis et `{total}` par son montant.
Shopify ajoute le lien de paiement.

## Questions fréquentes

**Un client n'a pas reçu la relance.**
Shopify envoie les e-mails et n'indique pas à l'application s'ils sont arrivés. Vérifiez que la
commande provisoire contient une adresse e-mail et demandez au client de regarder dans ses spams.
Shopify freine aussi les e-mails des boutiques créées il y a moins de 3 jours.

**Que veut dire « Non confirmée » ?**
Shopify n'a pas répondu clairement au moment de l'envoi. L'application ne renvoie jamais cette
relance, pour éviter un doublon.

**Que veut dire « Refusée par Shopify » ?**
Shopify n'a pas accepté l'e-mail, le plus souvent parce que la commande provisoire n'a pas
d'adresse e-mail.

**L'e-mail affiche un autre nom, ou un texte dans une autre langue.**
Les relances utilisent l'e-mail de facture des commandes provisoires de Shopify, au nom de votre
boutique. L'application n'écrit que l'objet et le message. Le nom se change dans
**Paramètres > Général** et le reste de l'e-mail dans **Paramètres > Notifications**, dans votre
admin Shopify.

**Comment arrêter les relances d'un seul devis ?**
Cliquez sur **Exclure** à côté du devis, dans le tableau de bord. **Mettre en pause** les arrête
toutes.

**Comment résilier ?**
Désinstallez l'application depuis votre admin Shopify. L'abonnement prend fin en même temps.

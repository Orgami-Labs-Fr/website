# Aide et documentation — Relance Devis

**Contact :** support@origami-labs.fr. Nous répondons en français ou en anglais, en général sous
2 jours ouvrés. Indiquez l'adresse de votre boutique (`xxx.myshopify.com`), le numéro du devis
(`#D12`) et joignez une capture d'écran, sans les données personnelles de vos clients.

## Premiers pas

1. Ouvrez **Relance Devis** dans l'admin Shopify. Les relances sont en pause à l'installation.
2. Dans **Réglages**, vérifiez le délai, l'objet et le message de chaque relance.
3. Sur le tableau de bord, cliquez sur **Activer les relances**.
4. Envoyez vos devis comme d'habitude : ouvrez une commande provisoire dans Shopify et envoyez sa
   facture. Le devis apparaît dans l'app dans l'heure.

## Quand partent les relances

Par défaut, les relances partent 3, 7 et 14 jours après le premier envoi du devis. Vous pouvez
choisir des délais de 1 à 365 jours.

- L'app vérifie vos devis toutes les heures : une relance peut donc partir jusqu'à une heure
  environ après l'échéance.
- Le statut du devis est vérifié juste avant chaque e-mail. Les relances s'arrêtent quand le devis
  est payé ou supprimé.
- Au moins 24 heures séparent deux e-mails pour un même devis, y compris ceux que vous envoyez
  vous-même.
- Une relance en retard de plus de 48 heures est ignorée. Vos anciens devis ne reçoivent donc pas
  tous un e-mail quand vous installez l'app ou réactivez les relances.
- Si plusieurs relances sont dues, seule la dernière part.

## Messages

Dans l'objet et le message, `{quote}` est remplacé par le numéro du devis et `{total}` par son
montant. Shopify envoie l'e-mail et ajoute le lien de paiement.

## Exclure un devis, tout mettre en pause

- **Exclure**, sur le tableau de bord, arrête les relances d'un devis. **Inclure** les reprend.
- **Mettre en pause** arrête toutes les relances de la boutique.

## Questions fréquentes

**Un client n'a pas reçu une relance.**
Demandez-lui de regarder dans ses spams, puis ouvrez la commande provisoire dans Shopify : son
historique montre les e-mails envoyés par Shopify. « Envoyé » ne garantit pas que l'e-mail est
arrivé dans la boîte de réception.

**Ma boutique est récente et les e-mails n'arrivent pas.**
Shopify peut ralentir les e-mails des boutiques créées il y a moins de 3 jours.

**Le tableau de bord affiche « Refusée par Shopify ».**
Shopify n'a pas accepté l'e-mail, le plus souvent parce que la commande provisoire n'a pas
d'adresse e-mail.

**Le tableau de bord affiche « Non confirmée ».**
Shopify n'a pas confirmé l'envoi. L'app ne réessaie pas cette relance, pour que votre client ne la
reçoive jamais deux fois.

**Comment arrêter mon abonnement ?**
Désinstallez l'app depuis l'admin Shopify. Shopify gère toute la facturation.

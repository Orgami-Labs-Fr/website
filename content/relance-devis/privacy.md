# Privacy Policy — Relance Devis

_Last updated: 24 December 2026_

This policy explains how **Relance Devis** (the "App"), published by **Origami Labs** ("we"),
handles data. Questions: **support@origami-labs.fr**.

## Summary

The App follows the quotes (draft orders) of a Shopify store and asks Shopify to send reminders
for those that are unpaid. It keeps quote numbers, amounts and dates. It never asks Shopify for
your customers' names, e-mail addresses, phone numbers or postal addresses. We do not sell data
or use it for advertising.

## What the App accesses

The App requests two Shopify permissions:

- `write_draft_orders`, to read your quotes and ask Shopify to send them again;
- `read_orders`, to know whether a quote was paid, and how much.

Shopify sends the reminders itself, to the address recorded on the draft order. The App does not
see that address.

## What the App stores

| Data | Why |
|---|---|
| Store address (`xxx.myshopify.com`) and the access keys given by Shopify | To connect to your store |
| Your settings: language, delays, subjects and messages of the reminders, pause | To send your reminders |
| For each quote sent: Shopify identifier, number, amount, currency, status, dates, linked order identifier and amount paid | To know when to send a reminder, when to stop, and to show the dashboard |
| For each reminder: date, result and any error message from Shopify | To never send the same reminder twice |

These details can relate to one of your customers through your own Shopify data, so we treat them
as personal data. Do not write personal details about a customer in your reminder templates: they
are used for all your quotes.

## Where data is stored

Data is stored by Amazon Web Services (AWS) in the Paris region, France. It is encrypted in
storage and in transit. Pages of the App are delivered through AWS's worldwide network
(CloudFront), so a request can pass through a server near you.

## How long data is kept

- **Quotes:** one year after the App last updates them. Unpaid quotes are followed until they are
  paid or deleted in Shopify.
- **Access keys:** deleted when you uninstall the App.
- **Everything else about your store:** deleted when Shopify asks us to, normally 48 hours after you
  uninstall the App.
- **Technical logs**, which can contain your store address: 30 days.
- **Backups:** up to 35 days after deletion.

When Shopify sends us a request to delete a customer's data, we delete the quotes linked to the
orders it lists.

## Who can access data

Only Origami Labs, AWS as our hosting provider, and Shopify, which provides the platform and sends
the e-mails. Shopify handles data under its own policy: https://www.shopify.com/legal/privacy

## Cookies and tracking

The App uses no advertising, analytics or tracking of its own. Shopify may use cookies in its admin.

## Our role and your rights

For the data of your customers, you are the data controller and we act as your processor, on the
terms set out in our [End User Terms](/relance-devis/terms/). For your account, support requests
and the security of the App, we are the data controller.

You can ask us to access, correct or delete your data at support@origami-labs.fr. If you are a
customer of a store that uses the App, please contact that store first: we will help it answer. If
you are in the EU/EEA, you can also complain to your data-protection authority, in France the
CNIL: https://www.cnil.fr

## Support requests

When you write to us, we use your message to answer you and delete it when it is no longer needed.

## Changes

If the App's data handling changes, we will update this page and the date above before releasing
that change.

## Contact

Origami Labs — support@origami-labs.fr

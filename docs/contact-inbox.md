# Contact form and SMS consent

The English and French Contact Us forms save each enquiry and its SMS choice together. Staff can read production enquiries in a private Microsoft List. Submitting the form does not send a text or subscribe the visitor to marketing.

Submitting also opens WhatsApp in a new tab, in a chat with the WadoTax number (`WHATSAPP` in `src/components/sections/hero/content.js`), with the whole enquiry already written (`src/lib/contact/whatsapp.mjs`). WhatsApp does not send it by itself: the visitor must press send. The form therefore works without the Microsoft List, but then an enquiry the visitor never sends is lost and the only record of SMS consent is the WhatsApp message. Connect the list before relying on SMS consent.

## Connect the production inbox

1. In WadoTax’s Microsoft 365 tenant, create a private SharePoint list. Give access to the staff who handle enquiries. Disable external sharing for the site, restrict exports and apply the organization’s retention and deletion policy.
2. Create the following columns using the exact internal names. On the built-in `Title` column, enable **Enforce unique values**. This indexes the submission identifier so a retry can confirm an earlier write.

   | Internal name                                                       | Column type                   |
   | ------------------------------------------------------------------- | ----------------------------- |
   | Title, FullName, Email, Service, ConsentVersion, SourcePage, Locale | Single line of text           |
   | Phone                                                               | Single line of text, optional |
   | Message, ConsentText                                                | Multiple lines of plain text  |
   | SmsConsent                                                          | Yes/No, default No            |
   | ReceivedAt                                                          | Date and time, including time |

3. Register a tenant-specific Microsoft Entra application, grant admin consent for the Microsoft Graph application permission `Lists.SelectedOperations.Selected` and assign that application the `write` role on this list. [Microsoft’s selected permissions guide](https://learn.microsoft.com/en-us/graph/permissions-selected-overview)
4. Set these server-only variables in the hosting environment’s secret settings. Rotate the application secret before expiry.

   | Variable              | Value                   |
   | --------------------- | ----------------------- |
   | CONTACT_TENANT_ID     | Entra tenant ID         |
   | CONTACT_CLIENT_ID     | Application (client) ID |
   | CONTACT_CLIENT_SECRET | Client secret value     |
   | CONTACT_SITE_ID       | Microsoft Graph site ID |
   | CONTACT_LIST_ID       | Microsoft Graph list ID |

5. In a private preview connected to the list, submit synthetic enquiries with and without consent. Confirm that the list contains the correct phone, choice, timestamp, wording, version, language and source page. Verify that only authorized staff can read it. The server uses Microsoft Graph to create the item. [Microsoft Graph list item creation](https://learn.microsoft.com/en-us/graph/api/listitem-create?view=graph-rest-1.0)

## Local verification

Run `npm run dev` and open [Contact Us](http://localhost:3000/contact-us) or [Nous joindre](http://localhost:3000/fr/contact-us). With all five settings absent, development saves synthetic test enquiries as AES-256-GCM files in the git-ignored `.contact-local/` directory. The development key is in that same directory. Keep it private to the local OS user and use synthetic data for testing. Production requires the Microsoft List. If the inbox cannot confirm storage, the server logs the submission identifier and the visitor still continues to WhatsApp.

Run `node --test scripts/contact.test.mjs` to check the two consent paths, phone validation, audit fields, encrypted local storage, retries and Microsoft Graph responses with a test double.

## Campaign review

The public opt-in URL for the application is `https://www.wadotax.ca/contact-us` once the changes are published. The unchecked box links to the English [Privacy Policy](https://www.wadotax.ca/privacy-policy) and [Terms of Service](https://www.wadotax.ca/terms-of-service). Use the published form URL when describing website consent in the Teams campaign. [Microsoft’s guidance for rejected SMS campaigns](https://learn.microsoft.com/en-us/troubleshoot/microsoftteams/phone-system/sms-calling-errors)

The server records the exact language and wording displayed. When that wording changes, update both languages and increment `consentVersion` in `src/lib/contact/consent.mjs`. Staff should check the recorded opt-in and any subsequent STOP or withdrawal before texting. A new enquiry with an unchecked box grants no SMS permission.

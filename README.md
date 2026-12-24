# email-card

Approval card script for Drew's email drafts. Loaded by chat cards via jsDelivr, pinned to a commit:

`https://cdn.jsdelivr.net/gh/ds-strategic/email-card@<commit>/card.js`

No data lives here; each email is passed in by the card itself.

v2: always Polished. The preview and both Copy buttons use the Polished builds (Gmail = table build with spacer rows; Outlook = Outlook-safe `<p>` build, no tables). No look choice; for plain text, paste as text (Ctrl+Shift+V / Cmd+Shift+V).

Fonts (v2.2): each build matches its app's default so the email reads as typed there. Gmail = Arial 14px; Outlook = Aptos 11pt, falling back to Calibri, then Arial. A font is always set explicitly, because older Outlook desktop falls back to Times New Roman when none is named.

Asks (v2.9): wrap a question or action item for the reader in `{{ }}`. The card marks it with a dark blue star (#0B3D91); the words stay in normal color, not bold. In a paragraph the question becomes its own paragraph with the star in front, like a bullet. In a list item or row it stays inline with the star at the end, because the number or bullet is already the marker. Text color only, no fill, because Gmail mobile strips fills; if color is lost the star still shows. Replaces the → arrow (v2.7).

Header (v2.8): every card opens with a strip showing who the email is to (`"who"`) and its subject. When a reply has more than one email, add `"n":[2,3]` to show "Email 2 of 3"; taps then reach chat as "Email 2 of 3 – who – subject: Gmail draft", so the right draft is used.

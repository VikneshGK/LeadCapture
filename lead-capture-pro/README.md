Hi,
   This is my submission for the MERN / Automation Developer screening assignment.
   I tried to build a simple lead capture page with form, list of leads, and webhook trigger.

## What I built
Form with all fields asked (Name, Email, Phone, Company, Message, Source dropdown)
Basic validation (required fields + phone should be numbers only)
Leads saved in JSON Server (db.json)
Leads shown in table below form (auto refresh after submit)
Added dark mode toggle
Added search box and source filter in table
Form clears after submit
Webhook sent after saving lead
## Tech I used
React 
CSS
JSON Server (mock database)
fetch (for save and load leads)
webhook.site (for webhook test)

## Webhook part
After submit → lead saved in JSON Server
Then webhook sent to webhook.site
I used cors-anywhere proxy because direct fetch from browser gives CORS error.

Thanks for this assignment.
I learned a lot.

Regards , 
Viknesh G K.
# Validators
Contains strict validation chains (using `express-validator`) for every endpoint payload.

### Why separate validators?
- Keeps routes clean.
- Ensures the Backend never trusts the Frontend.
- Checks lengths, formats (Email/Regex), and Enums before the Controller is ever invoked.

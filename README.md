  GNU nano 8.5                                                                                                                                                                                                                            README.md:wq                                                                                                                                                                                                                                       
# OrangeHRM Leave Apply `Cypress Automation`

This repository contains **Cypress automation** for the OrangeHRM demo site.
The automation covers **Login** and **Apply Leave** functionality.

---

## Features

- Login using valid credentials (`Admin/admin123`)
- Navigate to Leave → Apply Leave
- Select leave type, dates, and enter a comment
- Apply leave and verify success
- Generate **Mochawesome test reports** in HTML & JSON

---

## Project Structure

```
orangehrm-cypress/
├─ cypress/
│  ├─ e2e/
│  │  └─ apply_leave.cy.js
│  ├─ fixtures/
│  │  └─ users.json
│  ├─ support/
│  │  ├─ e2e.js
│  │  └─ commands.js
├─ cypress.config.js
├─ package.json
├─ package-lock.json
├─ README.md
└─ .gitignore
```

---

## Setup Instructions

1. Clone the repository:

```bash
git clone https://github.com/<your-username>/orangehrm-cypress.git
cd orangehrm-cypress
```

### Install Dependencies

```
npm install
```

### Open Cypress GUI

```
npx cypress open
or
npm run cypress:open
```

### Reporting 

```
npm run report:merge  # Merge Mochawesome JSON reports

npm run report:generate # Generate HTML report
```

## Notes

- Chrome browser is recommended for stable execution.
- If you are using Fish shell, ensure npm and node are correctly added to PATH.
- Avoid Firefox unless configured properly with compatible version.























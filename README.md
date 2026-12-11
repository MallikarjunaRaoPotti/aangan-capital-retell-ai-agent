
# Aangan Capital – AI Voice Agent

An AI-powered voice agent built using Retell AI to qualify customers interested in Loan Against Property (LAP).

## Features
- Automated customer conversations
- Customer identity and eligibility assessment
- Property and income verification
- Loan amount and tenure validation
- Loan transfer request detection and specialist routing
- Post-call data extraction
- Automated Google Sheets CRM integration

## Architecture

Retell AI Voice Agent → Google Apps Script Webhook → Google Sheets CRM

## Technology Stack
- Retell AI
- Google Apps Script
- Google Sheets
- JavaScript

## Repository Structure

```text
aangan-capital-retell-ai-agent/
├── prompts/
│   └── system-prompt.txt
├── integrations/
│   └── Code.gs
├── docs/
│   └── setup-guide.md
├── test-scenarios/
│   └── test-cases.md
└── README.md
```

## Testing
The agent was tested for eligible and ineligible customers, loan transfer requests, loan amount limits, tenure validation, and post-call data extraction.

## Security
Credentials and private webhook tokens are excluded from this repository.

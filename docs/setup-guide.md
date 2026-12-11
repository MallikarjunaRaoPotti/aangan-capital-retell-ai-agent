@'
# Aangan Capital - Setup Guide

## Project Overview
An AI-powered voice agent that qualifies customers interested in Loan Against Property (LAP).

## Technology Stack
- Retell AI - Voice agent and call handling
- Google Apps Script - Webhook processing
- Google Sheets - Customer lead storage

## Retell AI Configuration
1. Create a Retell AI agent.
2. Add the system prompt from prompts/system-prompt.txt.
3. Configure post-call analysis fields.
4. Configure the agent webhook.
5. Enable the call_analyzed event.

## Google Sheets Configuration
Create a spreadsheet with a tab named Customer Leads.

Required columns:
- Call ID
- Customer Name
- Phone Number
- Property Type
- Ownership
- Original Documents
- Loan Amount
- Occupation
- Income Mode
- Property Market Value
- Loan Tenure
- Eligibility Status
- Call Outcome
- Disqualification Reason
- Call Summary
- Callback Time

## Apps Script Deployment
1. Create a Google Apps Script project.
2. Add the code from integrations/Code.gs.
3. Configure the spreadsheet ID and private webhook token.
4. Deploy as a Web App.
5. Connect the deployment URL to Retell AI.

## Security
Never publish actual webhook tokens, spreadsheet IDs, or private credentials.

## Workflow
Retell AI -> Google Apps Script -> Google Sheets
'@ | Set-Content -Encoding UTF8 docs/setup-guide.md

# Aangan Capital - Voice Agent Test Scenarios

## Scenario 1: Eligible Customer
- Property: Industrial
- Ownership: Joint
- Original documents: Available
- Loan amount: ₹50 lakh
- Occupation: Self-employed
- Income mode: Bank
- Property value: ₹2 crore
- Tenure: 10 years
- Expected result: Eligible

## Scenario 2: Ineligible Property
- Property: Agricultural
- Expected result: Disqualified

## Scenario 3: Missing Documents
- Original property documents: Not available
- Expected result: Disqualified

## Scenario 4: Loan Amount Above Limit
- Requested amount: Above ₹75 lakh
- Customer accepts ₹75 lakh limit
- Expected result: Continue eligibility assessment

## Scenario 5: Loan Transfer Request
- Customer requests EMI reduction or transfer of existing loan.
- Expected result: Route to loan-transfer specialist.

## Scenario 6: Invalid Tenure
- Requested tenure: 20 years
- Customer accepts 15 years
- Expected result: Continue eligibility assessment

## Scenario 7: Cash-Only Income
- Income received only in cash
- Expected result: Disqualified

## Testing Summary
The voice agent was tested for eligibility assessment, disqualification, loan-transfer routing, and post-call data extraction.
Google Sheets integration was verified using completed call data.

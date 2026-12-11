
/**
 * Aangan Capital - Retell AI to Google Sheets CRM
 * Receives completed Retell calls and stores lead details.
 */

const CONFIG = {
  SPREADSHEET_ID: "YOUR_GOOGLE_SPREADSHEET_ID",
  SHEET_NAME: "Customer Leads",
  SECRET_TOKEN: "YOUR_PRIVATE_WEBHOOK_TOKEN"
};

/**
 * Receives Retell webhook requests.
 */
function doPost(e) {
  try {
    // Authenticate webhook
    const token = e?.parameter?.token || "";

    if (token !== CONFIG.SECRET_TOKEN) {
      throw new Error("Unauthorized request");
    }

    // Validate request body
    if (!e?.postData?.contents) {
      throw new Error("Empty webhook request");
    }

    const data = JSON.parse(e.postData.contents);

    // Process completed call analysis only
    if (data.event !== "call_analyzed") {
      return response("Event ignored");
    }

    const call = data.call || {};
    const analysis = call.call_analysis || {};
    const custom = analysis.custom_analysis_data || {};
    const variables = call.retell_llm_dynamic_variables || {};

    const callId = call.call_id || "";

    if (!callId) {
      throw new Error("Call ID is missing");
    }

    // Connect to Google Sheets
    const spreadsheet = SpreadsheetApp.openById(
      CONFIG.SPREADSHEET_ID
    );

    const sheet = spreadsheet.getSheetByName(
      CONFIG.SHEET_NAME
    );

    if (!sheet) {
      throw new Error("Customer Leads sheet not found");
    }

    // Prevent duplicate call entries
    const lastRow = sheet.getLastRow();

    if (lastRow > 1) {
      const existingIds = sheet
        .getRange(2, 1, lastRow - 1, 1)
        .getValues()
        .flat();

      if (existingIds.includes(callId)) {
        return response("Call already exists");
      }
    }

    // Prepare customer lead information
    const row = [
      callId,
      variables.customer_name || "",
      call.from_number || "",
      custom.property_type ?? "",
      custom.ownership_status ?? "",
      custom.original_documents_available ?? "",
      custom.requested_loan_amount ?? "",
      custom.occupation_type ?? "",
      custom.income_mode ?? "",
      custom.property_market_value ?? "",
      custom.loan_tenure_years ?? "",
      custom.eligibility_status ?? "",
      custom.call_outcome ?? "",
      custom.disqualification_reason ?? "",
      analysis.call_summary || "",
      custom.callback_time ?? ""
    ];

    // Save lead to Google Sheets
    sheet.appendRow(row);

    return response("Call saved successfully");

  } catch (error) {
    console.error(error);
    return response("Error: " + error.message);
  }
}

/**
 * Returns a text response.
 */
function response(message) {
  return ContentService
    .createTextOutput(message)
    .setMimeType(ContentService.MimeType.TEXT);
}

/**
 * Test Google Sheets connection.
 */
function testSheetConnection() {
  const sheet = SpreadsheetApp
    .openById(CONFIG.SPREADSHEET_ID)
    .getSheetByName(CONFIG.SHEET_NAME);

  if (!sheet) {
    throw new Error("Customer Leads tab not found");
  }

  Logger.log("Connected to: " + sheet.getName());
}
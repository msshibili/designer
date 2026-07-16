/**
 * Google Apps Script Webhook
 * 
 * Instructions:
 * 1. Create a Google Sheet.
 * 2. Rename the active sheet to "Hire Requests" (optional, code uses active sheet by default).
 * 3. Go to Extensions > Apps Script.
 * 4. Delete any code in the editor and paste this entire script.
 * 5. Click Save (disk icon).
 * 6. Click "Deploy" (top right) > "New deployment".
 * 7. Click Select Type (gear icon) > "Web app".
 * 8. Set settings:
 *    - Description: Portfolio Webhook
 *    - Execute as: Me (your email)
 *    - Who has access: Anyone (required so next.js server/actions can send requests anonymously)
 * 9. Click Deploy, authorize permissions, and copy the "Web app URL".
 * 10. Save the Web app URL in your environment variables:
 *     NEXT_PUBLIC_APPS_SCRIPT_URL = "https://script.google.com/macros/s/.../exec"
 */

function doPost(e) {
  try {
    // Parse the incoming JSON post body
    var requestData = JSON.parse(e.postData.contents);
    
    // Open active spreadsheet
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Check if sheet is empty to write headers
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Timestamp", 
        "Name", 
        "Company", 
        "Email", 
        "Phone", 
        "Country", 
        "Project Type", 
        "Budget", 
        "Deadline", 
        "Description", 
        "File URLs", 
        "Priority", 
        "Status"
      ]);
    }
    
    // Format timestamp
    var timestamp = new Date();
    
    // Prepare values to write
    var name = requestData.clientName || "";
    var company = requestData.company || "";
    var email = requestData.email || "";
    var phone = requestData.phone || "";
    var country = requestData.country || "";
    var projectType = requestData.projectType || "";
    var budget = requestData.budget || "";
    var deadline = requestData.deadline || "";
    var description = requestData.description || "";
    var fileUrlString = (requestData.fileUrls && requestData.fileUrls.length > 0) ? requestData.fileUrls.join(", ") : "";
    var priority = requestData.priority || "Medium";
    var status = requestData.status || "New";
    
    // Append row
    sheet.appendRow([
      timestamp,
      name,
      company,
      email,
      phone,
      country,
      projectType,
      budget,
      deadline,
      description,
      fileUrlString,
      priority,
      status
    ]);
    
    // Return standard success response
    return ContentService.createTextOutput(JSON.stringify({
      status: "success",
      message: "Row appended successfully."
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    // Return error log
    return ContentService.createTextOutput(JSON.stringify({
      status: "error",
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService.createTextOutput("AURA Webhook is operational. Please use HTTP POST to send data.");
}

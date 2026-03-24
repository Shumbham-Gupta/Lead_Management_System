
import { sheets } from "../config/google.js";

export const addLeadToSheet = async (lead) => {
  try {
    const res = await sheets.spreadsheets.values.append({
      spreadsheetId: process.env.SHEET_ID,
      range: "Sheet1!A1",
      valueInputOption: "RAW",
      requestBody: {
        values: [[
          lead.name,
          lead.email,
          lead.phone,
          lead.course,
          lead.college,
          lead.year,
          lead.status,
          new Date().toISOString(),
          ""
        ]]
      }
    });

    const updatedRange = res.data.updates.updatedRange;


    const rowNumber = updatedRange.match(/\d+/)[0];

    return rowNumber;

  } catch (err) {
    console.error("Sheets Error:", err);
    return null;
  }
};

export const updateSheetStatus = async (rowId, status) => {
  try {
    await sheets.spreadsheets.values.update({
      spreadsheetId: process.env.SHEET_ID,
      range: `Sheet1!G${rowId}`, // G column = Status
      valueInputOption: "RAW",
      requestBody: {
        values: [[status]]
      }
    });
  } catch (err) {
    console.error("Update Sheet Error:", err);
  }
};
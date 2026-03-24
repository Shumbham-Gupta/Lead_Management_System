import { pool } from "../config/db.js";
import { leadSchema } from "../validators/lead.validator.js";
import { addLeadToSheet } from "../services/sheets.service.js";
import { updateSheetStatus } from "../services/sheets.service.js";

export const createLead = async (req, res) => {
  const parsed = leadSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      message: parsed.error.errors[0].message
    });
  }

  const { name, email, phone, course, college, year } = parsed.data;

  try {
    const exists = await pool.query(
      "SELECT 1 FROM leads WHERE email=$1",
      [email]
    );

    if (exists.rows.length) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const result = await pool.query(
      `INSERT INTO leads(name,email,phone,course,college,year)
       VALUES($1,$2,$3,$4,$5,$6) RETURNING *`,
      [name, email, phone, course, college, year]
    );

    const lead = result.rows[0];

    const sheetRowId = await addLeadToSheet(lead);

    if (sheetRowId) {
      await pool.query(
        "UPDATE leads SET sheet_row_id=$1 WHERE id=$2",
        [sheetRowId, lead.id]
      );
    }

    res.json(lead);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const getLeads = async (req, res) => {
  const { search, course } = req.query;

  let query = "SELECT * FROM leads WHERE 1=1";
  let values = [];

  if (search) {
    values.push(`%${search}%`);
    query += ` AND (name ILIKE $${values.length} OR email ILIKE $${values.length})`;
  }

  if (course) {
    values.push(course);
    query += ` AND course=$${values.length}`;
  }

  const result = await pool.query(query, values);
  res.json(result.rows);
};
export const updateStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    const result = await pool.query(
      "UPDATE leads SET status=$1 WHERE id=$2 RETURNING *",
      [status, id]
    );

    const lead = result.rows[0];

    //  UPDATE GOOGLE SHEET
    if (lead.sheet_row_id) {
      await updateSheetStatus(lead.sheet_row_id, status);
    }

    res.json(lead);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Update failed" });
  }
};
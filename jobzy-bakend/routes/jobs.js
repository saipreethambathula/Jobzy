const express = require("express");
const router = express.Router();
const db = require("../db");
const { verifyUser, verifyAdmin } = require("../middleware/auth");

// ===================== GET ALL JOBS =====================
// Users & Admins can see jobs
router.get("/", verifyUser, (req, res) => {
  db.query("SELECT * FROM jobs ORDER BY createdAt DESC", (err, results) => {
    if (err) return res.status(500).json({ message: err });
    res.json(results);
  });
});

// ===================== GET SINGLE JOB =====================
// Users & Admins can see a specific job by ID
router.get("/:id", verifyUser, (req, res) => {
  const { id } = req.params;

  db.query("SELECT * FROM jobs WHERE id=?", [id], (err, results) => {
    if (err) return res.status(500).json({ message: err });
    if (results.length === 0)
      return res.status(404).json({ message: "Job not found" });
    res.json(results[0]);
  });
});

// ===================== ADD JOB (ADMIN ONLY) =====================
router.post("/add", verifyAdmin, (req, res) => {
  const {
    title,
    company_name,
    job_role,
    icon,
    description,
    long_description,
    skills,
    package: pkg,
    applyLink,
  } = req.body;

  if (!title || !company_name || !job_role || !description || !applyLink)
    return res.status(400).json({
      message:
        "Title, company name, job role, description, and applyLink are required",
    });

  db.query(
    `INSERT INTO jobs
     (title, company_name, job_role, icon, description, long_description, skills, package, applyLink)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      title,
      company_name,
      job_role,
      icon,
      description,
      long_description,
      skills,
      pkg,
      applyLink,
    ],
    (err, result) => {
      if (err) return res.status(500).json({ message: err });
      res.json({ message: "Job added successfully", jobId: result.insertId });
    }
  );
});

// ===================== EDIT JOB (ADMIN ONLY) =====================
router.put("/edit/:id", verifyAdmin, (req, res) => {
  const { id } = req.params;
  const {
    title,
    company_name,
    job_role,
    icon,
    description,
    long_description,
    skills,
    package: pkg,
    applyLink,
  } = req.body;

  db.query(
    `UPDATE jobs SET
      title=?,
      company_name=?,
      job_role=?,
      icon=?,
      description=?,
      long_description=?,
      skills=?,
      package=?,
      applyLink=?
     WHERE id=?`,
    [
      title,
      company_name,
      job_role,
      icon,
      description,
      long_description,
      skills,
      pkg,
      applyLink,
      id,
    ],
    (err, result) => {
      if (err) return res.status(500).json({ message: err });
      if (result.affectedRows === 0)
        return res.status(404).json({ message: "Job not found" });
      res.json({ message: "Job updated successfully" });
    }
  );
});

// ===================== DELETE JOB (ADMIN ONLY) =====================
router.delete("/delete/:id", verifyAdmin, (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM jobs WHERE id=?", [id], (err, result) => {
    if (err) return res.status(500).json({ message: err });
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Job not found" });
    res.json({ message: "Job deleted successfully" });
  });
});

module.exports = router;

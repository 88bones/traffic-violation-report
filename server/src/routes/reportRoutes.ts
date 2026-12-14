import express from "express";
import {
  createReport,
  getReports,
  getReport,
  deleteReport,
  updateReport,
  patchFineStatus,
  patchReportStatus,
  checkDuplicatePlate,
  getAllFlaggedPlate,
  getAllReports,
} from "../controllers/reportController.js";
import upload from "./../middleware/upload.js";
import authMiddleware from "./../middleware/authMiddleware.js";
import { getNearbyReports } from "../controllers/nearbyReports.js";

const router = express.Router();

router.post("/", authMiddleware, upload.single("image"), createReport);

router.get("/all", authMiddleware, getAllReports);
router.get("/flagged", authMiddleware, getAllFlaggedPlate);

router.get("/", authMiddleware, getReports);

router.get("/:reportId", authMiddleware, getReport);
router.delete("/:reportId", authMiddleware, deleteReport);
router.patch("/:reportId", authMiddleware, patchReportStatus);
router.put("/:reportId", authMiddleware, upload.single("image"), updateReport);
router.get("/nearby", authMiddleware, getNearbyReports);
router.get("/plate/:number_plate", authMiddleware, checkDuplicatePlate);
router.patch("/:reportId/fine", authMiddleware, patchFineStatus);

export default router;

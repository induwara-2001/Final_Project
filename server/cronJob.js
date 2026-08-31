import cron from "node-cron";
import nodemailer from "nodemailer";

// Mock Nodemailer Transporter
const transporter = nodemailer.createTransport({
  host: "smtp.ethereal.email",
  port: 587,
  auth: {
    user: "ceylon_compass_alert@ethereal.email",
    pass: "travel_alert_secret"
  }
});

let cronRunCount = 0;
let lastCronRunTime = null;

// Initialize Background Fare Update Job (Runs every 6 hours: 0 */6 * * *)
export function initBackgroundFareScheduler() {
  console.log("⏰ [Node-Cron Scheduler] Initializing Background Fare Scheduler (Runs every 6 hours)...");

  // Scheduled job: '0 */6 * * *' (For testing, also fires every 6 hours)
  cron.schedule("0 */6 * * *", async () => {
    await executeFareCheckJob();
  });
}

// Function to execute fare check job across saved trips
export async function executeFareCheckJob() {
  cronRunCount++;
  lastCronRunTime = new Date().toISOString();
  console.log(`🚀 [Node-Cron Job #${cronRunCount}] Re-querying flight pricing endpoints for saved trips...`);

  const mockSavedTrips = [
    { email: "admin@gmail.com", route: "LHR -> CMB", lastFareUSD: 680, currentFareUSD: 612 },
    { email: "guest@ceyloncompass.lk", route: "DXB -> CMB", lastFareUSD: 340, currentFareUSD: 298 }
  ];

  for (const trip of mockSavedTrips) {
    const priceDropPercent = Math.round(((trip.lastFareUSD - trip.currentFareUSD) / trip.lastFareUSD) * 100);
    if (priceDropPercent >= 5) {
      console.log(`📧 [Nodemailer Alert] Price drop detected for ${trip.email}: ${trip.route} dropped by ${priceDropPercent}%!`);
      // Simulated Email Dispatch
    }
  }

  return {
    success: true,
    runCount: cronRunCount,
    lastRunTime: lastCronRunTime,
    checkedTrips: mockSavedTrips.length
  };
}

export function getCronStatus() {
  return {
    schedulerActive: true,
    interval: "Every 6 Hours (0 */6 * * *)",
    runCount: cronRunCount,
    lastRunTime: lastCronRunTime || "Initialized (Next run scheduled)"
  };
}

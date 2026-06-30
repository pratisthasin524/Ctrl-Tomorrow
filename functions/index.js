const functions = require("firebase-functions");
const admin = require("firebase-admin");
admin.initializeApp();

exports.backgroundRiskAudit = functions.pubsub.schedule("every 15 minutes").onRun(async (context) => {
  const db = admin.firestore();
  const projects = await db.collection("active_projects").where("status", "==", "normal").get();

  const promises = projects.docs.map(async (doc) => {
    const data = doc.data();
    // Logic: Increase risk if current time > last activity + threshold
    const lastUpdate = data.last_update.toDate();
    const now = new Date();
    const diff = (now - lastUpdate) / 1000 / 60; // mins

    if (diff > 30) {
      let newRisk = Math.min(1.0, data.current_risk_score + 0.05);
      let status = newRisk > 0.6 ? "warning" : "normal";
      return doc.ref.update({
        current_risk_score: newRisk,
        status: status,
        last_update: admin.firestore.FieldValue.serverTimestamp()
      });
    }
    return null;
  });

  return Promise.all(promises);
});

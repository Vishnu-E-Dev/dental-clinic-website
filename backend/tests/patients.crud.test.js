import test, { describe } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { connectDatabase, disconnectDatabase } from "../src/config/database.js";
import { createApp } from "../src/app.js";
import { Patient } from "../src/models/patient.model.js";
import * as patientService from "../src/services/patient.service.js";

const stamp = Date.now();
const emailA = `crud-a-${stamp}@example.invalid`;
const emailB = `crud-b-${stamp}@example.invalid`;
const phoneA = `98${String(stamp).slice(-8)}`;
const phoneB = `97${String(stamp).slice(-8)}`;

describe("patient persistence", { concurrency: false }, () => {
test("patient service CRUD, duplicate detection, archive, restore, delete", async (t) => {
  await connectDatabase();
  let created;

  t.after(async () => {
    await Patient.deleteMany({
      email: { $in: [emailA, emailB] },
    });
    await disconnectDatabase();
  });

  created = await patientService.createPatient({
    fullName: "CRUD Test Patient",
    phoneCountryCode: "+91",
    phone: phoneA,
    email: emailA,
    patientType: "new",
    administrativeNotes: "Created by automated test",
  });

  assert.ok(created.id);
  assert.match(created.patientId, /^PT-\d+$/);
  assert.equal(created.fullName, "CRUD Test Patient");
  assert.equal(created.archived, false);
  assert.equal(created.stats.total, 0);
  assert.ok(created.activity.length >= 1);

  await assert.rejects(
    () =>
      patientService.createPatient({
        fullName: "Duplicate Phone",
        phoneCountryCode: "+91",
        phone: phoneA,
        email: emailB,
        patientType: "new",
      }),
    (err) => err.statusCode === 409,
  );

  const listed = await patientService.listPatients({
    search: created.patientId,
    patientType: "all",
    appointmentFilter: "all",
    registeredFrom: "",
    registeredTo: "",
    includeArchived: "false",
    sort: "registered-desc",
    page: 1,
    pageSize: 10,
  });
  assert.ok(listed.items.some((row) => row.id === created.id));
  assert.ok(listed.meta.total >= 1);

  const stats = await patientService.getPatientStats();
  assert.ok(stats.total >= 1);

  const updated = await patientService.updatePatient(created.id, {
    fullName: "CRUD Test Patient Updated",
    administrativeNotes: "Notes changed",
  });
  assert.equal(updated.fullName, "CRUD Test Patient Updated");
  assert.equal(updated.administrativeNotes, "Notes changed");

  const archived = await patientService.archivePatient(created.id);
  assert.equal(archived.archived, true);

  const hidden = await patientService.listPatients({
    search: created.patientId,
    patientType: "all",
    appointmentFilter: "all",
    registeredFrom: "",
    registeredTo: "",
    includeArchived: "false",
    sort: "name-asc",
    page: 1,
    pageSize: 10,
  });
  assert.equal(
    hidden.items.some((row) => row.id === created.id),
    false,
  );

  const restored = await patientService.restorePatient(created.id);
  assert.equal(restored.archived, false);

  const removed = await patientService.deletePatient(created.id);
  assert.equal(removed.deleted, true);

  await assert.rejects(
    () => patientService.getPatientById(created.id),
    (err) => err.statusCode === 404,
  );
});

test("patient HTTP APIs accept valid admin JWT", async (t) => {
  const email = process.env.DEV_ADMIN_EMAIL?.trim();
  const password = process.env.DEV_ADMIN_PASSWORD;
  if (!email || !password) {
    t.skip("DEV_ADMIN_EMAIL / DEV_ADMIN_PASSWORD not set");
    return;
  }

  await connectDatabase();
  const app = createApp();
  const uniqueEmail = `http-${Date.now()}@example.invalid`;
  const uniquePhone = `96${String(Date.now()).slice(-8)}`;
  let patientId;

  t.after(async () => {
    if (patientId) await Patient.deleteOne({ _id: patientId });
    await Patient.deleteMany({ email: uniqueEmail });
    await disconnectDatabase();
  });

  const login = await request(app).post("/api/auth/login").send({
    email,
    password,
    rememberMe: false,
  });
  assert.equal(login.status, 200, login.body.message || "login failed");
  const token = login.body.data.accessToken;
  assert.ok(token);

  const createRes = await request(app)
    .post("/api/patients")
    .set("Authorization", `Bearer ${token}`)
    .send({
      fullName: "HTTP Patient",
      phoneCountryCode: "+91",
      phone: uniquePhone,
      email: uniqueEmail,
      patientType: "existing",
      administrativeNotes: "",
    });
  assert.equal(createRes.status, 201, createRes.body.message);
  patientId = createRes.body.data.id;
  assert.match(createRes.body.data.patientId, /^PT-\d+$/);

  const listRes = await request(app)
    .get("/api/patients?search=HTTP+Patient&pageSize=10")
    .set("Authorization", `Bearer ${token}`);
  assert.equal(listRes.status, 200);
  assert.equal(listRes.body.success, true);
  assert.ok(Array.isArray(listRes.body.data));

  const statsRes = await request(app)
    .get("/api/patients/stats")
    .set("Authorization", `Bearer ${token}`);
  assert.equal(statsRes.status, 200);

  const dup = await request(app)
    .post("/api/patients")
    .set("Authorization", `Bearer ${token}`)
    .send({
      fullName: "HTTP Patient 2",
      phoneCountryCode: "+91",
      phone: uniquePhone,
      email: `other-${uniqueEmail}`,
      patientType: "new",
    });
  assert.equal(dup.status, 409);
});
});

import test from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { createApp } from "../src/app.js";

const app = createApp();

test("GET /api/patients requires authentication", async () => {
  const res = await request(app).get("/api/patients");
  assert.equal(res.status, 401);
  assert.equal(res.body.success, false);
});

test("POST /api/patients requires authentication", async () => {
  const res = await request(app)
    .post("/api/patients")
    .send({ fullName: "Test" });
  assert.equal(res.status, 401);
  assert.equal(res.body.success, false);
});

test("PATCH /api/patients/:id/archive requires authentication", async () => {
  const res = await request(app).patch(
    "/api/patients/000000000000000000000000/archive",
  );
  assert.equal(res.status, 401);
});

test("DELETE /api/patients/:id requires authentication", async () => {
  const res = await request(app).delete(
    "/api/patients/000000000000000000000000",
  );
  assert.equal(res.status, 401);
});

test("invalid bearer token is rejected", async () => {
  const res = await request(app)
    .get("/api/patients")
    .set("Authorization", "Bearer not-a-real-token");
  assert.equal(res.status, 401);
});
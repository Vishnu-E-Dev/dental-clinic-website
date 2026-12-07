import test from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { createApp } from "../src/app.js";

test("GET /api/health responds", async () => {
  const app = createApp();
  const res = await request(app).get("/api/health");
  assert.equal(res.status, 200);
  assert.equal(res.body.success, true);
  assert.ok(res.body.data);
  assert.ok(res.body.data.cloudinary);
  assert.equal(typeof res.body.data.cloudinary.configured, "boolean");
  assert.equal(typeof res.body.data.cloudinary.ok, "boolean");
});

test("GET /api/health/cloudinary responds", async () => {
  const app = createApp();
  const res = await request(app).get("/api/health/cloudinary");
  assert.ok(res.body.data || res.body.errors);
  if (res.body.success) {
    assert.equal(res.status, 200);
    assert.equal(res.body.data.ok, true);
    assert.ok(res.body.data.cloudName);
  } else {
    assert.equal(res.status, 503);
  }
});
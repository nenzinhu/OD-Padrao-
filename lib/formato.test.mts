import test from "node:test";
import assert from "node:assert/strict";
import { dataBR, formatarKm, formatarViatura } from "./formato.ts";

test("formatarKm: ponto único é decimal", () => {
  assert.equal(formatarKm("12.500", false), "12,500");
  assert.equal(formatarKm("12.500", true), "12,500");
  assert.equal(formatarKm("0.100", true), "0,100");
  assert.equal(formatarKm("12.345", true), "12,345");
});

test("formatarKm: vírgula é decimal e ponto é milhar quando ambos existem", () => {
  // 1.234,5 = 1234,5 km, acima do teto de 99,000
  assert.equal(formatarKm("1.234,5", false), "99,000");
  assert.equal(formatarKm("1.234,5", true), "99,000");
});

test("formatarKm: teto de 99,000", () => {
  assert.equal(formatarKm("99,5", false), "99,000");
  assert.equal(formatarKm("99,999", true), "99,000");
  assert.equal(formatarKm("99,000", true), "99,000");
  assert.equal(formatarKm("100", true), "99,000");
  assert.equal(formatarKm("12345", true), "99,000");
});

test("formatarKm: casos anteriores continuam válidos", () => {
  assert.equal(formatarKm("", false), "");
  assert.equal(formatarKm("0,100", true), "0,100");
  assert.equal(formatarKm("12,5", false), "12,5");
  assert.equal(formatarKm("12,5", true), "12,500");
  assert.equal(formatarKm("12abc,5", true), "12,500");
  assert.equal(formatarKm(".5", true), "0,500");
});

test("formatarViatura: sempre PM-", () => {
  assert.equal(formatarViatura("1234"), "PM-1234");
  assert.equal(formatarViatura("pm-1234"), "PM-1234");
  assert.equal(formatarViatura(" 1234 "), "PM-1234");
  assert.equal(formatarViatura(""), "");
});

test("dataBR", () => {
  assert.equal(dataBR("2026-12-14"), "14/12/2026");
  assert.equal(dataBR(""), "");
  assert.equal(dataBR("inválida"), "inválida");
});
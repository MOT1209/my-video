import { describe, expect, test } from "bun:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ProgressBar } from "./ProgressBar";

const render = (progress: number) =>
  renderToStaticMarkup(<ProgressBar progress={progress} />);

describe("ProgressBar", () => {
  test("يعرض القيمة كنسبة مئوية داخل نطاق progressbar", () => {
    const html = render(0.42);
    expect(html).toContain('role="progressbar"');
    expect(html).toContain('aria-valuemin="0"');
    expect(html).toContain('aria-valuemax="100"');
    expect(html).toContain('aria-valuenow="42"');
    expect(html).toContain("width:42%");
  });

  test("يقيّد القيم خارج النطاق 0-1", () => {
    expect(render(1.5)).toContain('aria-valuenow="100"');
    expect(render(1.5)).toContain("width:100%");
    expect(render(-0.2)).toContain('aria-valuenow="0"');
    expect(render(-0.2)).toContain("width:0%");
  });
});

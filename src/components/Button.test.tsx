import { describe, expect, test } from "bun:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Button } from "./Button";

describe("Button", () => {
  test("زر عادي مفعّل ويعرض أطفاله", () => {
    const html = renderToStaticMarkup(<Button>ابدأ</Button>);
    expect(html).toContain("ابدأ");
    expect(html).not.toContain('disabled=""');
    expect(html).not.toContain("aria-busy");
  });

  test("أثناء التحميل يُعطَّل الزر ويُعلن aria-busy", () => {
    const html = renderToStaticMarkup(<Button loading>جارٍ</Button>);
    expect(html).toContain('disabled=""');
    expect(html).toContain('aria-busy="true"');
  });

  test("disabled الصريح يعطّل الزر", () => {
    const html = renderToStaticMarkup(<Button disabled>موقوف</Button>);
    expect(html).toContain('disabled=""');
  });
});

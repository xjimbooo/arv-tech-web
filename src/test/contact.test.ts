import { describe, expect, it } from "vitest";
import { CONTACT_EMAIL, WHATSAPP_URL, createInquiryEmail } from "@/lib/contact";
describe("Partnership contact rules", () => {
  it("addresses inquiries to the supplied HQ email", () => {
    expect(CONTACT_EMAIL).toBe("hqsupport@arvfreight.com");
    expect(createInquiryEmail("Test Company", "Test inquiry").split("?")[0]).toBe(
      "mailto:hqsupport@arvfreight.com",
    );
  });
  it("opens WhatsApp for the supplied international number", () => {
    expect(WHATSAPP_URL).toBe("https://wa.me/60172661633");
  });
  it("preserves inquiry contents safely in the email draft", () => {
    const url = createInquiryEmail("A & B", "Malaysia → China\nName: Test");
    const params = new URLSearchParams(url.split("?")[1]);
    expect(params.get("subject")).toBe("ARV Tech partnership inquiry — A & B");
    expect(params.get("body")).toBe("Malaysia → China\nName: Test");
  });
});

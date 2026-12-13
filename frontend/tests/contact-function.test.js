// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";
import { onRequestPost } from "../functions/api/contact.js";

const request = (body = {name:"QA",email:"qa@example.com",message:"A test contact message"}) =>
  new Request("https://riverflow.dpdns.org/api/contact", {
    method:"POST", headers:{Origin:"https://riverflow.dpdns.org","Content-Type":"application/json"}, body:JSON.stringify(body)
  });
const env = {RESEND_API_KEY:"test-key"};
afterEach(() => vi.unstubAllGlobals());

describe("contact function", () => {
  it("rejects invalid submissions before contacting the provider", async () => {
    vi.stubGlobal("fetch", vi.fn());
    const response = await onRequestPost({request:request({}),env});
    expect(response.status).toBe(400);
    expect(fetch).not.toHaveBeenCalled();
  });
  it.each([[401,"provider_auth"],[403,"provider_auth"],[500,"provider_rejected"],[429,"rate_limited"]])("reports upstream %i safely", async (status,code) => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("sensitive upstream body",{status})));
    const response = await onRequestPost({request:request(),env});
    expect(response.status).toBe(status===429?429:424);
    expect(await response.json()).toEqual({success:false,code});
  });
  it("preserves a structured network error", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("sensitive details")));
    const response = await onRequestPost({request:request(),env});
    expect(response.status).toBe(424);
    expect(await response.json()).toEqual({success:false,code:"network"});
  });
  it("confirms delivery only with a provider id", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({id:"message-id"})));
    const response = await onRequestPost({request:request(),env});
    expect(await response.json()).toEqual({success:true});
  });
});

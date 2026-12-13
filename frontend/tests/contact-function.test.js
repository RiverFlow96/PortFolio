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
  it("rejects a populated honeypot without sending email", async () => {
    vi.stubGlobal("fetch", vi.fn());
    const response = await onRequestPost({request:request({name:"QA",email:"qa@example.com",message:"A test contact message",website:"spam.example"}),env});
    expect(response.status).toBe(400);
    expect(fetch).not.toHaveBeenCalled();
  });
  it("rejects oversized content without Content-Length", async () => {
    vi.stubGlobal("fetch",vi.fn());
    const response = await onRequestPost({request:request({message:"x".repeat(33000)}),env});
    expect(response.status).toBe(413);
    expect(fetch).not.toHaveBeenCalled();
  });
  it.each([[401,"provider_auth"],[403,"provider_auth"],[500,"provider_rejected"],[429,"rate_limited"]])("reports upstream %i safely", async (status,code) => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("sensitive upstream body",{status})));
    const response = await onRequestPost({request:request(),env});
    expect(response.status).toBe(status===429?429:424);
    expect(await response.json()).toEqual({success:false,code});
  });
  it("never follows a provider redirect containing credentials", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null,{status:302,headers:{Location:"https://example.com"}})));
    const response = await onRequestPost({request:request(),env});
    expect(response.status).toBe(424);
    expect(await response.json()).toEqual({success:false,code:"provider_rejected"});
    expect(fetch).toHaveBeenCalledTimes(1);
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
    expect(fetch).toHaveBeenCalledWith("https://api.resend.com/emails", expect.objectContaining({redirect:"manual"}));
  });
});

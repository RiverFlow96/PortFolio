import { test } from "@playwright/test";

test("one-time contact delivery diagnostic", async ({ page }) => {
  const result = await page.goto("https://riverflow.dpdns.org/", {waitUntil:"domcontentloaded",timeout:20000}).then(async () =>
    page.evaluate(async () => {
      try {
        const response = await fetch("https://formsubmit.co/ajax/yordanyalmeda8@gmail.com", {
          method:"POST",
          headers:{"Content-Type":"application/json",Accept:"application/json"},
          referrerPolicy:"strict-origin-when-cross-origin",
          signal:AbortSignal.timeout(12000),
          body:JSON.stringify({name:"QA Portafolio",email:"yordanyalmeda8@gmail.com",message:"Prueba técnica de entrega QA-20261213-1525. No requiere respuesta.",_subject:"QA Portafolio QA-20261213-1525",_replyto:"yordanyalmeda8@gmail.com",_template:"table",_url:"https://riverflow.dpdns.org/"})
        });
        const data = await response.json();
        return {status:response.status,success:data.success,activation:/activat|confirm.*(?:email|form)/i.test(String(data.message)),message:String(data.message||"").slice(0,250)};
      } catch (e) {return {error:String(e)};}
    })
  ).catch(e=>({error:String(e).slice(0,300)}));
  console.log("CONTACT_LIVE_DIAGNOSTIC",JSON.stringify(result));
});

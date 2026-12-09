// @ts-check
import { test, expect } from "@playwright/test";

// test('has title', async ({ page }) => {
//   await page.goto('http://localhost:5173/');

//   // Username Password Credentials
//   await page.locator("#username").fill("admin");
//   await page.locator("#password").fill("1234");
//   await page.getByRole("button").click();

//   await expect (page.locator("#message")).toHaveText("Login Successful");

// });

// test('has Right Credentials', async ({ page }) => {
//   await page.goto('https://dmtaskmanager.netlify.app');

//   // Username Password Credentials
//   await page.getByPlaceholder("Enter username").fill("user123");
//   await page.getByPlaceholder("Enter password").fill("User@123");
//   await page.getByRole("button").click();

//   await expect(page).toHaveURL("https://dmtaskmanager.netlify.app/");
// });

test("Submit Click Check", async ({ page }) => {
  await page.goto("https://darshanums.in/Login.aspx");

  // Username Password Credentials
  await page.locator("#rblRole_1").click();
  await page
    .getByPlaceholder("Email / Enrollment No. / Application No.")
    .fill("24010101051");
  await page.getByPlaceholder("Password").fill("Dhruv@2308");
  await page.getByText("Login").click();

  await expect(page).toHaveURL(
    "https://darshanums.in/StudentPanel/StudentDashboard.aspx"
  );

const exactLink = page.locator('a[href="http://darshanums.in/StudentPanel/LMS/LMS_ContentStudentDashboard.aspx"]');

  await exactLink.click();
  await page.locator("#ctl00_cphPageContent_rpSubject_ctl01_divImg").click();
  await expect(page).toHaveURL(
    "https://darshanums.in/StudentPanel/LMS/LMS_Content_SubjectWiseContentList.aspx?SubjectID=UcTmCv5rlJulv9GE6moaYGMRkqsXocc17KQQk1kl8kzG5OK5KnYdw0ME5S5C5ITb&AcademicSessionID=3t6PBQH1nCrXauQKaTBSfp0fQlyJhO8VkLxA_iv4qwpJ6znwseeDy7QAvJDYJiua&Semester=fACfJPjQw7aJxgpahVKvX8jYr2apbLEvV3JbqdfV_C1mdBaaoZQrrdmXssHN8P0t&DivisionID=I49cIFXGxpL2bJsW99l9R4bzdC_r96DjwhZLfdme6D1ve-ZLouxiR4SkyBIudzAE",
  );
  await page.locator('a[href="#Content0011"]').click();
  await page.locator("#ctl00_cphPageContent_rpContentTypeWiseContentDetails_ctl01_rpContentTypeWiseContent_ctl00_hlFeedBack").click();
  await expect(page.locator(".portlet light"));
});

import{test, expect} from "@playwright/test";

test.describe.configure({mode:"serial"});

test.beforeEach("Verify Loging with Valid Credentials", async({page})=>{
        await page.goto("https://www.saucedemo.com/");
        const username = page.getByRole("textbox", {name: "Username"});
        await username.fill("standard_user");
        const password = page.getByRole("textbox", {name:"Password"});
        await password.fill("secret_sauce");
        const loginBtn = page.getByRole("button", {name:"Login"})
        await loginBtn.click();

        expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    })

test.describe("Login Functionality", {annotation: {type:"Validated the defect", description:"Test"}}, ()=>{

    test("Add to Cart a Sauce item", {tag:"@smoke"}, async({page})=>{

        await page.goto("https://www.saucedemo.com/inventory.html");
        let prodItems = page.locator(".inventory_item");
        let count = await prodItems.count();
        console.log(count);
let total = 0;
        for(let i=0; i<count; i++){
          let prods = prodItems.nth(i);

          const prodnames = await prods.locator(".inventory_item_name").allTextContents();
          const prices = await prods.locator(".inventory_item_price").innerText();
          const prodVal = parseFloat(prices.replace("$", ""));
          
            total = total+prodVal;
          
          for(let name of prodnames){
            console.log(name);
            if(name == "Sauce Labs Bike Light"){
                await prods.locator(".btn.btn_primary.btn_small.btn_inventory").click();
            }
          }
        }
        console.log(total);

        await page.waitForTimeout(20000);

    })

    
    test("", {tag:"@smoke"}, async({page})=>{
        

    })



})
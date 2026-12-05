const {test,expect} = require('@playwright/test');
const {InventoryPage} = require('../pages/InventoryPage');
const {LoginPage} = require('../pages/LoginPage');

 let loginPage;
 let inventoryPage;


test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);

    await loginPage.goto();
});


test('Login with valid credentials @smoke', async ({page}) => {
    
    await loginPage.login('standard_user','secret_sauce');
    await expect(inventoryPage.tittle).toHaveText('Products');

    
    
});
test.describe('Login with invalid credentials', () => {
    const messages = 'Epic sadface: Username and password do not match any user in this service';
test('Login with wrong username', async({page})=>{

    await loginPage.login('wrong_username','secret_sauce');
    await expect(loginPage.errorMessage).toHaveText(messages);
    

});

test('Login with wrong password', async({page})=>{
   
    await loginPage.login('standard_user','wrong_password');
    await expect(loginPage.errorMessage).toHaveText(messages);

});

});

test('Login with Loged out user', async({page}) =>{
    await loginPage.login('locked_out_user','secret_sauce');
    await expect(loginPage.errorMessage).toHaveText('Epic sadface: Sorry, this user has been locked out.');
});


test.describe('Login wit empty credentials', async()=>{

    test('Login with empty username', async({page})=>{
        await loginPage.login('','secret_sauce');
        await expect(loginPage.errorMessage).toHaveText('Epic sadface: Username is required');  

    });
    test('Login with empty password', async({page})=>{
        await loginPage.login('standard_user','');
        await expect(loginPage.errorMessage).toHaveText('Epic sadface: Password is required');  

    });


});



    

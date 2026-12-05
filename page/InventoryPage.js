class InventoryPage {

    constructor(page){
        this.page=page;
        this.tittle=page.getByTestId('title');

    }
}

module.exports={InventoryPage};
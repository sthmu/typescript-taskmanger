interface Entity{
    id:number;

}


export class Repository<T extends Entity>{
    private items: T[] =[];

    add(item:T):void{
        this.items.push(item);
    }
    
    getById(id:number): T|undefined{
        return this.items.find(item => item.id ===id);
    }

    getAll(): T[]{
        return this.items;
    }
    update(item:T):void{
        const index=this.items.findIndex(i => i.id ===item.id);
        if(index !== -1){
            this.items[index]=item;
        }  
    
    
    }

    delete(itemId:number):boolean{
        const index=this.items.findIndex(i=>i.id===itemId);
        if(index != -1){
            this.items.splice(index,1);
            console.log('successfully deleted the item');
            return true;
        }
        console.log('item not found');
        return false;
    }
}
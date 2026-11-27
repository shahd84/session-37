import { AsyncPipe, JsonPipe } from '@angular/common';
import { Component, computed, effect, linkedSignal, signal, WritableSignal } from '@angular/core';
import { delay, of } from 'rxjs';


@Component({
  imports: [JsonPipe, AsyncPipe],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',


})
export class App {




  user$=of({name:"shahd ",age:20}).pipe(delay(100));


  //signal()
  count:WritableSignal<number>=signal<number>(0);
  //set()
  changeCount(){

    this.count.set(this.count()+8);
  }
//update
  changeUpdate(){
    this.count.update((val)=>{return val+1})
  }

  user=signal({name:"shahd",age:20})

  changeUser(){

    this.user.set(
      {name:"shahd",age:21}
    );

  }
  updateUser(){

    this.user.update((val) =>{
      val.age=80;
      return val;
    } );

  }
  person=signal({name:"shahd",lastName:"Alanani",age:20})

  changePerson(){

    this.person.set({name:"shahd",lastName:"Alanani",age:30}
    );

  }

// computed()
  num1=signal(20);
  num2=signal(30);

  totalNumber=computed(()=>(this.num1() *
  this.num2()));

changeNumber(){
 this.num2.update((val)=>{ return val+5});
  localStorage.setItem('totalPice',`${this.totalNumber()}`)
}

constructor(){
  effect(()=>{
    console.log("num2 :",this.totalNumber())
  })
}


products=signal(["laptop","Mobile","Tablet"]);

selectedProduct=computed(()=> this.products()[0])

changeProduct(){
  this.products.update((val)=>{
    let newProduct=[...this.products()];
    newProduct[0]="Test";
    return newProduct;
  }
  )
}


selectedProducts=linkedSignal(()=> this.products()[0])

updateProduct(product:string){
     this.selectedProducts.set(product)
}



}

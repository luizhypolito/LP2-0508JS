console.log("Olá Mundo!");

let x = 10;

//escopo 1 
{ // início

    { // escopo 1.1

        var y = '5';

        {// escopo 1.1.1

            let a = 2;
            console.log(y=x);
            console.log(a);

        }
        
    }

    a = 7;
    console.log(y+x);

    { // escopo 1.2
        console.log(y+x);
    }
    console.log(a);

} // final


//escopo 2 
{// início

}// final
// ODD
for (  let i = 0 ; i <= 20; i++){
    if(i%2===1){
        console.log(i);
    }
    
}
// ODD
for (  let i = 0 ; i <= 20; i++){
    if(i%2!==1){
        console.log(i);
    }
    
}

// give the sum of number from 1 to 30 that are divisible by 3

let sum = 0;
for ( i=1 ; i<=30 ; i++){
    if ( i % 3 === 0 ){
        console.log(i);
        sum= sum+ i ;
        console.log( 'total' , sum)
    }
}
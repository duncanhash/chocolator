
const display=document.getElementById('display');
const button= document.querySelectorAll('.button');
let expression='';//the math

button.forEach(button=>{
    button.addEventListener('click',()=>{
        const value= button.innerText;//button click detection

        if(value=== 'ac'){
            expression='';
            display.value='';
        }//if the value is ac, wipe everything
        else if(value==='='){
            try{
                expression=eval(expression);
                display.value=expression;//converts calculations to results
            }catch{
                display.value='error';
                expression= '';//display error if operation is ilogical
            }

        }
        else{
            expression+=value;
            display.value=expression;
        }
    });
});

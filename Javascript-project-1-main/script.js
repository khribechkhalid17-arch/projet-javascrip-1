
// Level one 

function countTrue(arr) {
	 return arr.filter(x=>x==true).length
}

function addition( a, b ) {
  return a + b
}

addition(3, 2);   
addition(-3, -6);  
addition(7, 3);   


// Level 2 : 

function minMax(arr) {
  return [Math.min(...arr), Math.max(...arr)];
}

minMax([1, 2, 3, 4, 5]); 

minMax([2334454, 5]); 

minMax([1]); 


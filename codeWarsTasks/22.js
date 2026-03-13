function howManySmaller(arr,n){
    return arr.filter(el => el.toFixed(2) < n).length;
}
function range(start:number, end:number, step = 1):number[] {
    const arr:number[] = [];
    for (let index = start; index <= end; index += step) {
      arr.push(index);
    }
    return arr;
  }
function convert_cp_values(value:number):number{
  return Number((value*100/255).toFixed(2))
}
function convert_cp_valuespercent(value:number):number{
  return Number((value*255/100).toFixed(2))
}
  export {range,convert_cp_values,convert_cp_valuespercent}
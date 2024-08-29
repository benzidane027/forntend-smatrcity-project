function range(start:number, end:number, step = 1):number[] {
    const arr:number[] = [];
    for (let index = start; index <= end; index += step) {
      arr.push(index);
    }
    return arr;
  }

  export {range}
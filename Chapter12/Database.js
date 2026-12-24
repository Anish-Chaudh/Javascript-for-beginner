function getData(dataId, getNextData) {
    setTimeout(()=> {
      console.log("Data", dataId);
      if(getNextData) {
        getNextData(); 
}
    } , 2000);
}


//this code is very complex to understand so this
//type of code is called callback hell(here we have multiple callback)
getData(1, ()=>{
    console.log("getting data 2.....")
    getData(2, ()=> {
        console.log("getting data3.....")
        getData(3, ()=> {
            console.log("getting data 4.....")
            getData(4);
        });
    });
});
//data1
//data2
//data3

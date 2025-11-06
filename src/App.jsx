import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [array, setArray] = useState([]);
  const [isSorting, setIsSorting] = useState(false);
  const [colors, setColors] = useState([]); 
  const [barCount, setBarCount] = useState(20);

  useEffect(() => {
    generateNewArray();
  }, [barCount]);

  const generateNewArray = () => {
    const newArray = Array.from({ length: barCount }, () =>
      Math.floor(Math.random() * 290) + 20
    );
    setArray(newArray);
    setColors(Array(newArray.length).fill('default'));
    setIsSorting(false);
  };

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve,ms));

  const bubbleSort = async () => {
    setIsSorting(true);
    const arr = [...array];
    const colorArray = [...colors];

    for(let i = 0; i < array.length-1;i++){
      for(let j = 0; j < array.length-1-i;j++){
        colorArray[j]= 'compare';
        colorArray[j+1]= 'compare';
        setColors([...colorArray]);
        await sleep(10);


        if(arr[j]>arr[j+1]){
          [arr[j], arr[j+1]] =[arr[j+1],arr[j]] 
          setArray([...arr])
        }

        colorArray[j]='default';
        colorArray[j+1]='default';
        setColors([...colorArray]);
      }
    }
    for (let i = 0; i < colorArray.length; i++) {
      colorArray[i] = 'sorted';
    }
    setColors([...colorArray]);

    setIsSorting(false);
  } 
  
  const selectSort = async () => {
    setIsSorting(true);
    const arr = [...array];
    const colorArray = [...colors];
    for (let i = 0; i < arr.length; i++) {
      let minI = i;

      colorArray[i] = 'compare';
      setColors([...colorArray]);
      await sleep(20);
      for (let j = i+1; j < arr.length; j++) {
        colorArray[i] = 'compare';
        setColors([...colorArray]);
        await sleep(10);

        if(arr[j]<arr[minI]){
          minI= j;
        }
        colorArray[i] = 'default';
        setColors([...colorArray]);
      }
      if(minI!==i){
        colorArray[i]='swap';
        colorArray[minI] = 'swap';
        setColors([...colorArray]);
        await sleep(500);

        [arr[i],arr[minI]]=[arr[minI],arr[i]];
        setArray([...arr]);
      }
      colorArray[i] = 'sorted';
      if (minI !== i) colorArray[minI] = 'default';
      setColors([...colorArray]);
    }
    colorArray[arr.length-1]='sorted';
    setColors([...colorArray]);
    setIsSorting(false)
  }
  const insertionSort = async () => {
    setIsSorting(true);
    const arr = [...array];
    const colorArray = [...colors];
    for (let i = 0; i < arr.length; i++) {
      //Implementation
     let k = arr[i];
     let j=i-1;
     colorArray[i]='compare'
     setColors([...colorArray]);
     await sleep(30);
     
     while(j >= 0&&arr[j] > k)
      {
        colorArray[j]='swap';
        colorArray[j+1]='swap';
        setColors([...colorArray]);
        await sleep(500);
        arr[j+1]=arr[j];
        setArray([...arr]);
        colorArray[j]='default';
        colorArray[j+1]='default';
        setColors([...colorArray]);
        j--;
      }
      arr[j+1]=k;
      setArray([...arr]);
      setColors([...colorArray]);
    }
    for (let i = 0; i < array.length; i++) {
      colorArray[i]='sorted';
    }
    setColors([...colorArray]);
    setIsSorting(false);
  }
  const mergeSort = async () => {
    setIsSorting(true);
    const arr = [...array];
    const colorArray = [...colors];
    await mergeHelp(arr,0,arr.length-1,colorArray);
    setArray([...arr]);
    setColors(Array(arr.length).fill('sorted'));
    setIsSorting(false);
  }
  const merge = async(arr, l, m, r, colorArray)=>{
    const left = arr.slice(l,m+1);
    const right = arr.slice(m+1,r+1);
    let i=0,j=0,k=l;
    while(i<left.length&&j<right.length)
      {
        colorArray[k]='compare';
        setColors([...colorArray]);
        await sleep(30);
        if(left[i]<=right[j]){
          arr[k]=left[i];
          i++;
        } else{
          arr[k]=right[j];
          j++;
        }
        setArray([...arr]);
        colorArray[k]='default';
        setColors([...colorArray]);
        k++;
      }
      while(i<left.length){
        colorArray[k] = 'compare';
        setColors([...colorArray]);
        await sleep(30);

        arr[k] = left[i];
        setArray([...arr]);
        colorArray[k]= 'default';
        setColors([...colorArray]);
        i++;
        k++;
      }
      while(j<right.length){
        colorArray[k] = 'compare';
        setColors([...colorArray]);
        await sleep(30);

        arr[k] = right[j];
        setArray([...arr]);
        colorArray[k]= 'default';
        setColors([...colorArray]);
        j++;
        k++;
      }
  }
  const mergeHelp = async(arr,l,r,colorArray)=>{
    if(l>=r) return;
    const m = Math.floor((l+r)/2);
    await mergeHelp(arr, l, m, colorArray);
    await mergeHelp(arr, m + 1, r, colorArray);
    await merge(arr, l, m, r, colorArray);
  }
  const quickSort = async()=>
    {
      setIsSorting(true);
      const arr = [...array];
      const colorArray = [...colors];
      await quickHelp(arr,0,arr.length-1,colorArray);
      setArray([...arr]);
      setColors(Array(arr.length).fill('sorted'));
      setIsSorting(false);
  }
  const quickHelp = async(arr,l,h,colorArray)=>{
    if(l<h){
      const pivotI = await split(arr,l,h,colorArray);
      await quickHelp(arr,l,pivotI-1,colorArray);
      await quickHelp(arr,pivotI+1,h,colorArray);
    }
  }
  const split = async(arr,l,h,colorArray)=>{
    const p = arr[h];
    colorArray[h]='pivot';
    setColors([...colorArray]);
    await sleep(100);
    let i = l-1;
    for (let j = l; j < h; j++) {
      colorArray[j]='compare';
      setColors([...colorArray]);
      await sleep(50);
      if(arr[j]<p){
        i++;
        [arr[i],arr[j]] = [arr[j],arr[i]];
        setArray([...arr]);
        colorArray[i] = 'swap'; 
        colorArray[j] = 'swap'; 
        setColors([...colorArray]);
        await sleep(100);
      }
      colorArray[i]= 'default';
      colorArray[j]= 'default';
      setColors([...colorArray]);
    }
    [arr[i+1],arr[h]] = [arr[h],arr[i+1]];
    setArray([...arr]);
    colorArray[h]= 'default';
    colorArray[i+1]= 'sorted';
    setColors([...colorArray]);
    await sleep(100);
    return i+1;
  }
  const heapSort = async()=>
    {
      setIsSorting(true);
      const arr = [...array];
      const colorArray = [...colors];
      const n = arr.length;

      const heap = async(n,i)=>{
        let large = i;
        const l=2*i+1;
        const r=2*i+2;
        if (l<n) {
          colorArray[l]='compare';
          setColors([...colorArray]);
          await sleep(50);
          if(arr[l]>arr[large]){
            large = l;
          }
          colorArray[l]='default';
        }
        if(r<n){
          colorArray[r]='compare';
          setColors([...colorArray]);
          await sleep(50);
          if(arr[r]>arr[large]){
            large = r;
          }
          colorArray[r]='default';
        }
          setColors([...colorArray]);
          if(large !==i){
            [arr[i], arr[large]] = [arr[large], arr[i]];
            colorArray[i]='swap';
            colorArray[large]='swap';
            setArray([...arr]);
            setColors([...colorArray]);
            await sleep(100);
            colorArray[i]='default';
            colorArray[large]='default';
            setColors([...colorArray]);
            await heap(n,large);
          }
      };
      for (let i = Math.floor(n/2)-1; i >=0; i--) {
        await heap(n,i);
      }
      for (let i = n-1; i > 0; i--) {
        [arr[0], arr[i]] = [arr[i], arr[0]];
        colorArray[0]='swap';
        colorArray[i]='sorted';
        setArray([...arr]);
        setColors([...colorArray]);
        await sleep(100);
        colorArray[0]= 'default';
        setColors([...colorArray]);
        await heap(i,0);
      }
      colorArray[0]= 'sorted';
      setArray([...arr]);
      setColors([...colorArray]);
      setIsSorting(false);
    }
  const countingSort= async()=>{
      setIsSorting(true);
      const arr = [...array];
      const colorArray = [...colors];
      const max = Math.max(...arr);
      const min = Math.min(...arr);
      const r = max-min+1;
      const c = Array(r).fill(0);
      for (let i = 0; i < arr.length; i++) {
        c[arr[i]-min]++;
        colorArray[i]= 'compare';
        setColors([...colorArray]);
        await sleep(40);
        colorArray[i]= 'default';
        setColors([...colorArray]);
      }
      let ind = 0;
      for (let i = 0; i < r; i++) {
        while (c[i]>0) {
          arr[ind] = i + min;
          colorArray[ind]= 'swap';
          setArray([...arr]);
          setColors([...colorArray]);
          await sleep(50);
          colorArray[ind]= 'sorted';
          setColors([...colorArray]);
          ind++;
          c[i]--;
        }
      }
      setArray([...arr]);
      setIsSorting(false);
    }
  const shellSort= async()=>{
      setIsSorting(true);
      const arr = [...array];
      const colorArray = [...colors];
      let n = arr.length;
      for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
    
        for (let i = gap; i < n; i++) {
        let temp = arr[i];
        let j = i;

        colorArray[i] = 'compare';
        setColors([...colorArray]);
        await sleep(50);

        while (j >= gap && arr[j - gap] > temp) {
          colorArray[j - gap] = 'swap';
          colorArray[j] = 'swap';
          setColors([...colorArray]);
          await sleep(100);
          arr[j] = arr[j - gap];
          setArray([...arr]);
          colorArray[j] = 'default';
          colorArray[j - gap] = 'default';
          setColors([...colorArray]);
          j -= gap;
        }
        arr[j] = temp;
        setArray([...arr]);
        colorArray[i] = 'default';
        setColors([...colorArray]);
      }
    }

  
    for (let i = 0; i < arr.length; i++) {
    colorArray[i] = 'sorted';
    setColors([...colorArray]);
    await sleep(10);
    }
    setArray([...arr]);
    setIsSorting(false);
  }
  return (
    <div className="App">
      

      <div className="controls">
        <button onClick={generateNewArray}>Generate New Array</button>
        <button onClick={bubbleSort} disabled={isSorting}>Start Bubble Sort</button>
        <button onClick={selectSort} disabled={isSorting}>Start Selection Sort</button>
        <button onClick={insertionSort} disabled={isSorting}>Start Insertion Sort</button>
        <button onClick={mergeSort} disabled={isSorting}>Start Merge Sort</button>
        <button onClick={quickSort} disabled={isSorting}>Start Quick Sort</button>
        <button onClick={heapSort} disabled={isSorting}>Start Heap Sort</button>
        <button onClick={countingSort} disabled={isSorting}>Start Counting Sort</button>
        <button onClick={shellSort} disabled={isSorting}>Start Shell Sort</button>
      </div>

      <div className="bar-container">
        {array.map((value, idx) => (
          <div
            key={idx}
            className={`bar ${colors[idx]}`}
            style={{
              height: `${value}px`,
            }}
          />
        ))}
      </div>
      <div className="slider-container">
        <label htmlFor="barSlider">Number of Bars: {barCount}</label>
          <input
            type="range"
            id="barSlider"
            min="20"
            max="100"
            value={barCount}
            disabled={isSorting}
            onChange={(e) => setBarCount(Number(e.target.value))}
          />
      </div>
      <div className="legend">
        <div className="legend-item">
          <div className="legend-color compare"></div>
          <span>Comparing</span>
        </div>
      <div className="legend-item">
        <div className="legend-color swap"></div>
        <span>Swapping</span>
      </div>
      <div className="legend-item">
        <div className="legend-color sorted"></div>
        <span>Sorted</span>
      </div>
    </div>
    </div>
    
  );
}

export default App;

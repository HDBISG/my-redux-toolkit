
import {useState} from 'react';
// 引入相关的hooks
import {useSelector, useDispatch} from 'react-redux';
// 引入对应的方法
import {increment, decrement, asyncIncrement} from './store/features/counterSlice.ts';
import {getMovieData} from './store/features/movieSlice.ts';

import logo from './logo.svg';
import './App.css';
  
function App() {
  // 通过useSelector直接拿到store中定义的value
  const {value} = useSelector((store)=>store.counter)
  // 通过useSelector直接拿到store中定义的list
  const {list} = useSelector((store)=>store.movie)
  // 通过useDispatch 派发事件
  const dispatch = useDispatch()
  // 变量
  const [amount, setAmount] = useState(1);

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        {/* 页面中应用的代码 */}
        <p>{value}</p>
        <input value={amount} onChange={(e) => setAmount(+e.target.value)}/>
        <button onClick={()=>{dispatch(increment({value: amount}))}}>加</button>
        <button onClick={()=>{dispatch(decrement())}}>减</button>
        <button onClick={()=>{dispatch(getMovieData())}}>获取数据</button>
        <ul>
          {
            list.map((item)=>{ return <li key={item.tvId}> {item.name}</li> })
          }
        </ul>
    </header>
    </div>
  );
}

export default App;

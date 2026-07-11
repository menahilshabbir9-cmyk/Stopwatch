import React ,{useState,useEffect,useRef} from 'react';

function Stopwatch() {
  const [isrunning,setIsrunning] = useState(false);
  const [elapsed,setElapsed] = useState(0);
  const IntervalIdRef = useRef(null);
  const StartTimeRef = useRef(0);

  useEffect(()=>{
    if(isrunning){
      IntervalIdRef.current =setInterval(()=>{
        setElapsed(Date.now()-StartTimeRef.current)
      },10);
    }
    return()=>{
      clearInterval(IntervalIdRef.current);
    }
  },[isrunning]);

  function start(){
    setIsrunning(true);
    StartTimeRef.current= Date.now() - elapsed;
  }
  function stop(){
setIsrunning(false);
  }
  function reset(){
setElapsed(0);
setIsrunning(false);
  }
  function formattime(){
    let hours = Math.floor(elapsed/(1000*60*60));
    let minutes = Math.floor(elapsed/(1000*60)%60);
    let seconds = Math.floor(elapsed/(1000)%60);
    let milliseconds = Math.floor((elapsed%1000)/10);

    hours =String(hours).padStart(2,"0");
    minutes =String(minutes).padStart(2,"0");
    seconds =String(seconds).padStart(2,"0");
    milliseconds =String(milliseconds).padStart(2,"0");

   return`${minutes}:${seconds}:${milliseconds}`;
  }
  return (
    <div className="clock">
      <div className="time">
        {formattime()}
      </div>

      <div className="button">
      <button className="start" onClick={start}>Start</button> 
      <button className="reset" onClick={reset}>Reset</button>
      <button className="stop" onClick={stop}>Stop</button>
      </div>
    </div>
  );
}
export default Stopwatch

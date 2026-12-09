export function StudyArt({kind}:{kind:number}) {
  if(kind===0)return <div className="study-art image-study" aria-hidden="true"><div className="art-paper"><span/><i/><b/></div><div className="paper-shadow"/><div className="art-ball"/></div>;
  if(kind===1)return <div className="study-art motion-study" aria-hidden="true"><div className="film-strip">{[0,1,2,3].map(i=><div key={i}><span/><i/></div>)}</div><span className="film-sun"/></div>;
  if(kind===2)return <div className="study-art sound-study" aria-hidden="true"><div className="sound-ribbons">{Array.from({length:11},(_,i)=><i key={i} style={{height:`${30+Math.sin(i*.65)**2*65}%`,transform:`rotate(${(i-5)*3}deg)`}}/>)}</div><div className="sound-halo"/></div>;
  return <div className="study-art code-study" aria-hidden="true"><div className="play-board">{Array.from({length:16},(_,i)=><i key={i} className={i===5?"board-seed":i%3===0?"board-colour":""}/>)}</div><div className="board-ball"/><span className="board-spark"/></div>;
}

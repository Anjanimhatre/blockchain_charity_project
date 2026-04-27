import React from "react";

function ProgressBar({donations}){

  const goal = 50;

  const total = donations.reduce((sum,d)=>sum+Number(d.amount),0);

  const percent = (total/goal)*100;

  return(

    <div className="card">

      <h3>Campaign Progress</h3>

      <p>Goal: {goal} ETH</p>

      <p>Raised: {total} ETH</p>

      <div className="progress-bar">

        <div
         className="progress"
         style={{width:percent+"%"}}
        ></div>

      </div>

    </div>

  )
}

export default ProgressBar;
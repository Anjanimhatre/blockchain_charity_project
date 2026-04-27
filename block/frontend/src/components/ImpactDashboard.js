import React from "react";

function ImpactDashboard({donations}){

  const total = donations.reduce((sum,d)=>sum+Number(d.amount),0);

  return(

    <div className="card">

      <h3>Impact Dashboard</h3>

      <p>Total Donations: {total} ETH</p>

      <p>Projects Supported: 4</p>

      <p>People Helped: 350</p>

    </div>

  )
}

export default ImpactDashboard;
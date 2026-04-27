import React from "react";

function DonationTracker({donations}){

  return(

    <div className="card">

      <h3>Public Donation Tracker</h3>

      <table>

        <thead>

          <tr>

            <th>Donor Address</th>
            <th>Amount</th>
            <th>Transaction</th>
            <th>Date</th>

          </tr>

        </thead>

        <tbody>

          {donations.map((d,index)=>(

            <tr key={index}>

              <td>{d.donor}</td>

              <td>{d.amount} ETH</td>

              <td>
                <a
                 href={`https://sepolia.etherscan.io/tx/${d.tx}`}
                 target="_blank"
                 rel="noreferrer"
                >
                  View
                </a>
              </td>

              <td>{d.date}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  )
}

export default DonationTracker;
import { supabase } from "./supabaseClient.js";

function impliedProb(odds){
  return odds < 0
    ? Math.abs(odds)/(Math.abs(odds)+100)
    : 100/(odds+100);
}

function profit(odds, stake, result){
  if(result==="loss") return -stake;
  if(result==="pending") return 0;
  return odds < 0 ? stake*(100/Math.abs(odds)) : stake*(odds/100);
}

window.addBet = async function(){
  const game = gameInput.value;
  const odds = +oddsInput.value;
  const prob = +probInput.value/100;
  const stake = +stakeInput.value;
  const closing = +closingInput.value;
  const result = resultInput.value;

  const prof = profit(odds, stake, result);
  const clv = closing ? impliedProb(closing) - impliedProb(odds) : 0;

  await supabase.from("bets").insert([{
    game, odds, your_prob: prob,
    stake, result,
    profit: prof,
    closing_odds: closing,
    clv
  }]);

  loadBets();
}

window.loadBets = async function(){
  const { data } = await supabase.from("bets").select("*");

  let total = 0;
  betsTable.innerHTML = "";

  data.forEach(b=>{
    total += b.profit;

    betsTable.innerHTML += `
      <tr>
        <td>${b.game}</td>
        <td>${b.odds}</td>
        <td>${(b.your_prob*100).toFixed(1)}%</td>
        <td>${b.stake}</td>
        <td>${b.result}</td>
        <td>${b.profit.toFixed(2)}</td>
        <td>${(b.clv*100).toFixed(2)}%</td>
      </tr>
    `;
  });

  summary.innerText = "Profit: $" + total.toFixed(2);
}
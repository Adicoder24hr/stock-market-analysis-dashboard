export function calculateTrend(data){

if(!data || data.length === 0) return "Neutral";

const first = data[0].close;
const last = data[data.length - 1].close;

if(last > first) return "Bullish";
if(last < first) return "Bearish";

return "Sideways";

}

export function calculateSupportResistance(data){

    if(!data || data.length === 0) {
        return {
            support: [],
            resistance: []
        };
    }

    const lows = data.map(d=> d.low);
    const highs = data.map(d=> d.high);

    const sortedLows = [...lows].sort((a,b)=> a - b);
    const sortedHighs = [...highs].sort((a,b)=> b - a);

    return {
        support: sortedLows.slice(0,2),
        resistance: sortedHighs.slice(0,2)
    }

}

export function calculateRSI(data, period = 14){
    if(!data || data.length < period) return [];

    let gains = [];
    let losses = [];

    for(let i=1; i < data.length; i++){
        const change = data[i].close - data[i-1].close;
        
        gains.push(change > 0 ? change : 0);
        losses.push(change < 0 ? Math.abs(change) : 0);
    }

    const rsiValue = [];

    for(let i = period; i < gains.length; i++){
        const avgGains = 
         gains.slice(i - period, i).reduce((a,b)=> a + b, 0) / period;

         const avgLoss = 
         losses.slice(i - period, i).reduce((a,b)=> a + b, 0) / period;

         const rs = avgGains / (avgLoss || 1);

         const rsi = 100 - 100 / (1 + rs);

         rsiValue.push({
            time: data[i].date.split("T")[0],
            value: rsi,
         });
    }
    return rsiValue;
}
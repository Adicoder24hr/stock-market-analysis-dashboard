import YahooFinance from "yahoo-finance2";

const yahooFinance = new YahooFinance();

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const symbol = searchParams.get("symbol");
    const range = searchParams.get("range") || "6mo";

    if (!symbol) {
      return Response.json(
        { error: "Stock symbol required" },
        { status: 400 }
      );
    }

    let period1 = new Date();

    switch (range) { 

      case "1mo": 
        period1.setMonth(period1.getMonth() - 1);
        break;

      case "2mo":
        period1.setMonth(period1.getMonth() - 3);
        break;
      
      case "6mo":
        period1.setMonth(period1.getMonth() - 6);
        break;

      case "1y":
        period1.setFullYear(period1.getFullYear() - 1);
        break;

      // case "5y":
      //   period1.setFullYear(period1.getFullYear() - 5);

      default:
        period1.setMonth(period1.getMonth() - 6);
    }

    const queryOptions = {
      period1: period1,
      period2: new Date(),
      interval: "1d",
    };

    const result = await yahooFinance.historical(symbol, queryOptions);

    return Response.json(result);

  } catch (error) {
    console.error(error);
    return Response.json(
      { error: "Failed to fetch stock data" },
      { status: 500 }
    );
  }
}
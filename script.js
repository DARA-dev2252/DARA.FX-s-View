let widget;

function loadChart(symbol) {
    widget = new TradingView.widget({
        symbol: symbol,
        interval: "15",
        timezone: "Etc/UTC",
        theme: "dark",
        style: "1",
        locale: "en",
        autosize: true,
        hide_top_toolbar: false,
        hide_side_toolbar: false,
        allow_symbol_change: false,
        container_id: "tradingview_chart"
    });
}

function changeSymbol(symbol) {
    const container = document.getElementById("tradingview_chart");
    container.innerHTML = "";
    loadChart(symbol);
}

function setActive(el, symbol) {
    document.querySelectorAll('.symbol').forEach(s => s.classList.remove('active'));
    el.classList.add('active');
    changeSymbol(symbol);
}

/* Default chart */
loadChart("OANDA:XAUUSD");
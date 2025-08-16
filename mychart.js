//--------------------------------------------------------------------------------------------------------------------------------
const canvas = document.getElementById('mychart');
const ctx = canvas.getContext('2d');


var canvasWidth = canvas.width;
var canvasHeight = canvas.height;  // clientWidth,clientHeight : margin,border값 제외 컨텐츠 크기
const XAXIS_PADDING = 15;  //x축 라벨과 x축과의 간격 > 높이에 영향
const YAXIS_PADDING = 40;  //y축 라벨과 y축과의 간격 > 너비에 영향
const TOP_PADDING = 15; //위쪽 라벨 가려짐 방지
const chartHeight = canvasHeight - XAXIS_PADDING - TOP_PADDING ;
const chartWidth = canvasWidth - YAXIS_PADDING;

const xLabels = [30,60,90,120,150];
const yLabels = [0,1000,2000,3000,4000,5000,6000,7000,8000,9000,10000];

const AXIS_COLOR = "rgb(100,100,100)";
const LABEL_FONT_SIZE = 12;

var Data1 = [1200, 3700, 6100, 7000, 8400];
var Data2 = [1500, 2700, 4400, 3200, 9000];
var Data3 = [900, 2200, 7000, 2200, 6000];



//-----------------------------------------------------------------------
drawChart = () => {

    ctx.clearRect(0,0, canvasWidth ,canvasHeight);
    ctx.beginPath(); //경로 새로 생성

    ctx.strokeStyle = AXIS_COLOR;
    ctx.lineWidth = 1;

    ctx.moveTo(YAXIS_PADDING,TOP_PADDING);
    ctx.lineTo(YAXIS_PADDING,chartHeight + TOP_PADDING);

    ctx.lineTo(chartWidth, chartHeight +TOP_PADDING)

    ctx.stroke();

    const xlabelSpacing = chartWidth / (xLabels.length);
    const ylabelSpacing = chartHeight/ (yLabels.length);

    ctx.textBaseline = 'top';
    ctx.textAlign = 'center';
    ctx.font = `${LABEL_FONT_SIZE}px Arial`;

    for(let i =0; i < xLabels.length; i++) {
        ctx.fillText(xLabels[i], YAXIS_PADDING + xlabelSpacing * (i), chartHeight + TOP_PADDING + XAXIS_PADDING / 3);
    }

    ctx.textAlign = 'right'
    ctx.textBaseline = "middle";

    for(let i =1; i < yLabels.length; i++){
        ctx.fillText(yLabels[yLabels.length - i], YAXIS_PADDING - 5 , XAXIS_PADDING + ylabelSpacing *(i));
    }
//-------------
//     ctx.beginPath();
//     ctx.moveTo(YAXIS_PADDING , chartHeight + TOP_PADDING - Data1[0]/100 );
//
//     for( let i =1 ; i< xLabels.length; i++){
//         ctx.lineTo(YAXIS_PADDING + xlabelSpacing*i, (Data1[i]-Data1[i-1])/100);
//     }
//
//     ctx.stroke();
//---------------
    ctx.beginPath();
    ctx.moveTo(YAXIS_PADDING , chartHeight + TOP_PADDING - (Data1[0] * chartHeight / 10000));  //chartHeight/10000: 차트의 단위 높이

    for (let i = 1; i < xLabels.length; i++) {
        ctx.lineTo(YAXIS_PADDING + xlabelSpacing * i, chartHeight + TOP_PADDING - (Data1[i] * chartHeight / 10000));
    }
    ctx.strokeStyle = 'rgb(0, 200, 0)';

    ctx.stroke();
//---------------
    ctx.beginPath();
    ctx.moveTo(YAXIS_PADDING , chartHeight + TOP_PADDING - (Data2[0] * chartHeight / 10000));  //chartHeight/10000: 차트의 단위 높이

    for (let i = 1; i < xLabels.length; i++) {
        ctx.lineTo(YAXIS_PADDING + xlabelSpacing * i, chartHeight + TOP_PADDING - (Data2[i] * chartHeight / 10000));
    }
    ctx.strokeStyle = 'rgb(0, 0, 200)';
    ctx.stroke();
//---------------
    ctx.beginPath();
    ctx.moveTo(YAXIS_PADDING , chartHeight + TOP_PADDING - (Data3[0] * chartHeight / 10000));  //chartHeight/10000: 차트의 단위 높이

    for (let i = 1; i < xLabels.length; i++) {
        ctx.lineTo(YAXIS_PADDING + xlabelSpacing * i, chartHeight + TOP_PADDING - (Data3[i] * chartHeight / 10000));
    }
    ctx.strokeStyle = 'rgb(200, 0, 0)';
    ctx.stroke();
};

drawChart()

//--------------------------------------------------------------------------------------------------------------------------------




canvas.addEventListener('mousemove', (event) => {
    const mousePos = getMousePos(canvas, event);
    // console.log(mousePos);
    if(updateChartPoints(mousePos)){
        console.log(mousePos)
    }

})

function getMousePos(canvas,event){
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.left;
    return {x,y};
}

function isPointInRadius(point, circleCenter, radius){
    const dx = point.x - circleCenter.x;
    const dy = point.y - circleCenter.y;
    return (dx*dx) + (dy*dy) <= radius * radius;
}

function updateChartPoints(mousePos) {
    const pointRadius = 5;
    let isOnLine = false;
    const Data = [Data1, Data2, Data3];
    const colors = ['rgb(0, 200, 0)', 'rgb(0, 0, 200)', 'rgb(200, 0, 0)'];

    ctx.clearRect(0,0, canvasWidth,canvasHeight);
    drawChart();


    for (let i = 0; i < xLabels.length; i++) {
        const xlabelSpacing = chartWidth / (xLabels.length);
        const x = YAXIS_PADDING + xlabelSpacing * i;
        for(let j =0; j< Data.length; j++) {
            const y = chartHeight + TOP_PADDING - (Data[j][i] * chartHeight / 10000);
            const circleCenter = {x, y};

            if (isPointInRadius(mousePos, circleCenter, pointRadius)) {
                isOnLine = true;
                ctx.beginPath();
                ctx.moveTo(YAXIS_PADDING , chartHeight + TOP_PADDING - (Data[j][0] * chartHeight / 10000));

                for (let i = 1; i < xLabels.length; i++) {
                    ctx.lineTo(YAXIS_PADDING + xlabelSpacing * i, chartHeight + TOP_PADDING - (Data[j][i] * chartHeight / 10000));
                }
                ctx.strokeStyle = colors[j];
                ctx.lineWidth = 7;
                ctx.globalAlpha = 0.5; // 투명도 조절
                ctx.stroke();



                // 원 그리기
                ctx.beginPath();
                ctx.arc(x, y, pointRadius, 0, 2 * Math.PI);
                ctx.fillStyle = colors[j];
                ctx.globalAlpha = 1;
                ctx.fill();

                ctx.font = '14px Arial';
                ctx.fillStyle = 'black';
                ctx.textAlign = 'center';
                ctx.fillText(`(${xLabels[i]}, ${Data[j][i]})`, x, y - 20);
                break;

            } else{
                isOnLine = false;
                ctx.beginPath();
                ctx.moveTo(YAXIS_PADDING , chartHeight + TOP_PADDING - (Data[j][0] * chartHeight / 10000));
                for (let k = 1; k < xLabels.length; k++) {
                    ctx.lineTo(YAXIS_PADDING + xlabelSpacing * k, chartHeight + TOP_PADDING - (Data[j][k] * chartHeight / 10000));
                }
                ctx.strokeStyle = colors[j];
                ctx.lineWidth = 1;
                ctx.stroke();

                drawChart();

            }


        }
        if(isOnLine) break;
    }
    return isOnLine;
}




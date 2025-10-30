import { Component, Input, OnChanges } from '@angular/core';
import { getLastDateBasedOnDay } from 'app/main/utils/get-last-date-based-on-day';
import { hoursToTime } from 'app/main/utils/hours-to-time';
import { ApexAxisChartSeries, ApexOptions, NgApexchartsModule } from 'ng-apexcharts';

@Component({
    selector: 'app-area-chart',
    templateUrl: './area-chart.component.html',
    styleUrls: ['./area-chart.component.scss'],
    standalone: true,
    imports: [NgApexchartsModule]
})
export class AreaChartComponent implements OnChanges {
  @Input() series: ApexAxisChartSeries[];
  @Input() max?: number;
  chartOptions: ApexOptions = {
    fill: {
      type: 'solid',
    },
    chart: {
      fontFamily: 'inherit',
      foreColor : 'inherit',
      height: 300,
      type: 'area',
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
    },
    colors     : ['#5D63D0', '#97D024'],
    dataLabels : {
      enabled        : false,
      enabledOnSeries: [0],
      background     : {
          borderWidth: 0
      }
    },
    grid       : {
      borderColor: '#2F3744',
      xaxis: {
        lines: {
          show: true,
        },
      },
      yaxis: {
        lines: {
          show: true,
        },
      },
    },
    legend     : {
      show: false
    },
    plotOptions: {
      bar: {
          columnWidth: '75%'
      }
    },
    states     : {
      hover: {
          filter: {
              type : 'darken',
              value: 0.75
          }
      }
    },
    stroke     : {
      width: [3, 0]
    },
    tooltip: {
      theme       : 'dark',
      style: {
        fontSize: '1em'
      },
      custom: function ({ w }) {
        const [kpi] = w.globals.seriesNames;
        let title = w.globals.tooltip.tooltipTitle;
        const day = title.textContent;
        title.textContent = getLastDateBasedOnDay(day);
        let items = "";
        w.globals.tooltip.ttItems.forEach(x => {
          let yValue = x.querySelector('.apexcharts-tooltip-text-y-value');
          switch (kpi) {
            case 'Disponibilidad':
            case 'Utilización':
              yValue.textContent = `${yValue.textContent}%`;
              break;
            case 'TMEF':
            case 'TMPR':
              yValue.textContent = hoursToTime(yValue.textContent);
              break;
            default:
              break;
          }
          const html = `<div class="apexcharts-tooltip-series-group apexcharts-active" style="order: 1; display: flex;">${x.innerHTML}</div>`;
          items = items + html;
        });
        return title.outerHTML + items;
      }
    },
    xaxis      : {
      axisBorder: {
          show: false
      },
      axisTicks : {
          color: '#2F3744'
      },
      labels    : {
          style: {
              colors: '#8292AA'
          }
      },
      tooltip   : {
          enabled: false
      }
    },
    yaxis : {
      min: 0,
      labels: {
          offsetX: -16,
          style  : {
              colors: '#8292AA'
          }
      },
    }
  };

  ngOnChanges(changes): void {
    if (changes.max) {
      this.chartOptions.yaxis = {
        ...this.chartOptions.yaxis,
        max: changes.max.currentValue,
      };
    }
  }
}

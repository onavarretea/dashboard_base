import { Component, Input, OnChanges } from '@angular/core';
import { ChartData } from 'app/main/interfaces/chart-data';
import { getLastDateBasedOnDay } from 'app/main/utils/get-last-date-based-on-day';
import { hoursToTime } from 'app/main/utils/hours-to-time';
import { ApexOptions, NgApexchartsModule } from 'ng-apexcharts';

@Component({
    selector: 'app-bar-chart-with-goals',
    templateUrl: './bar-chart-with-goals.component.html',
    standalone: true,
    imports: [NgApexchartsModule],
})
export class BarChartWithGoalsComponent implements OnChanges {
  @Input() name: string;
  @Input() data: ChartData[];
  @Input() max?: number;
  chartOptions: ApexOptions = {
    chart: {
      fontFamily: 'inherit',
      foreColor : 'inherit',
      type: 'bar',
      height: 430,
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
    },
    colors     : ['#718194', '#48576C'],
    dataLabels : {
      enabled        : false,
      enabledOnSeries: [0],
      background     : {
          borderWidth: 0
      }
    },
    grid       : {
      borderColor: '#2F3744'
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
      followCursor: true,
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

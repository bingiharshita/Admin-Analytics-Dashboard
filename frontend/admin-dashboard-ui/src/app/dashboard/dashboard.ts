import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {
totalUsers = 0;
adminCount = 0;
userCount = 0;

barChart: any;
pieChart: any;
salesLineChart: any;
salesPieChart: any;
lineChart: any;
 constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) {}

  ngOnInit(): void {
    const token = localStorage.getItem('token');
    if (!token) return;

    this.http.get<any>('http://localhost:5001/api/analytics/stats', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }).subscribe({
      next: (data) => {
        console.log('Dashboard data:', data);

        this.totalUsers = data.totalUsers;
        this.adminCount = data.adminCount;
        this.userCount = data.userCount;

        this.cdr.detectChanges();   // 🔑 force UI update
        this.renderCharts();
      },
      error: (err) => {
        console.error('Dashboard API error', err);
      }
    });
  }

  renderCharts() {
  if (this.barChart) this.barChart.destroy();
  if (this.pieChart) this.pieChart.destroy();
  if (this.lineChart) this.lineChart.destroy();
  if (this.salesLineChart) this.salesLineChart.destroy();
  if (this.salesPieChart) this.salesPieChart.destroy();
this.barChart = new Chart('barChart', {
    type: 'bar',
    data: {
      labels: ['Total Users', 'Admins', 'Users'],
      datasets: [{
        label: 'Users',
        data: [this.totalUsers, this.adminCount, this.userCount]
      }]
    }
  });
this.pieChart = new Chart('pieChart', {
    type: 'pie',
    data: {
      labels: ['Admins', 'Users'],
      datasets: [{
        data: [this.adminCount, this.userCount]
      }]
    }
  });
this.lineChart = new Chart('lineChart', {
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [{
        label: 'User Growth',
        data: [1, 2, 3, 4, 4, this.totalUsers],
        tension: 0.4
      }]
    }
  });
  this.salesLineChart = new Chart('salesLineChart', {
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [{
        label: 'Sales (₹)',
        data: [12000, 18000, 15000, 22000, 26000, 30000],
        borderColor: '#28a745',
        backgroundColor: 'rgba(40,167,69,0.2)',
        tension: 0.4,
        fill: true
      }]
    }
  });
this.salesPieChart = new Chart('salesPieChart', {
    type: 'doughnut',
    data: {
      labels: ['Subscriptions', 'Ads', 'Services'],
      datasets: [{
        data: [60, 25, 15],
        backgroundColor: ['#007bff', '#ffc107', '#17a2b8']
      }]
    }
  });
}

logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/']);
  }
}

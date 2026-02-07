import {
  DollarSign,
  Users,
  ScanFace,
  Activity,
  Calendar,
  Download,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react"

import { storeStats, recentSales } from "@/lib/mock-data"
import { RevenueChart } from "@/components/charts/revenue-chart"
import { FaceShapeChart } from "@/components/charts/face-shape-chart"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8 p-8 max-w-[1600px] mx-auto">
      {/* Section A: Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Overview of store performance and AI analytics.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2 bg-background">
            <Calendar className="h-4 w-4" />
            <span>Jan 20, 2024 - Feb 20, 2024</span>
          </Button>
          <Button className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
            <Download className="h-4 w-4" />
            <span>Download Report</span>
          </Button>
        </div>
      </div>

      {/* Section B: KPI Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {/* Total Revenue */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{storeStats.totalRevenue.value}</div>
            <p className="text-xs text-muted-foreground mt-1 flex items-center">
              <span className={storeStats.totalRevenue.trend === 'up' ? "text-green-500 flex items-center" : "text-red-500 flex items-center"}>
                 {storeStats.totalRevenue.trend === 'up' ? <ArrowUpRight className="h-3 w-3 mr-1" /> : <ArrowDownRight className="h-3 w-3 mr-1" />}
                 {storeStats.totalRevenue.change}
              </span>
              <span className="ml-1">from last month</span>
            </p>
          </CardContent>
        </Card>

        {/* Active Clients */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Clients</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{storeStats.activeClients.value}</div>
            <p className="text-xs text-muted-foreground mt-1 flex items-center">
              <span className={storeStats.activeClients.trend === 'up' ? "text-green-500 flex items-center" : "text-red-500 flex items-center"}>
                 {storeStats.activeClients.trend === 'up' ? <ArrowUpRight className="h-3 w-3 mr-1" /> : <ArrowDownRight className="h-3 w-3 mr-1" />}
                 {storeStats.activeClients.change}
              </span>
              <span className="ml-1">from last month</span>
            </p>
          </CardContent>
        </Card>

        {/* AI Scans */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">AI Consultations</CardTitle>
            <ScanFace className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{storeStats.aiScans.value}</div>
             <p className="text-xs text-muted-foreground mt-1 flex items-center">
              <span className={storeStats.aiScans.trend === 'up' ? "text-green-500 flex items-center" : "text-red-500 flex items-center"}>
                 {storeStats.aiScans.trend === 'up' ? <ArrowUpRight className="h-3 w-3 mr-1" /> : <ArrowDownRight className="h-3 w-3 mr-1" />}
                 {storeStats.aiScans.change}
              </span>
              <span className="ml-1">this month</span>
            </p>
          </CardContent>
        </Card>

        {/* Pending Orders */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending Orders</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{storeStats.pendingOrders.value}</div>
             <p className="text-xs text-muted-foreground mt-1 flex items-center">
              <span className={storeStats.pendingOrders.trend === 'up' ? "text-green-500 flex items-center" : "text-red-500 flex items-center"}>
                 {storeStats.pendingOrders.trend === 'up' ? <ArrowUpRight className="h-3 w-3 mr-1" /> : <ArrowDownRight className="h-3 w-3 mr-1" />}
                 {storeStats.pendingOrders.change}
              </span>
              <span className="ml-1">from last week</span>
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Section C: Analytics */}
      <div className="grid gap-6 md:grid-cols-7">
        <Card className="col-span-1 md:col-span-4 shadow-sm">
          <CardHeader>
            <CardTitle>Revenue Overview</CardTitle>
            <CardDescription>Monthly revenue breakdown for the current year.</CardDescription>
          </CardHeader>
          <CardContent className="pl-0">
            <RevenueChart />
          </CardContent>
        </Card>
        <Card className="col-span-1 md:col-span-3 shadow-sm">
          <CardHeader>
            <CardTitle>AI Face Morphology</CardTitle>
            <CardDescription>Distribution of detected face shapes.</CardDescription>
          </CardHeader>
          <CardContent>
            <FaceShapeChart />
          </CardContent>
        </Card>
      </div>

      {/* Section D: Recent Activity */}
      <Card className="shadow-sm">
        <CardHeader>
           <CardTitle>Recent Sales</CardTitle>
           <CardDescription>Latest transactions and AI consultations.</CardDescription>
        </CardHeader>
        <CardContent>
           <div className="space-y-6">
             {recentSales.map((sale) => (
                <div key={sale.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b last:border-0 last:pb-0">
                   <div className="flex items-center gap-4">
                      <Avatar className="h-9 w-9">
                        <AvatarImage src="/placeholder-user.jpg" alt={sale.name} />
                        <AvatarFallback>{sale.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div className="space-y-1">
                         <p className="text-sm font-medium leading-none">{sale.name}</p>
                         <p className="text-xs text-muted-foreground">{sale.email}</p>
                      </div>
                      <div className="hidden sm:flex items-center gap-2 ml-4">
                        <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-indigo-50 text-indigo-700 hover:bg-indigo-100">
                           <ScanFace className="h-3 w-3 mr-1" />
                           {sale.faceShape}
                        </span>
                      </div>
                   </div>

                   {/* Mobile View for Face Shape */}
                   <div className="sm:hidden flex items-center gap-2 pl-13">
                        <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-indigo-50 text-indigo-700 hover:bg-indigo-100">
                           <ScanFace className="h-3 w-3 mr-1" />
                           {sale.faceShape}
                        </span>
                   </div>

                   <div className="flex items-center justify-between sm:justify-end gap-4 text-sm pl-13 sm:pl-0">
                      <div className="font-medium">{sale.amount}</div>
                      <div className={`text-xs px-2.5 py-0.5 rounded-full border font-medium ${
                        sale.status === 'Completed' ? 'bg-green-50 text-green-700 border-green-200' :
                        sale.status === 'Processing' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                        'bg-yellow-50 text-yellow-700 border-yellow-200'
                      }`}>
                         {sale.status}
                      </div>
                   </div>
                </div>
             ))}
           </div>
        </CardContent>
      </Card>
    </div>
  )
}

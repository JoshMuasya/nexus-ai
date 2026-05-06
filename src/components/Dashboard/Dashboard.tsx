import React from 'react'
import DashboardHeader from './DashboardHeader'
import DashboardStats from './DashboardStats'
import DashboardCards from './DashboardCards'
import DashboardActivity from './DashboardActivity'

const Dashboard = () => {
    return (
        <div className="p-6 md:p-8 space-y-8 max-w-[1600px] mx-auto">
            <DashboardHeader />
            <DashboardCards />
            <DashboardStats />
            <DashboardActivity />
        </div>
    )
}

export default Dashboard
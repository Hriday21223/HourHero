import React from 'react';
import { 
  Sprout, 
  Timer, 
  Medal, 
  Utensils, 
  BookOpen, 
  Trees, 
  Mountain, 
  Waves, 
  Star,
  Award,
  Plus
} from 'lucide-react';
import { 
  Button, 
  Card, 
  StatCard, 
  ProgressBar, 
  ActivityItem, 
  OpportunityItem, 
  Badge 
} from '../components';

const Dashboard = () => {
  return (
    <div className="max-w-content mx-auto px-6 py-8">
      {/* Welcome Banner */}
      <Card className="mb-8 bg-primary-50 border-primary-100" accent>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-h2 text-primary-700">Good morning, John!</h1>
            <p className="text-body text-primary-600 mt-1">You're 8 hours ahead of last month. Keep it up! 🌱</p>
          </div>
          <Button variant="primary" className="gap-2">
            <Plus size={20} />
            Log Hours
          </Button>
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard 
          icon={Sprout} 
          value="48" 
          label="hours this month" 
          trend="up" 
          trendValue="20% vs last month" 
        />
        <StatCard 
          icon={Timer} 
          value="12" 
          label="hours this week" 
          trend="up" 
          trendValue="on track 🎯" 
        />
        <StatCard 
          icon={Medal} 
          value="3" 
          label="badges earned" 
          trendValue="→ View all" 
        />
      </div>

      {/* Goal Progress */}
      <Card className="mb-8" elevated>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-h3 text-neutral-800">Monthly Goal: 60 hours</h3>
          <span className="text-body-sm text-neutral-500">18 days left</span>
        </div>
        <ProgressBar value={48} max={60} label="Progress" />
        <div className="flex justify-between mt-8">
          <Button variant="ghost" size="sm">Log Hours →</Button>
          <Button variant="ghost" size="sm">View All →</Button>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Recent Activity */}
        <Card elevated>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-h3 text-neutral-800">Recent Activity</h3>
            <Button variant="ghost" size="sm">See all →</Button>
          </div>
          <div className="space-y-1">
            <ActivityItem 
              icon={Utensils}
              title="Food Bank"
              subtitle="Riverdale Community Center"
              hours={3.0}
              status="Verified"
              date="Jun 13"
              relativeDate="2 days ago"
            />
            <ActivityItem 
              icon={BookOpen}
              title="Youth Tutoring"
              subtitle="Lincoln Elementary"
              hours={2.0}
              status="Pending"
              date="Today"
              relativeDate="Just now"
            />
            <ActivityItem 
              icon={Trees}
              title="Park Cleanup"
              subtitle="Riverside Park"
              hours={4.5}
              status="Verified"
              date="Jun 11"
              relativeDate="4 days ago"
            />
          </div>
        </Card>

        {/* Quick Stats */}
        <Card elevated>
          <h3 className="text-h3 text-neutral-800 mb-6">Quick Stats</h3>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-caption text-neutral-400 uppercase tracking-wider font-bold mb-1">This Year</p>
              <p className="text-h4 text-neutral-800">248 hours logged</p>
            </div>
            <div>
              <p className="text-caption text-neutral-400 uppercase tracking-wider font-bold mb-1">Top Organization</p>
              <p className="text-h4 text-neutral-800 truncate">Riverdale Community Ctr</p>
            </div>
            <div>
              <p className="text-caption text-neutral-400 uppercase tracking-wider font-bold mb-1">Longest Streak</p>
              <p className="text-h4 text-neutral-800">14 consecutive weeks</p>
            </div>
            <div>
              <p className="text-caption text-neutral-400 uppercase tracking-wider font-bold mb-1">Total Impact</p>
              <p className="text-h4 text-neutral-800">124 people helped</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Upcoming Opportunities */}
      <Card className="mb-8" elevated>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-h3 text-neutral-800">Upcoming Opportunities</h3>
          <Button variant="ghost" size="sm">View all opportunities →</Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <OpportunityItem 
            icon={Mountain}
            title="Park Cleanup"
            time="Sat 9am-12pm"
            spots={5}
          />
          <OpportunityItem 
            icon={BookOpen}
            title="Math Tutoring"
            time="Mon 4-6pm"
            spots={2}
          />
          <OpportunityItem 
            icon={Waves}
            title="Beach Cleanup"
            time="Sun 8-11am"
            spots={8}
          />
        </div>
      </Card>

      {/* Recent Badges */}
      <Card elevated>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-h3 text-neutral-800">Recent Badges</h3>
          <Button variant="ghost" size="sm">View all →</Button>
        </div>
        <div className="flex flex-wrap gap-8 justify-around md:justify-start">
          <Badge icon={Star} label="50hrs" status="earned" />
          <Badge icon={Award} label="100hrs" status="earned" />
          <Badge icon={Star} label="200hrs" status="earned" />
          <Badge icon={Medal} label="500hrs" status="locked" />
          <Badge icon={Medal} label="1000hrs" status="locked" />
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;

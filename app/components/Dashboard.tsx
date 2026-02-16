import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { BookOpen, Clock, Target, TrendingUp, Calendar, CheckCircle2 } from "lucide-react";

interface DashboardProps {
  onNavigate: (view: string) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const upcomingTasks = [
    { id: 1, title: "Physics Assignment", course: "Physics 101", due: "Tomorrow", priority: "high" },
    { id: 2, title: "Essay Draft", course: "English Literature", due: "Feb 18", priority: "medium" },
    { id: 3, title: "Math Quiz Prep", course: "Calculus II", due: "Feb 20", priority: "high" },
    { id: 4, title: "Lab Report", course: "Chemistry", due: "Feb 22", priority: "low" },
  ];

  const studyStats = [
    { label: "Study Hours Today", value: "3.5", icon: Clock, color: "text-blue-600" },
    { label: "Tasks Completed", value: "8/12", icon: CheckCircle2, color: "text-green-600" },
    { label: "Active Courses", value: "5", icon: BookOpen, color: "text-purple-600" },
    { label: "Weekly Goal", value: "78%", icon: Target, color: "text-orange-600" },
  ];

  const recentSessions = [
    { course: "Calculus II", duration: "45 min", topic: "Integration" },
    { course: "Physics 101", duration: "30 min", topic: "Thermodynamics" },
    { course: "Chemistry", duration: "60 min", topic: "Organic Compounds" },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div>
        <h2 className="text-3xl mb-2">Welcome back, Student!</h2>
        <p className="text-muted-foreground">Here's your study overview for today</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {studyStats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm">{stat.label}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Upcoming Tasks */}
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Tasks</CardTitle>
            <CardDescription>Your assignments and deadlines</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingTasks.map((task) => (
              <div key={task.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="space-y-1">
                  <p className="font-medium">{task.title}</p>
                  <p className="text-sm text-muted-foreground">{task.course}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={task.priority === "high" ? "destructive" : task.priority === "medium" ? "default" : "secondary"}>
                    {task.due}
                  </Badge>
                </div>
              </div>
            ))}
            <Button variant="outline" className="w-full" onClick={() => onNavigate("tasks")}>
              View All Tasks
            </Button>
          </CardContent>
        </Card>

        {/* Recent Study Sessions */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Study Sessions</CardTitle>
            <CardDescription>Your last study activities</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentSessions.map((session, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="space-y-1">
                  <p className="font-medium">{session.course}</p>
                  <p className="text-sm text-muted-foreground">{session.topic}</p>
                </div>
                <Badge variant="outline">{session.duration}</Badge>
              </div>
            ))}
            <Button variant="outline" className="w-full" onClick={() => onNavigate("timer")}>
              Start New Session
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Weekly Progress */}
      <Card>
        <CardHeader>
          <CardTitle>Weekly Study Progress</CardTitle>
          <CardDescription>25 hours / 32 hours goal</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Progress value={78} className="w-full" />
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <TrendingUp className="h-4 w-4 text-green-600" />
            <span>You're 12% ahead of last week!</span>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-3">
        <Button onClick={() => onNavigate("timer")} className="h-24">
          <div className="flex flex-col items-center gap-2">
            <Clock className="h-6 w-6" />
            <span>Start Study Timer</span>
          </div>
        </Button>
        <Button onClick={() => onNavigate("courses")} variant="outline" className="h-24">
          <div className="flex flex-col items-center gap-2">
            <BookOpen className="h-6 w-6" />
            <span>My Courses</span>
          </div>
        </Button>
        <Button onClick={() => onNavigate("notes")} variant="outline" className="h-24">
          <div className="flex flex-col items-center gap-2">
            <Calendar className="h-6 w-6" />
            <span>Quick Notes</span>
          </div>
        </Button>
      </div>
    </div>
  );
}

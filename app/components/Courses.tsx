import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { BookOpen, Users, Clock, TrendingUp, Plus } from "lucide-react";

export function Courses() {
  const courses = [
    {
      id: 1,
      name: "Calculus II",
      code: "MATH 202",
      professor: "Dr. Johnson",
      schedule: "Mon, Wed, Fri 10:00 AM",
      progress: 65,
      grade: "A-",
      color: "bg-blue-500",
      studyHours: 24,
      assignments: 3,
    },
    {
      id: 2,
      name: "Physics 101",
      code: "PHYS 101",
      professor: "Dr. Smith",
      schedule: "Tue, Thu 2:00 PM",
      progress: 58,
      grade: "B+",
      color: "bg-purple-500",
      studyHours: 18,
      assignments: 2,
    },
    {
      id: 3,
      name: "Chemistry",
      code: "CHEM 301",
      professor: "Dr. Williams",
      schedule: "Mon, Wed 1:00 PM",
      progress: 72,
      grade: "A",
      color: "bg-green-500",
      studyHours: 32,
      assignments: 1,
    },
    {
      id: 4,
      name: "English Literature",
      code: "ENG 205",
      professor: "Prof. Anderson",
      schedule: "Tue, Thu 11:00 AM",
      progress: 80,
      grade: "A",
      color: "bg-orange-500",
      studyHours: 28,
      assignments: 4,
    },
    {
      id: 5,
      name: "Computer Science",
      code: "CS 250",
      professor: "Dr. Lee",
      schedule: "Fri 3:00 PM",
      progress: 45,
      grade: "B",
      color: "bg-red-500",
      studyHours: 15,
      assignments: 5,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl mb-2">My Courses</h2>
          <p className="text-muted-foreground">Manage your enrolled courses and track progress</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Course
        </Button>
      </div>

      {/* Semester Overview */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Courses</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">5</div>
            <p className="text-xs text-muted-foreground">Spring 2026</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Study Hours</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">117h</div>
            <p className="text-xs text-muted-foreground">This semester</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Average Grade</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">3.65</div>
            <p className="text-xs text-muted-foreground">GPA</p>
          </CardContent>
        </Card>
      </div>

      {/* Courses Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {courses.map((course) => (
          <Card key={course.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${course.color}`}></div>
                    <CardTitle>{course.name}</CardTitle>
                  </div>
                  <CardDescription>{course.code}</CardDescription>
                </div>
                <Badge variant="outline">{course.grade}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Course Progress</span>
                  <span>{course.progress}%</span>
                </div>
                <Progress value={course.progress} />
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="space-y-1">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Users className="h-4 w-4 mr-1" />
                    Professor
                  </div>
                  <p className="text-sm">{course.professor}</p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Clock className="h-4 w-4 mr-1" />
                    Schedule
                  </div>
                  <p className="text-sm">{course.schedule}</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t">
                <div className="text-sm">
                  <span className="text-muted-foreground">Study Hours: </span>
                  <span>{course.studyHours}h</span>
                </div>
                <div className="text-sm">
                  <span className="text-muted-foreground">Assignments: </span>
                  <span>{course.assignments}</span>
                </div>
              </div>

              <Button variant="outline" className="w-full">
                View Details
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

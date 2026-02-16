import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { TrendingUp, TrendingDown, Minus, Award } from "lucide-react";

export function Grades() {
  const courses = [
    {
      id: 1,
      name: "Calculus II",
      code: "MATH 202",
      currentGrade: 88,
      letterGrade: "A-",
      trend: "up",
      credits: 4,
      assignments: [
        { name: "Midterm Exam", grade: 92, weight: 30 },
        { name: "Assignment 1", grade: 85, weight: 15 },
        { name: "Assignment 2", grade: 88, weight: 15 },
        { name: "Quiz 1", grade: 90, weight: 10 },
      ],
    },
    {
      id: 2,
      name: "Physics 101",
      code: "PHYS 101",
      currentGrade: 82,
      letterGrade: "B+",
      trend: "up",
      credits: 4,
      assignments: [
        { name: "Lab Report 1", grade: 85, weight: 20 },
        { name: "Midterm Exam", grade: 78, weight: 30 },
        { name: "Assignment 1", grade: 88, weight: 15 },
      ],
    },
    {
      id: 3,
      name: "Chemistry",
      code: "CHEM 301",
      currentGrade: 93,
      letterGrade: "A",
      trend: "stable",
      credits: 3,
      assignments: [
        { name: "Lab Report 1", grade: 95, weight: 25 },
        { name: "Midterm Exam", grade: 90, weight: 30 },
        { name: "Quiz 1", grade: 92, weight: 10 },
      ],
    },
    {
      id: 4,
      name: "English Literature",
      code: "ENG 205",
      currentGrade: 91,
      letterGrade: "A",
      trend: "up",
      credits: 3,
      assignments: [
        { name: "Essay 1", grade: 88, weight: 25 },
        { name: "Midterm Exam", grade: 94, weight: 30 },
        { name: "Presentation", grade: 92, weight: 15 },
      ],
    },
    {
      id: 5,
      name: "Computer Science",
      code: "CS 250",
      currentGrade: 78,
      letterGrade: "B",
      trend: "down",
      credits: 4,
      assignments: [
        { name: "Project 1", grade: 82, weight: 30 },
        { name: "Midterm Exam", grade: 75, weight: 25 },
        { name: "Assignment 1", grade: 80, weight: 15 },
      ],
    },
  ];

  const calculateGPA = () => {
    const totalPoints = courses.reduce((sum, course) => sum + (course.currentGrade / 25) * course.credits, 0);
    const totalCredits = courses.reduce((sum, course) => sum + course.credits, 0);
    return (totalPoints / totalCredits).toFixed(2);
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-4 w-4 text-green-600" />;
      case "down":
        return <TrendingDown className="h-4 w-4 text-red-600" />;
      default:
        return <Minus className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getGradeColor = (grade: number) => {
    if (grade >= 90) return "text-green-600";
    if (grade >= 80) return "text-blue-600";
    if (grade >= 70) return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl mb-2">Grades & Performance</h2>
        <p className="text-muted-foreground">Track your academic performance across all courses</p>
      </div>

      {/* Overall Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Current GPA</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{calculateGPA()}</div>
            <p className="text-xs text-muted-foreground">Out of 4.0</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Credits</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">18</div>
            <p className="text-xs text-muted-foreground">This semester</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Average Grade</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">86.4%</div>
            <p className="text-xs text-muted-foreground">Across all courses</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-600" />
              <span className="text-2xl">+2.3%</span>
            </div>
            <p className="text-xs text-muted-foreground">From last month</p>
          </CardContent>
        </Card>
      </div>

      {/* Course Grades */}
      <div className="space-y-4">
        {courses.map((course) => (
          <Card key={course.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle>{course.name}</CardTitle>
                  <CardDescription>{course.code} • {course.credits} Credits</CardDescription>
                </div>
                <div className="flex items-center gap-3">
                  {getTrendIcon(course.trend)}
                  <div className="text-right">
                    <div className={`text-2xl ${getGradeColor(course.currentGrade)}`}>
                      {course.currentGrade}%
                    </div>
                    <Badge variant="outline">{course.letterGrade}</Badge>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Course Progress</span>
                  <span>{course.currentGrade}%</span>
                </div>
                <Progress value={course.currentGrade} />
              </div>

              {/* Assignment Breakdown */}
              <div className="space-y-3 pt-2">
                <p className="text-sm font-medium">Assignment Breakdown</p>
                {course.assignments.map((assignment, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex-1">
                      <p className="text-sm font-medium">{assignment.name}</p>
                      <p className="text-xs text-muted-foreground">Weight: {assignment.weight}%</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className={`text-lg ${getGradeColor(assignment.grade)}`}>
                          {assignment.grade}%
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

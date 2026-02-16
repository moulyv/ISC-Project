import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Checkbox } from "./ui/checkbox";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Plus, Calendar, Flag, CheckCircle2 } from "lucide-react";

export function Tasks() {
  const [newTask, setNewTask] = useState("");

  const tasks = [
    {
      id: 1,
      title: "Complete Physics Assignment Chapter 5",
      course: "Physics 101",
      due: "Tomorrow",
      priority: "high",
      completed: false,
      type: "assignment",
    },
    {
      id: 2,
      title: "Essay Draft - Shakespeare Analysis",
      course: "English Literature",
      due: "Feb 18",
      priority: "medium",
      completed: false,
      type: "assignment",
    },
    {
      id: 3,
      title: "Study for Math Quiz",
      course: "Calculus II",
      due: "Feb 20",
      priority: "high",
      completed: false,
      type: "study",
    },
    {
      id: 4,
      title: "Lab Report - Chemical Reactions",
      course: "Chemistry",
      due: "Feb 22",
      priority: "low",
      completed: false,
      type: "assignment",
    },
    {
      id: 5,
      title: "Code Review Preparation",
      course: "Computer Science",
      due: "Feb 16",
      priority: "medium",
      completed: false,
      type: "study",
    },
    {
      id: 6,
      title: "Read Chapter 8-10",
      course: "English Literature",
      due: "Feb 19",
      priority: "low",
      completed: true,
      type: "reading",
    },
    {
      id: 7,
      title: "Practice Problems Set 3",
      course: "Calculus II",
      due: "Feb 15",
      priority: "medium",
      completed: true,
      type: "study",
    },
  ];

  const activeTasks = tasks.filter((task) => !task.completed);
  const completedTasks = tasks.filter((task) => task.completed);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "destructive";
      case "medium":
        return "default";
      case "low":
        return "secondary";
      default:
        return "outline";
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl mb-2">Tasks & Assignments</h2>
        <p className="text-muted-foreground">Track your assignments and study tasks</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Active Tasks</CardTitle>
            <Flag className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{activeTasks.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Due This Week</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">3</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Completed</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{completedTasks.length}</div>
          </CardContent>
        </Card>
      </div>

      {/* Add New Task */}
      <Card>
        <CardHeader>
          <CardTitle>Add New Task</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="Enter task title..."
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              className="flex-1"
            />
            <Select defaultValue="calculus">
              <SelectTrigger className="w-[200px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="calculus">Calculus II</SelectItem>
                <SelectItem value="physics">Physics 101</SelectItem>
                <SelectItem value="chemistry">Chemistry</SelectItem>
                <SelectItem value="literature">English Literature</SelectItem>
                <SelectItem value="cs">Computer Science</SelectItem>
              </SelectContent>
            </Select>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Tasks List */}
      <Tabs defaultValue="active">
        <TabsList>
          <TabsTrigger value="active">Active ({activeTasks.length})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({completedTasks.length})</TabsTrigger>
          <TabsTrigger value="all">All Tasks</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-4 mt-6">
          {activeTasks.map((task) => (
            <Card key={task.id}>
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <Checkbox id={`task-${task.id}`} />
                  <div className="flex-1 space-y-2">
                    <div className="flex items-start justify-between gap-4">
                      <label htmlFor={`task-${task.id}`} className="font-medium cursor-pointer">
                        {task.title}
                      </label>
                      <Badge variant={getPriorityColor(task.priority)}>
                        {task.priority}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>{task.course}</span>
                      <span>•</span>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>Due: {task.due}</span>
                      </div>
                      <span>•</span>
                      <Badge variant="outline" className="capitalize">
                        {task.type}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="completed" className="space-y-4 mt-6">
          {completedTasks.map((task) => (
            <Card key={task.id} className="opacity-60">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <Checkbox id={`task-${task.id}`} checked />
                  <div className="flex-1 space-y-2">
                    <div className="flex items-start justify-between gap-4">
                      <label htmlFor={`task-${task.id}`} className="font-medium line-through cursor-pointer">
                        {task.title}
                      </label>
                      <Badge variant={getPriorityColor(task.priority)}>
                        {task.priority}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>{task.course}</span>
                      <span>•</span>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>Due: {task.due}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="all" className="space-y-4 mt-6">
          {tasks.map((task) => (
            <Card key={task.id} className={task.completed ? "opacity-60" : ""}>
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <Checkbox id={`task-${task.id}`} checked={task.completed} />
                  <div className="flex-1 space-y-2">
                    <div className="flex items-start justify-between gap-4">
                      <label
                        htmlFor={`task-${task.id}`}
                        className={`font-medium cursor-pointer ${task.completed ? "line-through" : ""}`}
                      >
                        {task.title}
                      </label>
                      <Badge variant={getPriorityColor(task.priority)}>
                        {task.priority}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>{task.course}</span>
                      <span>•</span>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>Due: {task.due}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}

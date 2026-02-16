import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Progress } from "./ui/progress";
import { Play, Pause, RotateCcw, Coffee } from "lucide-react";

export function StudyTimer() {
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<"study" | "break">("study");
  const [selectedCourse, setSelectedCourse] = useState("calculus");

  const totalSeconds = mode === "study" ? 25 * 60 : 5 * 60;
  const currentSeconds = minutes * 60 + seconds;
  const progress = ((totalSeconds - currentSeconds) / totalSeconds) * 100;

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive && (minutes > 0 || seconds > 0)) {
      interval = setInterval(() => {
        if (seconds === 0) {
          if (minutes === 0) {
            setIsActive(false);
            // Timer finished
          } else {
            setMinutes(minutes - 1);
            setSeconds(59);
          }
        } else {
          setSeconds(seconds - 1);
        }
      }, 1000);
    } else if (!isActive && interval) {
      clearInterval(interval);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, minutes, seconds]);

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    if (mode === "study") {
      setMinutes(25);
      setSeconds(0);
    } else {
      setMinutes(5);
      setSeconds(0);
    }
  };

  const switchMode = (newMode: "study" | "break") => {
    setMode(newMode);
    setIsActive(false);
    if (newMode === "study") {
      setMinutes(25);
      setSeconds(0);
    } else {
      setMinutes(5);
      setSeconds(0);
    }
  };

  const courses = [
    { id: "calculus", name: "Calculus II" },
    { id: "physics", name: "Physics 101" },
    { id: "chemistry", name: "Chemistry" },
    { id: "literature", name: "English Literature" },
    { id: "cs", name: "Computer Science" },
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h2 className="text-3xl mb-2">Study Timer</h2>
        <p className="text-muted-foreground">Focus on your studies with the Pomodoro technique</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Current Session</CardTitle>
          <CardDescription>Select a course and start your focused study session</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Course Selection */}
          <div className="space-y-2">
            <label className="text-sm">Study Course</label>
            <Select value={selectedCourse} onValueChange={setSelectedCourse}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {courses.map((course) => (
                  <SelectItem key={course.id} value={course.id}>
                    {course.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Mode Toggle */}
          <div className="flex gap-2">
            <Button
              variant={mode === "study" ? "default" : "outline"}
              className="flex-1"
              onClick={() => switchMode("study")}
            >
              Study (25 min)
            </Button>
            <Button
              variant={mode === "break" ? "default" : "outline"}
              className="flex-1"
              onClick={() => switchMode("break")}
            >
              <Coffee className="h-4 w-4 mr-2" />
              Break (5 min)
            </Button>
          </div>

          {/* Timer Display */}
          <div className="text-center py-8">
            <div className="text-7xl mb-4 font-mono">
              {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
            </div>
            <Progress value={progress} className="w-full mb-6" />
            
            {/* Controls */}
            <div className="flex justify-center gap-4">
              <Button size="lg" onClick={toggleTimer}>
                {isActive ? (
                  <>
                    <Pause className="h-5 w-5 mr-2" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="h-5 w-5 mr-2" />
                    Start
                  </>
                )}
              </Button>
              <Button size="lg" variant="outline" onClick={resetTimer}>
                <RotateCcw className="h-5 w-5 mr-2" />
                Reset
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Today's Sessions */}
      <Card>
        <CardHeader>
          <CardTitle>Today's Completed Sessions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { course: "Calculus II", sessions: 2, time: "50 min" },
              { course: "Physics 101", sessions: 1, time: "25 min" },
              { course: "Chemistry", sessions: 2, time: "50 min" },
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">{item.course}</p>
                  <p className="text-sm text-muted-foreground">{item.sessions} sessions</p>
                </div>
                <div className="text-sm text-muted-foreground">{item.time}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

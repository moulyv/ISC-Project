import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Plus, Search, Edit, Trash2, Tag } from "lucide-react";

export function Notes() {
  const [searchQuery, setSearchQuery] = useState("");

  const notes = [
    {
      id: 1,
      title: "Integration Techniques",
      course: "Calculus II",
      content: "Key methods: substitution, integration by parts, partial fractions...",
      tags: ["math", "formulas"],
      date: "Feb 12, 2026",
      color: "blue",
    },
    {
      id: 2,
      title: "Thermodynamics Laws",
      course: "Physics 101",
      content: "First Law: Energy cannot be created or destroyed. Second Law: Entropy...",
      tags: ["physics", "theory"],
      date: "Feb 11, 2026",
      color: "purple",
    },
    {
      id: 3,
      title: "Organic Chemistry Reactions",
      course: "Chemistry",
      content: "Addition, elimination, substitution reactions and their mechanisms...",
      tags: ["chemistry", "reactions"],
      date: "Feb 10, 2026",
      color: "green",
    },
    {
      id: 4,
      title: "Shakespeare's Themes",
      course: "English Literature",
      content: "Common themes: Love, power, betrayal, revenge, fate vs free will...",
      tags: ["literature", "analysis"],
      date: "Feb 9, 2026",
      color: "orange",
    },
    {
      id: 5,
      title: "Data Structures Overview",
      course: "Computer Science",
      content: "Arrays, linked lists, stacks, queues, trees, graphs - time complexity...",
      tags: ["cs", "algorithms"],
      date: "Feb 8, 2026",
      color: "red",
    },
    {
      id: 6,
      title: "Derivative Rules",
      course: "Calculus II",
      content: "Power rule, product rule, quotient rule, chain rule examples...",
      tags: ["math", "formulas"],
      date: "Feb 7, 2026",
      color: "blue",
    },
  ];

  const colorMap: Record<string, string> = {
    blue: "border-l-blue-500",
    purple: "border-l-purple-500",
    green: "border-l-green-500",
    orange: "border-l-orange-500",
    red: "border-l-red-500",
  };

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.course.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl mb-2">Study Notes</h2>
          <p className="text-muted-foreground">Organize and review your course notes</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          New Note
        </Button>
      </div>

      {/* Search and Filter */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search notes..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select defaultValue="all">
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by course" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Courses</SelectItem>
            <SelectItem value="calculus">Calculus II</SelectItem>
            <SelectItem value="physics">Physics 101</SelectItem>
            <SelectItem value="chemistry">Chemistry</SelectItem>
            <SelectItem value="literature">English Literature</SelectItem>
            <SelectItem value="cs">Computer Science</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Quick Add Note */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Note</CardTitle>
          <CardDescription>Jot down important information quickly</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input placeholder="Note title..." />
          <Textarea placeholder="Write your notes here..." rows={4} />
          <div className="flex gap-2">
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
            <Button>Save Note</Button>
          </div>
        </CardContent>
      </Card>

      {/* Notes List */}
      <div className="grid gap-4">
        {filteredNotes.map((note) => (
          <Card key={note.id} className={`border-l-4 ${colorMap[note.color]}`}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-1 flex-1">
                  <CardTitle className="text-xl">{note.title}</CardTitle>
                  <CardDescription>{note.course}</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">{note.content}</p>
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  {note.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary">
                      <Tag className="h-3 w-3 mr-1" />
                      {tag}
                    </Badge>
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">{note.date}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

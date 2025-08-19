"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Clock, Award, Users } from "lucide-react"

const semesterData = [
  { semester: "1st Semester", courses: 10, credits: 21.0, hours: 435.0 },
  { semester: "2nd Semester", courses: 10, credits: 21.75, hours: 405.0 },
  { semester: "3rd Semester", courses: 9, credits: 21.0, hours: 405.0 },
  { semester: "4th Semester", courses: 8, credits: 21.0, hours: 405.0 },
  { semester: "5th Semester", courses: 10, credits: 21.5, hours: 405.0 },
  { semester: "6th Semester", courses: 9, credits: 20.25, hours: 375.0 },
  { semester: "7th Semester", courses: 11, credits: 19.5, hours: 340.0 },
  { semester: "8th Semester", courses: 6, credits: 18.0, hours: 225.0 },
]

const keySubjects = [
  "Programming Fundamentals",
  "Data Structures",
  "Database Management System",
  "Computer Networks",
  "Artificial Intelligence",
  "Machine Learning",
  "Software Engineering",
  "Computer Graphics",
  "Mobile Computing",
]

export default function AcademicPrograms() {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-800 dark:text-white">Academic Programs</h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            Comprehensive 4-year Bachelor's program in Computer Science and Engineering with 164 total credits across 8
            semesters
          </p>
        </div>

        {/* Program Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          <Card className="bg-white dark:bg-slate-800 shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-6 text-center">
              <BookOpen className="w-12 h-12 mx-auto mb-4 text-blue-600" />
              <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">73</h3>
              <p className="text-slate-600 dark:text-slate-300">Total Courses</p>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-slate-800 shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-6 text-center">
              <Award className="w-12 h-12 mx-auto mb-4 text-green-600" />
              <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">164</h3>
              <p className="text-slate-600 dark:text-slate-300">Total Credits</p>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-slate-800 shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-6 text-center">
              <Clock className="w-12 h-12 mx-auto mb-4 text-orange-600" />
              <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">2995</h3>
              <p className="text-slate-600 dark:text-slate-300">Total Hours</p>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-slate-800 shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-6 text-center">
              <Users className="w-12 h-12 mx-auto mb-4 text-purple-600" />
              <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">8</h3>
              <p className="text-slate-600 dark:text-slate-300">Semesters</p>
            </CardContent>
          </Card>
        </div>

        {/* Semester Breakdown */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center mb-12 text-slate-800 dark:text-white">
            Semester-wise Breakdown
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {semesterData.map((sem, index) => (
              <Card
                key={sem.semester}
                className="bg-white dark:bg-slate-800 shadow-lg hover:shadow-xl transition-shadow"
              >
                <CardHeader>
                  <CardTitle className="text-slate-800 dark:text-white text-lg">{sem.semester}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between text-slate-600 dark:text-slate-300">
                    <span>Courses:</span>
                    <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                      {sem.courses}
                    </Badge>
                  </div>
                  <div className="flex justify-between text-slate-600 dark:text-slate-300">
                    <span>Credits:</span>
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      {sem.credits}
                    </Badge>
                  </div>
                  <div className="flex justify-between text-slate-600 dark:text-slate-300">
                    <span>Hours:</span>
                    <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200">
                      {sem.hours}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Key Subjects */}
        <div className="text-center">
          <h3 className="text-3xl font-bold mb-8 text-slate-800 dark:text-white">Key Subjects</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {keySubjects.map((subject, index) => (
              <Badge
                key={subject}
                className="bg-slate-100 hover:bg-slate-200 text-slate-800 dark:bg-slate-700 dark:hover:bg-slate-600 dark:text-white px-4 py-2 text-sm transition-colors"
              >
                {subject}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

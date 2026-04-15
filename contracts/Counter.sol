// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract GPACalculator {

    struct Course {
        uint grade;   // baho (0 - 100 yoki 0 - 4)
        uint credit;  // kredit
    }

    mapping(address => Course[]) public studentCourses;

    // Kurs qo‘shish
    function addCourse(uint _grade, uint _credit) public {
        require(_credit > 0, "Credit must be > 0");
        studentCourses[msg.sender].push(Course(_grade, _credit));
    }

    // GPA hisoblash
    function calculateGPA() public view returns (uint) {
        Course[] memory courses = studentCourses[msg.sender];

        uint totalPoints = 0;
        uint totalCredits = 0;

        for (uint i = 0; i < courses.length; i++) {
            totalPoints += courses[i].grade * courses[i].credit;
            totalCredits += courses[i].credit;
        }

        require(totalCredits > 0, "No courses found");

        return totalPoints / totalCredits;
    }

    // Kurslar sonini olish
    function getCourseCount() public view returns (uint) {
        return studentCourses[msg.sender].length;
    }
}

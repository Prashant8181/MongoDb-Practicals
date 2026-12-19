
// MongoDB Practical Assignment
// Database: College
// Collection: Students

use College;

// Q1. Insert multiple documents
// Run only if collection is empty

/*
db.Students.insertMany([
  { StudRollNo: 1, StudName: "Smith", Grade: "B", Hobbies: ["Reading", "Cricket"], Fees: 25000 },
  { StudRollNo: 2, StudName: "Priya", Grade: "A", Hobbies: ["Cycling", "Music"], Fees: 30000 },
  { StudRollNo: 3, StudName: "Rahul", Grade: "B", Hobbies: ["Football", "Cycling"], Fees: 28000 },
  { StudRollNo: 4, StudName: "Sneha", Grade: "C", Hobbies: ["Reading", "Dancing"], Fees: 27000 },
  { StudRollNo: 5, StudName: "Amit", Grade: "B", Hobbies: ["Music", "Gaming"], Fees: 26000 },
  { StudRollNo: 6, StudName: "Neha", Grade: "A", Hobbies: ["Reading", "Cycling"], Fees: 32000 },
  { StudRollNo: 7, StudName: "Kiran", Grade: "C", Hobbies: ["Reading", "Chess"], Fees: 29000 }
]);
*/

// Q2. Find students whose hobbies include Reading
db.Students.find({ Hobbies: "Reading" });

// Q3. Update Smith's grade to A
db.Students.updateOne(
  { StudName: "Smith" },
  { $set: { Grade: "A" } }
);

// Q4. Increment Kiran's roll number by 1
db.Students.updateOne(
  { StudName: "Kiran" },
  { $inc: { StudRollNo: 1 } }
);

// Q5. Delete student with roll number 4
db.Students.deleteOne({ StudRollNo: 4 });

// Q6. Count students with grade B
db.Students.countDocuments({ Grade: "B" });

// Q7. Sort by roll number ascending
db.Students.find().sort({ StudRollNo: 1 });

// Q8. Skip first 3 and limit to 2
db.Students.find().skip(3).limit(2);

// Q9. Grade A and hobby Cycling
db.Students.find({
  Grade: "A",
  Hobbies: "Cycling"
});

// Q10. Delete any one document (example: Amit)
db.Students.deleteOne({ StudName: "Amit" });

// Q11. $in - Grade A or C
db.Students.find({
  Grade: { $in: ["A", "C"] }
});

// Q11. $nin - Grade neither A nor C
db.Students.find({
  Grade: { $nin: ["A", "C"] }
});

// Q12. Count all documents
db.Students.countDocuments();

// Q13. Group students by grade and count
db.Students.aggregate([
  {
    $group: {
      _id: "$Grade",
      totalStudents: { $sum: 1 }
    }
  }
]);

// Q14. Roll number greater than 5
db.Students.find({
  StudRollNo: { $gt: 5 }
});

// Q15. Grade A or C
db.Students.find({
  Grade: { $in: ["A", "C"] }
});

// Q16. Roll number between 3 and 7 inclusive
db.Students.find({
  StudRollNo: { $gte: 3, $lte: 7 }
});

// Q17. Drop collection
// db.Students.drop();

// Drop database (also deletes all its collections)
// db.dropDatabase();

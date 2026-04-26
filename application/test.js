process.argv[2] = "develop";

const bookingModel = require("./model/bookingModel.js");
const realTimeModel = require("./model/realTimeModel.js");

console.log("=== TESTING BOOKING & REALTIME MODELS ===\n");

// Test 1: Get tutor by ID
console.log("1. bookingModel.getTutorById(1)");
bookingModel.getTutorById(1, console.log);

// Test 2: Get tutor availability
console.log("\n2. bookingModel.getTutorAvailability(1)");
bookingModel.getTutorAvailability(1, console.log);

// Test 3: Get student's bookings
console.log("\n3. bookingModel.getStudentBookings(5)");
bookingModel.getStudentBookings(5, console.log);

// Test 4: Get available tutors
console.log("\n4. realTimeModel.getAvailableTutors(null, null)");
realTimeModel.getAvailableTutors(null, null, console.log);

// Test 5: Get tutor realtime info
console.log("\n5. realTimeModel.getTutorRealtimeInfo(1)");
realTimeModel.getTutorRealtimeInfo(1, console.log);

console.log("\n=== TESTS RUNNING ===");
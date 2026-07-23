var app = angular.module("TechFestApp", []);

app.controller("DashboardController", function ($scope) {

    // =========================
    // TASK 1 - DASHBOARD
    // =========================

    $scope.eventName = "TechFest 2026";
    $scope.organizer = "University Administration";
    $scope.organizerColor = "#0000ff";
    $scope.participantCount = 2;
    $scope.registrationFee = 500;
    $scope.eventDate = new Date();
    $scope.eventID = "EVT2026001";

    // =========================
    // TASK 2 - PARTICIPANT LIST
    // =========================

    $scope.participants = [

        {
            name: "Alice",
            email: "alice@student.edu",
            phone: "9876543210"
        },

        {
            name: "Bob",
            email: "bob@student.edu",
            phone: "9123456789"
        }

    ];

    // =========================
    // TASK 3 - CATEGORY DROPDOWN
    // =========================

    $scope.categories = [
        "AI",
        "Web Development",
        "Cyber Security",
        "Cloud Computing",
        "Robotics",
        "IoT"
    ];

    $scope.selectedCategory = $scope.categories[0];

    // =========================
    // TASK 6
    // =========================

    $scope.newParticipant = {};

    // =========================
    // TASK 8 & 9
    // =========================

    $scope.submitRegistration = function () {

        if ($scope.registrationForm.$valid) {

            $scope.participants.push({

                name: $scope.newParticipant.name,

                email: $scope.newParticipant.email,

                phone: $scope.newParticipant.phone

            });

            // Update participant count
            $scope.participantCount = $scope.participants.length;

            alert("Participant Registered Successfully!");

            // Clear form
            $scope.newParticipant = {};

            // Reset form state
            $scope.registrationForm.$setPristine();
            $scope.registrationForm.$setUntouched();

        }

    };

});
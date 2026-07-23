var app = angular.module('techfestApp', []);

app.controller('TechfestCtrl', function ($scope) {
    $scope.eventName = 'TechFest 2026';
    $scope.organizer = 'University Administration';
    $scope.participantCount = 0;
    $scope.eventDate = new Date();
    $scope.registrationFee = 50;
    $scope.categories = ['AI', 'Web Development', 'Cyber Security', 'Cloud Computing', 'Robotics', 'IoT'];
    $scope.selectedCategory = $scope.categories[0];
    $scope.participants = [
        { name: 'Alice', email: 'alice@student.edu', phone: '9876543210' },
        { name: 'Bob', email: 'bob@student.edu', phone: '9123456780' }
    ];
    $scope.participantCount = $scope.participants.length;
    $scope.newParticipant = {};

    $scope.submitRegistration = function () {
        if ($scope.registrationForm && $scope.registrationForm.$valid) {
            var participant = {
                name: $scope.newParticipant.name,
                email: $scope.newParticipant.email,
                phone: $scope.newParticipant.phone
            };

            $scope.participants.push(participant);
            $scope.participantCount = $scope.participants.length;
            $scope.newParticipant = {};
            $scope.registrationForm.$setPristine();
            $scope.registrationForm.$setUntouched();
        }
    };
});
let hash = {};
const res = await fetch('https://adventofcode.com/2026/day/2/input');
const text = await res.text();
// Split the text into an array of single characters and convert each character to a string
const program = text.trim().split('').map(String);

console.log(program.slice(0, 3));

// We need to treat the waypoints as a sliding window
let waypoints = ['r','o','y','g','b','v'];
let distance = 0;
let currentWaypointIdx = 0;

// We need to "step" through the program listed and shift along the waypoints array, returning to the beginning
for (let step = 0; step < program.length; step++){
    let programStep = program[step];
    let nextWaypointIdx = 0;
    // If the next step is not the same as the one we currently are on
    if (programStep !== waypoints[currentWaypointIdx]){
        // Find the first occurence of the next waypoint in the waypoints array
        /*
        Ex. programStep = 'r', currentWaypoint = 'v'
        Then nextWaypointIdx = 
        */
        nextWaypointIdx = waypoints.indexOf(programStep);
        /*
        CASE 1: We our next step comes in a new set of waypoints, so we need to "slide" our window back to the beginning
        If our next step is 'o', but the current step is 'b'
         we need to travel a total of 3 steps  = waypoint.length (6) - currentwaypointIdx (4) + nextwaypointIdx (1)
         */
        if (nextWaypointIdx < currentWaypointIdx){
            distance += (waypoints.length - currentWaypointIdx + nextWaypointIdx);
            // Move to the next point
            currentWaypointIdx = nextWaypointIdx;
        }else{
            // CASE 2: The next step comes after the current waypoint, but doesn't loop all the way around (currentIdx =1, nextIdx = 3, distance += 2)
            distance += (nextWaypointIdx - currentWaypointIdx);
            currentWaypointIdx = nextWaypointIdx;
        }
        /* If the next waypoint is the same as the current, we need to fully shift the sliding window. 
        Therefore we move a total of 6 steps  = waypoint.length
        currentwaypointIdx won't update here because it's the same waypoint, just further along.
        */
    }else {
        distance += waypoints.length;
    }
}
console.log(distance);
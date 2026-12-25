# Robotics and control

One entry per `##` heading. Edit freely: TechSpeak re-reads this file for every rewrite.
Plain meanings matter most. They are the everyday words you would use before you know the term.

## forward kinematics
- Plain: where is the hand if the joints are at these angles
- Definition: Computing the end effector's pose from known joint positions.
- Example: Verify the forward kinematics against the measured tool position.
- Related: inverse kinematics; degrees of freedom

## path planning
- Plain: work out the way to get there; find a route around the table
- Definition: Finding a collision-free route from start to goal.
- Example: Add path planning for the narrow aisle.
- Related: trajectory planning; obstacle avoidance

## trajectory planning
- Plain: move there smoothly over time; not jerky from point to point
- Definition: Assigning position, velocity and acceleration over time along a path.
- Example: Use trajectory planning to smooth the pick motion.
- Related: path planning; jerk

## jerk
- Plain: sudden jolts when it starts and stops; snatchy movement
- Definition: The rate of change of acceleration.
- Example: Limit the jerk at the start of each move.
- Related: trajectory planning; acceleration profile

## PID controller
- Plain: keeps correcting till it's right; the three tuning numbers
- Definition: A feedback controller that combines proportional, integral and derivative terms of the error.
- Example: Tune the PID controller for the heading.
- Related: closed-loop control; oscillation; steady-state error

## open-loop control
- Plain: just runs the motor for a time and hopes; no checking
- Definition: Control without feedback from the output.
- Example: The feeder can stay on open-loop control.
- Related: closed-loop control; feedback

## setpoint
- Plain: the number it's aiming for; target position
- Definition: The desired value that a controller tries to reach.
- Example: Ramp the setpoint instead of stepping it.
- Related: PID controller; steady-state error

## settling time
- Plain: takes ages to calm down after moving
- Definition: The time a response takes to stay within a band around its final value.
- Example: Shorten the settling time of the gantry.
- Related: oscillation; damping

## simultaneous localisation and mapping
- Plain: makes a map while driving around; robot vacuum learning the house; SLAM
- Definition: Building a map of an unknown space while estimating position within it.
- Example: Map the warehouse with simultaneous localisation and mapping.
- Related: odometry; lidar; loop closure

## localisation
- Plain: knows where it is on the map; robot gets lost
- Definition: Estimating a robot's pose relative to a map or reference frame.
- Example: Improve localisation near the loading dock.
- Related: odometry; sensor fusion

## sensor fusion
- Plain: combine the camera and the other sensors; use several sensors to be sure
- Definition: Combining data from several sensors into one better estimate.
- Example: Use sensor fusion for the tilt angle.
- Related: Kalman filter; inertial measurement unit

## Kalman filter
- Plain: smooth out jumpy readings; best guess from noisy sensors
- Definition: A recursive estimator that combines predictions with noisy measurements.
- Example: Estimate the velocity with a Kalman filter.
- Related: sensor fusion; noise

## inertial measurement unit
- Plain: the chip that knows tilt and movement; gyro thing
- Definition: A sensor package that measures acceleration and angular rate.
- Example: Mount the inertial measurement unit near the centre of mass.
- Related: gyroscope; accelerometer; sensor drift

## sensor drift
- Plain: reading slowly goes off; says it's turning when it isn't
- Definition: A slow change in a sensor's output unrelated to the measured quantity.
- Example: Compensate for the sensor drift of the gyroscope.
- Related: calibration; inertial measurement unit

## encoder
- Plain: counts how far the wheel has turned
- Definition: A sensor that converts rotation or position into a signal.
- Example: Read the wheel speed from the encoder.
- Related: odometry; closed-loop control

## lidar
- Plain: spinning laser that sees the room; laser distance scanner
- Definition: Ranging by timing reflected laser light.
- Example: Detect the walls with lidar.
- Related: point cloud; simultaneous localisation and mapping

## point cloud
- Plain: lots of dots in 3D from the scanner
- Definition: A set of data points in space that samples a surface.
- Example: Filter the floor out of the point cloud.
- Related: lidar; depth camera

## depth camera
- Plain: camera that knows how far things are
- Definition: A camera that measures distance for each pixel.
- Example: Locate the boxes with a depth camera.
- Related: point cloud; computer vision

## computer vision
- Plain: robot sees with a camera; recognise things in the video
- Definition: Extracting information from images by computer.
- Example: Read the gauge with computer vision.
- Related: object detection; camera calibration

## camera calibration
- Plain: picture is bent at the edges; line the camera up with the arm
- Definition: Estimating a camera's internal parameters and its pose.
- Example: Repeat the camera calibration after moving the mount.
- Related: computer vision; coordinate frame

## coordinate frame
- Plain: which way is x; positions don't match between camera and arm
- Definition: An origin and set of axes in which positions are expressed.
- Example: State the coordinate frame of each pose.
- Related: homogeneous transformation; pose

## actuator
- Plain: the part that makes it move
- Definition: A device that turns energy into motion.
- Example: Select an actuator for the lid.
- Related: servo motor; linear actuator

## servo motor
- Plain: motor that goes to an angle and holds it
- Definition: A motor with position feedback that moves to a commanded position.
- Example: Drive the gripper with a servo motor.
- Related: closed-loop control; stepper motor

## stepper motor
- Plain: motor that clicks round in tiny steps; 3D printer motor
- Definition: A motor that turns in fixed increments.
- Example: Use a stepper motor for the turntable.
- Related: missed steps; microstepping

## missed steps
- Plain: printer layers shift; motor loses its place
- Definition: Loss of position when a stepper motor cannot follow the commanded steps.
- Example: Eliminate the missed steps on the fast axis.
- Related: stepper motor; torque

## linear actuator
- Plain: pushes in and out in a straight line
- Definition: An actuator that produces straight-line motion.
- Example: Raise the platform with a linear actuator.
- Related: actuator; lead screw

## gripper
- Plain: claw that grabs; hand that picks things up
- Definition: An end effector that holds objects.
- Example: Pad the gripper for glass vials.
- Related: end effector; compliance

## compliance
- Plain: give a bit when it touches; don't crush the egg; soft touch
- Definition: The ability to yield under contact force.
- Example: Add compliance to the insertion motion.
- Related: force control; stiffness

## force control
- Plain: push gently but not too hard; feel how hard it's pressing
- Definition: Regulating contact force rather than position alone.
- Example: Use force control for the polishing step.
- Related: compliance; torque sensor

## payload
- Plain: how heavy a thing it can lift
- Definition: The mass a robot can carry while meeting its specification.
- Example: Check the payload including the gripper.
- Related: torque; reach

## workspace
- Plain: how far it can reach; area the arm covers
- Definition: The set of positions a robot can reach.
- Example: Keep both bins inside the workspace.
- Related: kinematic singularity; reach

## kinematic singularity
- Plain: arm goes crazy at a certain position; locks up when stretched straight
- Definition: A configuration in which a robot loses a direction of motion and joint speeds may become very large.
- Example: Reroute the path away from the kinematic singularity.
- Related: inverse kinematics; workspace

## gait
- Plain: how the legs take turns; walking pattern
- Definition: The timing and sequence of leg movements in locomotion.
- Example: Switch the quadruped to a trotting gait.
- Related: zero moment point; walk cycle

## balance control
- Plain: stop it falling over; keep it upright
- Definition: Keeping a robot's body stable against disturbances.
- Example: Improve the balance control on slopes.
- Related: centre of mass; inverted pendulum

## centre of mass
- Plain: where the weight sits; top heavy so it tips
- Definition: The average position of a body's mass.
- Example: Lower the centre of mass of the rover.
- Related: balance control; stability

## differential drive
- Plain: turns by spinning one wheel faster; tank steering
- Definition: Steering by varying the speeds of two independently driven sides.
- Example: Model the base as a differential drive.
- Related: odometry; holonomic drive

## holonomic drive
- Plain: can slide sideways without turning; moves in any direction
- Definition: A drive that can move in every direction of the plane independently of heading.
- Example: Use a holonomic drive for the narrow cell.
- Related: differential drive; mecanum wheel

## teleoperation
- Plain: drive it by remote; I control it from a distance
- Definition: Operating a robot remotely by a person.
- Example: Provide teleoperation as a fallback.
- Related: autonomy; haptic feedback

## haptic feedback
- Plain: feel it buzz or push back
- Definition: Conveying information through touch, by force or vibration.
- Example: Add haptic feedback to the controller.
- Related: teleoperation

## state machine
- Plain: first does this, then that, unless something goes wrong; steps it goes through
- Definition: A model of behaviour as defined states and the transitions between them.
- Example: Describe the pick cycle as a state machine.
- Related: behaviour tree

## behaviour tree
- Plain: decide what to do next in order of priority
- Definition: A hierarchical structure that selects and sequences a robot's actions.
- Example: Arrange the recovery actions in a behaviour tree.
- Related: state machine

## collision detection
- Plain: notice when it hits something; stop if it touches a person
- Definition: Recognising contact or overlap between bodies.
- Example: Stop the arm on collision detection.
- Related: obstacle avoidance; force control

## digital twin
- Plain: virtual copy of the real machine
- Definition: A virtual model kept in step with a physical system.
- Example: Test the change on the digital twin.
- Related: simulation

## sim-to-real gap
- Plain: works in the simulator but not on the real robot
- Definition: The drop in performance when behaviour developed in simulation runs on hardware.
- Example: Measure the sim-to-real gap for the grasp policy.
- Related: simulation; domain randomisation

## swarm robotics
- Plain: lots of little robots working together
- Definition: Coordinating many simple robots through local interaction.
- Example: Explore swarm robotics for field mapping.
- Related: multi-agent system

## loop closure
- Plain: realise it's back where it started; map doesn't line up
- Definition: Recognising a previously visited place and correcting the map accordingly.
- Example: Check loop closure in the long corridor.
- Related: simultaneous localisation and mapping

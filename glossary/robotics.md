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
- Plain: the chip that knows tilt and movement; gyro thing; IMU
- Definition: A sensor package that measures acceleration and angular rate.
- Example: Mount the inertial measurement unit near the centre of mass.
- Related: gyroscope; accelerometer; sensor drift

## sensor drift
- Plain: reading slowly goes off; says it's turning when it isn't
- Definition: A slow change in a sensor's output unrelated to the measured quantity.
- Example: Compensate for the sensor drift of the gyroscope.
- Related: calibration; inertial measurement unit

## encoder
- Plain: counts how far the wheel has turned; counts how far the wheel or joint turned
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
- Plain: picture is bent at the edges; line the camera up with the arm; measure the lens so the measurements come out right; straight lines look curved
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
- Plain: motor that goes to an angle and holds it; motor that goes to the angle you tell it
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
- Plain: arm goes crazy at a certain position; locks up when stretched straight; arm loses a direction and joints speed up like crazy
- Definition: A configuration in which a robot loses a direction of motion and joint speeds may become very large.
- Example: Reroute the path away from the kinematic singularity.
- Related: inverse kinematics; workspace

## gait
- Plain: how the legs take turns; walking pattern; leg timing pattern; which foot goes when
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
- Plain: turns by spinning one wheel faster; tank steering; steers by running the two wheels at different speeds
- Definition: Steering by varying the speeds of two independently driven sides.
- Example: Model the base as a differential drive.
- Related: odometry; holonomic drive

## holonomic drive
- Plain: can slide sideways without turning; moves in any direction
- Definition: A drive that can move in every direction of the plane independently of heading.
- Example: Use a holonomic drive for the narrow cell.
- Related: differential drive; mecanum wheel

## teleoperation
- Plain: drive it by remote; I control it from a distance; drive the robot live to record examples
- Definition: Operating a robot remotely by a person.
- Example: Provide teleoperation as a fallback.
- Related: autonomy; haptic feedback

## haptic feedback
- Plain: feel it buzz or push back
- Definition: Conveying information through touch, by force or vibration.
- Example: Add haptic feedback to the controller.
- Related: teleoperation

## state machine
- Plain: first does this, then that, unless something goes wrong; steps it goes through; switches between named modes by set rules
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
- Plain: works in the simulator but not on the real robot; reality gap; works in the simulator but breaks on the real robot
- Definition: The drop in performance when behaviour developed in simulation runs on hardware.
- Example: Measure the sim-to-real gap for the grasp policy.
- Related: simulation; domain randomisation

## swarm robotics
- Plain: lots of little robots working together
- Definition: Coordinating many simple robots through local interaction.
- Example: Explore swarm robotics for field mapping.
- Related: multi-agent system

## loop closure
- Plain: realise it's back where it started; map doesn't line up; recognises a place it has been before and fixes the map
- Definition: Recognising a previously visited place and correcting the map accordingly.
- Example: Check loop closure in the long corridor.
- Related: simultaneous localisation and mapping

## ROS 2
- Plain: robot software that lets programs talk to each other; the ros thing; toolkit for wiring robot code together; ross two
- Definition: Framework of libraries and tools that lets a robot's programs exchange data. It is not an operating system.
- Example: Port the rover's code to ROS 2.
- Related: ROS node; ROS topic; DDS

## ROS node
- Plain: one little program that does one job; the program reading the lidar; separate script for the camera
- Definition: A single program in a ROS system with one job, such as reading a sensor.
- Example: Move the camera code into its own ROS node.
- Related: ROS topic; publisher and subscriber; launch file

## ROS topic
- Plain: channel the robot programs shout on; stream of messages with a name; where the sensor data gets sent
- Definition: A named channel that carries a continuous stream of messages between ROS nodes.
- Example: Publish the battery level on a ROS topic.
- Related: publisher and subscriber; ROS message; ROS service

## publisher and subscriber
- Plain: one program sends and the others listen; pub sub; broadcast data to whoever wants it
- Definition: A pattern where publishers send messages on a topic and any number of subscribers receive them.
- Example: Add a subscriber for the wheel speeds.
- Related: ROS topic; ROS message; quality of service

## ROS service
- Plain: ask once and get one answer back; quick request to another robot program; call it like a function
- Definition: A one-request, one-reply call between ROS nodes, suited to quick actions.
- Example: Expose the gripper reset as a ROS service.
- Related: ROS action; ROS topic

## ROS action
- Plain: long job that reports progress and can be cancelled; tell it to drive there and keep me posted; stop it halfway
- Definition: A long-running ROS task with a goal, progress feedback, a result and the option to cancel.
- Example: Make the docking routine a ROS action.
- Related: ROS service; behaviour tree

## ROS message
- Plain: the shape of the data being sent; what fields go in the packet between programs
- Definition: The typed data structure sent on a ROS topic.
- Example: Define a ROS message for the arm status.
- Related: ROS topic; publisher and subscriber

## ROS parameter
- Plain: setting I can change without editing the code; tweak the speed from outside; config value on the node
- Definition: A named setting on a ROS node that can be changed without editing its code.
- Example: Expose the speed limit as a ROS parameter.
- Related: launch file; ROS node

## launch file
- Plain: start everything with one command; stop opening ten terminals; boot all the robot programs together
- Definition: A file that starts many ROS nodes with their settings in one command.
- Example: Add the lidar driver to the launch file.
- Related: ROS node; ROS parameter

## ROS workspace
- Plain: folder where all my robot code lives; the ros folder with src in it
- Definition: The folder that holds and builds your ROS packages.
- Example: Add the driver to the ROS workspace.
- Related: ROS package; colcon build

## ROS package
- Plain: bundle of robot code I can share; one folder of ros code
- Definition: The unit in which ROS code is built and shared.
- Example: Split the vision code into its own ROS package.
- Related: ROS workspace; colcon build

## colcon build
- Plain: compile the robot workspace; build all the ros code; the coal con command
- Definition: The command that builds the packages in a ROS 2 workspace.
- Example: Fix the errors from colcon build.
- Related: ROS workspace; sourcing the workspace

## sourcing the workspace
- Plain: terminal can't find my package; it says package not found after building; run the setup file first
- Definition: Running a workspace's setup script (install/setup.bash) so the terminal can find its built packages.
- Example: Add sourcing the workspace to the setup steps.
- Related: colcon build; ROS workspace

## ROS client library
- Plain: the python thing for writing robot programs; r c l pie; library my ros code imports
- Definition: The library used to write ROS nodes: rclpy for Python, rclcpp for C++.
- Example: Rewrite the node with the Python ROS client library.
- Related: ROS node; ROS 2

## velocity command topic
- Plain: where I send drive and turn speeds; the command vel thing; tell the wheels how fast to go
- Definition: The ROS topic, usually /cmd_vel, that carries the speed commands which drive a robot.
- Example: Limit the speeds sent on the velocity command topic.
- Related: ROS topic; differential drive

## laser scan topic
- Plain: where the 2D lidar readings come out; the slash scan one; ring of distances around the robot
- Definition: The ROS topic, usually /scan, that carries 2D lidar readings as LaserScan messages.
- Example: Filter the laser scan topic before mapping.
- Related: lidar; ROS topic

## transform tree
- Plain: keeps track of where every part is compared to the others; the sensor thinks it is in the wrong place on the robot; tf errors
- Definition: The record (tf2 in ROS 2) of where every part and sensor of a robot is relative to the others over time.
- Example: Add the camera mount to the transform tree.
- Related: coordinate frame; transformation matrix; URDF

## URDF
- Plain: file that describes the robot's body; robot description with links and joints; you are DF file
- Definition: A file that describes a robot's links, joints and shapes.
- Example: Add the gripper to the URDF.
- Related: transform tree; joint limits; collision geometry

## RViz
- Plain: window that shows what the robot sees; look at the lidar and map live; are viz
- Definition: The ROS tool that displays what a robot senses and believes.
- Example: Show the planned path in RViz.
- Related: Gazebo; transform tree

## Gazebo
- Plain: pretend world to test the robot in; simulator for ros; drive it around without breaking the real one
- Definition: A simulator for robots, their sensors and the physics of their surroundings.
- Example: Test the parking routine in Gazebo.
- Related: physics engine; robot simulator; digital twin

## Nav2
- Plain: the ros thing that drives the robot to a place by itself; go to the kitchen without hitting stuff; nav too
- Definition: The ROS 2 navigation stack, which plans paths and avoids obstacles.
- Example: Set up Nav2 for the rover.
- Related: path planning; obstacle avoidance; costmap

## costmap
- Plain: map of where it's risky to drive; stay further from the walls; puffed up obstacles on the map
- Definition: A grid map that scores how costly each spot is to drive through, used to keep a robot clear of obstacles.
- Example: Widen the inflation around walls in the costmap.
- Related: Nav2; path planning

## MoveIt 2
- Plain: plans the arm's moves so it doesn't hit itself; ros tool for robot arms; move it
- Definition: The ROS 2 framework for planning the motion of robot arms.
- Example: Plan the pick motion with MoveIt 2.
- Related: inverse kinematics; trajectory planning; collision detection

## ros2_control
- Plain: the layer between my controller and the motors; plug controllers into the hardware; swap real motors for fake ones
- Definition: The standard ROS 2 layer that connects controllers to motors and sensors.
- Example: Write a ros2_control hardware interface for the arm.
- Related: PID controller; actuator

## DDS
- Plain: what carries the messages under ros two; the network stuff below ros
- Definition: The messaging system beneath ROS 2 that carries data between nodes.
- Example: Check that DDS traffic is allowed through the firewall.
- Related: quality of service; ROS 2; peer-to-peer discovery

## quality of service
- Plain: QoS; messages get lost on wifi; reliable or just latest data; subscriber gets nothing even though it is sending; q o s
- Definition: The delivery rules for ROS 2 messages, such as reliable or best-effort, and how many to keep.
- Example: Match the quality of service settings on both nodes.
- Related: DDS; publisher and subscriber

## roscore
- Plain: main server you had to start first in old ros; the master program
- Definition: The central server that ROS 1 needs before any node can run. ROS 2 does not use it.
- Example: Remove the roscore step from the ROS 2 instructions.
- Related: ROS 2; peer-to-peer discovery

## peer-to-peer discovery
- Plain: programs find each other without a main server; robot and laptop should just see each other
- Definition: ROS 2 nodes finding each other directly, with no central server.
- Example: Fix peer-to-peer discovery between the laptop and the robot.
- Related: DDS; ROS 2

## Jacobian
- Plain: how joint speeds turn into hand speed; table linking motors spinning to the tip moving; jacob ian
- Definition: The matrix that relates a robot's joint speeds to the speed of its end effector.
- Example: Use the Jacobian to control the tip velocity.
- Related: inverse kinematics; kinematic singularity

## Denavit-Hartenberg parameters
- Plain: four numbers for each piece of the arm; standard way to write down arm geometry; d h table
- Definition: A convention that describes each link of a robot arm with four numbers.
- Example: Write out the Denavit-Hartenberg parameters for the arm.
- Related: forward kinematics; transformation matrix

## transformation matrix
- Plain: turn and shift from one viewpoint to another; convert camera position to robot position; move points between frames
- Definition: A matrix that combines a rotation and a translation from one coordinate frame to another.
- Example: Build the transformation matrix from camera to base.
- Related: coordinate frame; quaternion; transform tree

## yaw, pitch and roll
- Plain: which way it's turned, tilted and leaning; nose left right, nose up down, tipping sideways
- Definition: The three angles that describe an object's orientation.
- Example: Log yaw, pitch and roll during the flight.
- Related: quaternion; gimbal lock

## quaternion
- Plain: four number rotation thing; rotation that doesn't freak out when pointing straight up; kwa ternion
- Definition: A four-number way to store orientation that avoids gimbal lock.
- Example: Store the drone's attitude as a quaternion.
- Related: gimbal lock; yaw, pitch and roll

## gimbal lock
- Plain: rotation goes crazy when it points straight up; two axes line up and it can't turn one way; flips suddenly at ninety degrees
- Definition: The loss of one direction of rotation when two rotation axes line up.
- Example: Avoid gimbal lock in the camera rig.
- Related: quaternion; yaw, pitch and roll

## manipulation
- Plain: picking stuff up and moving it; robot handling objects; grab the cup and put it there
- Definition: A robot picking up, moving or using objects.
- Example: Add manipulation of small boxes to the demo.
- Related: gripper; end effector; dexterous manipulation

## mobile manipulation
- Plain: arm on wheels; robot that drives over and grabs it
- Definition: Manipulation by an arm mounted on a moving base.
- Example: Plan a mobile manipulation demo for the kitchen.
- Related: manipulation; differential drive

## dexterous manipulation
- Plain: fiddly finger work; slide a coin to the edge to pick it up; robot hand that can twist and roll things
- Definition: Fine, multi-finger handling of objects, such as turning or sliding them within the hand.
- Example: Train dexterous manipulation of a key.
- Related: manipulation; gripper

## teach pendant
- Plain: handheld box for programming the big arm; remote with a screen and a red button for the robot
- Definition: The handheld controller used to program and jog industrial robot arms.
- Example: Record the waypoints with the teach pendant.
- Related: teleoperation; collaborative robot

## collaborative robot
- Plain: cobot; arm that is safe next to people; stops if it bumps someone; co bot
- Definition: A robot arm designed to work safely beside people.
- Example: Choose a collaborative robot for the packing table.
- Related: force control; compliance

## cascaded PID
- Plain: one control loop feeding a faster one inside; angle loop then rate loop; loops inside loops
- Definition: An outer PID loop that sets the target of a faster inner loop.
- Example: Use cascaded PID for the drone's attitude and rate.
- Related: PID controller; loop rate; controller gains

## controller gains
- Plain: the numbers that set how hard it reacts; those p i d values; turn the reaction up or down
- Definition: The numbers that set how strongly a controller reacts to error.
- Example: Tune the controller gains for the wheels.
- Related: PID controller; overshoot; oscillation

## loop rate
- Plain: how often the control code runs; loop timing is all over the place; time between each update; measure dt
- Definition: How often a control loop runs. The measured time between runs is dt.
- Example: Hold a fixed loop rate for the balance code.
- Related: cascaded PID; delta time; sampling rate

## integral windup
- Plain: error keeps piling up while it's stuck then it shoots off; held it down and it went nuts when I let go; big lunge after being blocked
- Definition: The integral term building up while the robot cannot move, then releasing all at once. Integration should pause while the motors are at their limit.
- Example: Prevent integral windup when the wheels stall.
- Related: PID controller; overshoot; controller gains

## derivative noise
- Plain: motor buzzes because the sensor is jittery; the d part makes it chatter; tiny twitching when still
- Definition: The derivative term reacting to sensor jitter as if it were real motion, which makes the output chatter.
- Example: Filter the signal to reduce derivative noise.
- Related: PID controller; low-pass filter; controller gains

## damped inverse kinematics
- Plain: arm whips around near full stretch; slow the joints instead of snapping when almost straight
- Definition: Inverse kinematics that limits joint speed near a singularity, so the hand slows instead of the joints whipping.
- Example: Use damped inverse kinematics near full reach.
- Related: kinematic singularity; inverse kinematics; Jacobian

## linear quadratic regulator
- Plain: LQR; balance not going too hard against not being off target; picks the reaction numbers for me by maths; l q r
- Definition: A controller whose gains are chosen to balance error against control effort.
- Example: Balance the pendulum with a linear quadratic regulator.
- Related: controller gains; cost function; linearisation; Riccati equation

## model predictive control
- Plain: MPC; looks ahead and replans every moment; thinks a few steps into the future; plan the next bit over and over; m p c
- Definition: A controller that predicts ahead with a model and re-plans the best moves at every step.
- Example: Use model predictive control for the car's steering.
- Related: cost function; dynamics model; linear quadratic regulator

## cost function
- Plain: score for how bad a path is; pick the cheapest option; punish it for jerky moves
- Definition: A score for a predicted path or state; the controller picks the lowest.
- Example: Add a smoothness term to the cost function.
- Related: model predictive control; linear quadratic regulator

## dynamics model
- Plain: maths that guesses where the robot goes next; how it reacts when I push the motors
- Definition: A model that predicts how a robot will move from its state and commands.
- Example: Fit a dynamics model from the test logs.
- Related: model predictive control; world model

## linearisation
- Plain: pretend it's a straight line near one point; simplify the physics close to upright
- Definition: Approximating nonlinear physics as linear around one operating point; it only holds near that point.
- Example: Do the linearisation around the upright position.
- Related: linear quadratic regulator; extended Kalman filter

## Riccati equation
- Plain: the equation you solve to get the lqr numbers; ricotta equation
- Definition: The equation solved to turn an LQR cost into controller gains.
- Example: Solve the Riccati equation offline.
- Related: linear quadratic regulator; controller gains

## control barrier function
- Plain: safety filter that blocks dangerous commands; never let it go past this line; override me if I steer at the wall
- Definition: A safety filter that changes commands which would lead the robot into an unsafe state.
- Example: Add a control barrier function around people.
- Related: obstacle avoidance; model predictive control

## pure pursuit
- Plain: steer at a point a bit ahead on the line; chase a dot along the path; follow the route like a car
- Definition: A path follower that steers towards a point a set distance ahead on the path.
- Example: Follow the lane with pure pursuit.
- Related: lookahead distance; path planning

## lookahead distance
- Plain: how far in front it aims; cuts corners because it looks too far; wobbles because it looks too close
- Definition: How far ahead on the path a follower such as pure pursuit aims.
- Example: Shorten the lookahead distance on tight bends.
- Related: pure pursuit

## sensor nose length
- Plain: how far the line sensors stick out in front; see the bend sooner
- Definition: How far ahead of the wheels a line follower's sensors sit; a longer nose sees bends earlier.
- Example: Try a longer sensor nose length.
- Related: infrared sensor; lookahead distance

## A* search
- Plain: find a short way through a grid; maze solving that heads for the exit; a star
- Definition: A grid or graph search that finds a short path by favouring steps towards the goal.
- Example: Use A* search on the floor map.
- Related: path planning; costmap; pathfinding

## potential fields
- Plain: goal pulls it and walls push it away; like magnets steering the robot; gets stuck in corners
- Definition: A method where the goal attracts the robot and obstacles repel it; the robot can get trapped.
- Example: Replace potential fields with a planner that can escape corners.
- Related: obstacle avoidance; path planning

## trot
- Plain: diagonal legs move together; dog robot jogging
- Definition: A gait in which diagonal pairs of legs move together.
- Example: Switch the quadruped robot to a trot.
- Related: gait; quadruped robot

## zero moment point
- Plain: ZMP; point on the foot where it won't tip; check it stays up when walking
- Definition: The point on the ground where a walking robot's tipping forces cancel; keeping it under the feet keeps the robot upright.
- Example: Keep the zero moment point inside the foot.
- Related: balance control; centre of mass; gait

## reaction wheel
- Plain: spinning wheel inside that turns the body; cube that balances on its corner; twist by spinning something
- Definition: A spinning wheel that turns a body the other way when its speed changes.
- Example: Balance the cube with a reaction wheel.
- Related: balance control; moment of inertia

## mecanum wheel
- Plain: wheels with little angled rollers that slide sideways; crab walk robot; strafe without turning; mechanum
- Definition: A wheel with angled rollers that lets a robot move sideways.
- Example: Write the drive code for the mecanum wheels.
- Related: holonomic drive; differential drive

## event camera
- Plain: camera that only reports what changed; super fast camera for quick motion
- Definition: A camera that reports only the pixels that change, very quickly.
- Example: Track the ball with an event camera.
- Related: depth camera; computer vision

## infrared sensor
- Plain: sees the black line on the floor; heat light sensor; the little sensors under the line follower
- Definition: A sensor for infrared light, often used by line followers and for short distances.
- Example: Calibrate the infrared sensors on the line.
- Related: sensor nose length; thermal camera

## thermal camera
- Plain: camera that sees heat; find warm people in the dark
- Definition: A camera that shows the heat given off by objects.
- Example: Spot people with the thermal camera.
- Related: infrared sensor

## accelerometer
- Plain: feels shaking and which way is down; bump sensor in the phone; senses speeding up
- Definition: A sensor for acceleration, including gravity.
- Example: Detect taps with the accelerometer.
- Related: gyroscope; inertial measurement unit; complementary filter

## gyroscope
- Plain: feels how fast it's turning; spin sensor; gyro
- Definition: A sensor for the rate of rotation.
- Example: Zero the gyroscope at startup.
- Related: accelerometer; sensor drift; inertial measurement unit

## magnetometer
- Plain: compass chip; which way is north; heading goes weird near motors
- Definition: A sensor that works as a compass and gives heading.
- Example: Calibrate the magnetometer away from the motors.
- Related: inertial measurement unit; sensor fusion

## proprioception
- Plain: robot knowing where its own arms are; sense of its own body without looking
- Definition: A robot's sense of its own joint positions and forces.
- Example: Feed proprioception into the walking policy.
- Related: encoder; position feedback

## complementary filter
- Plain: mix the fast gyro with the steady tilt reading; simple way to stop the angle drifting
- Definition: A filter that blends fast gyroscope data with steady accelerometer data.
- Example: Estimate the tilt with a complementary filter.
- Related: Kalman filter; sensor fusion; gyroscope

## extended Kalman filter
- Plain: EKF; guess then fix it with the sensors but for curvy motion; combine wheels and imu for position; e k f
- Definition: A Kalman filter for nonlinear motion that predicts, then corrects with measurements.
- Example: Fuse the wheel odometry and IMU with an extended Kalman filter.
- Related: Kalman filter; sensor fusion; odometry; linearisation

## Monte Carlo localisation
- Plain: scatter lots of guesses on the map and keep the good ones; find where it is on a map it already has; cloud of arrows closing in
- Definition: Finding a robot's place on a known map by testing many position guesses against its sensors.
- Example: Use Monte Carlo localisation in the warehouse.
- Related: localisation; simultaneous localisation and mapping

## lidar-inertial odometry
- Plain: LIO; track movement from the laser plus the imu; l i o
- Definition: Tracking a robot's motion by combining lidar with an inertial measurement unit.
- Example: Run lidar-inertial odometry in the tunnel.
- Related: scan matching; visual-inertial odometry; odometry

## visual-inertial odometry
- Plain: VIO; track movement from the camera plus the imu; how a headset knows where it is; v i o
- Definition: Tracking motion by combining a camera with an inertial measurement unit.
- Example: Use visual-inertial odometry indoors.
- Related: visual odometry; lidar-inertial odometry

## visual odometry
- Plain: work out how it moved from the video; compare one frame with the next to get position
- Definition: Estimating motion from how the image shifts between camera frames.
- Example: Add visual odometry from the front camera.
- Related: visual-inertial odometry; odometry

## degeneracy
- Plain: gets lost in a long plain corridor; everything looks the same so it can't tell how far it went; slips along the pipe
- Definition: Surroundings too uniform to fix the robot's position, usually in one direction, such as along a featureless pipe.
- Example: Handle degeneracy in the long corridor.
- Related: scan matching; lidar-inertial odometry; sensor drift

## dead reckoning
- Plain: guess the position from wheel turns only; works at first then slowly goes off; no outside reference
- Definition: Estimating position from wheels and inertial sensors alone; it is smooth but drifts.
- Example: Fall back to dead reckoning when the camera is blocked.
- Related: odometry; sensor drift; localisation

## scan matching
- Plain: line up this laser sweep with the last one; slide the new scan over the old one until it fits
- Definition: Aligning each new lidar scan with earlier ones to estimate motion.
- Example: Improve the scan matching at high speed.
- Related: lidar; simultaneous localisation and mapping; point cloud

## map matching
- Plain: compare what the camera sees with a satellite picture; snap to the known map to fix the drift
- Definition: Comparing sensor data with a known map, such as a satellite image, to correct drift.
- Example: Reset the drone's drift with map matching.
- Related: GPS-denied navigation; localisation

## GPS-denied navigation
- Plain: find its way with no gps; indoors or underground where the signal is gone; jammed gps
- Definition: Navigating where GPS is missing or unreliable.
- Example: Test GPS-denied navigation in the car park.
- Related: visual-inertial odometry; map matching; dead reckoning

## RANSAC
- Plain: find the floor in the dots and ignore the junk; fit a plane but skip the outliers; ran sack
- Definition: A method that fits a shape to random samples of points and keeps the fit most points agree with.
- Example: Remove the ground plane with RANSAC.
- Related: point cloud; outlier; point cloud clustering

## point cloud clustering
- Plain: group nearby dots into separate things; which dots belong to the same box
- Definition: Grouping nearby points of a point cloud into separate objects.
- Example: Separate the parcels with point cloud clustering.
- Related: point cloud; bounding box; RANSAC

## bounding box
- Plain: box drawn round the thing it found; rectangle around each person; how big the object is
- Definition: The box that encloses a detected object and gives its position and size.
- Example: Draw a bounding box around each parcel.
- Related: object detection; point cloud clustering

## motion distortion
- Plain: walls look bent while the robot is driving; scan gets smeared when it turns; lidar picture skews
- Definition: A spinning lidar bending the scene because the robot moves during a sweep. De-skewing corrects each point by when it was measured.
- Example: Correct the motion distortion in the lidar scans.
- Related: lidar; scan matching

## ghost points
- Plain: mirror makes a fake room behind the wall; lidar sees stuff through the glass that isn't there
- Definition: False lidar points that mirrors and glass place behind the surface.
- Example: Filter the ghost points near the windows.
- Related: lidar; point cloud

## voxel
- Plain: tiny 3D cube like a minecraft block; pixel but in 3D; chop the space into little cubes
- Definition: A small cube of space, the 3D version of a pixel.
- Example: Downsample the cloud with voxels.
- Related: point cloud

## photogrammetry
- Plain: make a 3D model from lots of photos; walk round it taking pictures and get the shape
- Definition: Building 3D models from overlapping photographs.
- Example: Scan the statue with photogrammetry.
- Related: Gaussian splatting; orthomosaic; point cloud

## orthomosaic
- Plain: one big flat map stitched from drone photos; straight down picture of the field
- Definition: An aerial map stitched from many photos and corrected for distortion.
- Example: Produce an orthomosaic of the site.
- Related: photogrammetry; unmanned aerial vehicle

## Gaussian splatting
- Plain: 3D scene made of fuzzy coloured blobs; walk around a real place made from a video; splat thing
- Definition: Representing a 3D scene as soft coloured blobs that can be drawn from new viewpoints.
- Example: Capture the room with Gaussian splatting.
- Related: photogrammetry; 4D Gaussian splatting

## 4D Gaussian splatting
- Plain: fuzzy blob 3D scene that also moves; replay a moving person from any angle
- Definition: Gaussian splatting of a scene that also changes over time.
- Example: Record the dancer with 4D Gaussian splatting.
- Related: Gaussian splatting; motion capture

## AprilTag
- Plain: printed square code that tells the robot where it is; qr looking marker on the wall
- Definition: A printed marker from which a camera works out distance and angle.
- Example: Dock the robot using an AprilTag.
- Related: camera calibration; computer vision

## triangulation
- Plain: two cameras pin down where the point is; cross the lines of sight to get depth
- Definition: Locating a point in 3D from two or more viewpoints.
- Example: Find the ball's position by triangulation.
- Related: camera calibration; depth camera

## retro-reflective markers
- Plain: shiny balls on the suit; dots that bounce the light back to the cameras
- Definition: Markers that bounce infrared light back to motion capture cameras.
- Example: Place the retro-reflective markers on the arm.
- Related: motion capture; infrared sensor

## gear motor
- Plain: motor with a gearbox on it; slow but strong motor
- Definition: A motor with built-in gears that trade speed for torque.
- Example: Choose a gear motor for the winch.
- Related: gear ratio; torque; servo motor

## direct drive
- Plain: motor straight on the joint with no gears; smooth and quiet with no slop
- Definition: Driving a joint with little or no gearing.
- Example: Use a direct drive motor for the base.
- Related: backdrivability; backlash

## backdrivability
- Plain: can push the arm by hand and it gives; joint moves when you shove it; not locked solid
- Definition: How easily a joint can be moved by pushing on its output.
- Example: Choose an actuator with good backdrivability.
- Related: direct drive; compliance

## tool changer
- Plain: swap the gripper for a screwdriver by itself; quick change end on the arm
- Definition: A coupling that lets a robot arm swap tools.
- Example: Add a tool changer to the wrist.
- Related: end effector; gripper

## push rod drive
- Plain: motor up high moving the foot with a rod; keep the heavy motor off the leg; belts and links down the leg
- Definition: Moving a joint through a rod, belt or linkage so heavy motors sit up the leg and the foot stays light.
- Example: Move the ankle motor up with a push rod drive.
- Related: linkage; moment of inertia; quadruped robot

## regenerative braking protection
- Plain: power shoots back when it lands and trips the board; motors push energy back into the battery
- Definition: Absorbing the energy motors push back into the supply when a robot brakes or lands.
- Example: Add regenerative braking protection to the power board.
- Related: back electromotive force; overcurrent protection

## emergency stop
- Plain: big red button; kill the motors right now; should also stop if the wire snaps; e stop
- Definition: A control that cuts motor power at once. A normally closed circuit also cuts it if a wire breaks.
- Example: Wire a normally closed emergency stop.
- Related: relay; control barrier function

## position feedback
- Plain: know where the servo really is not just where I told it; did the motor actually get there
- Definition: Reading where a motor or joint actually is, not only where it was told to go.
- Example: Use servos with position feedback.
- Related: encoder; closed-loop control; proprioception

## 7-DOF arm
- Plain: arm with an extra joint so it can reach around things; get behind the shelf
- Definition: A robot arm with seven joints; the extra one lets it reach around obstacles.
- Example: Plan the shelf task for the 7-DOF arm.
- Related: degrees of freedom; inverse kinematics

## flight controller
- Plain: the board that keeps the drone level; brain of the quadcopter
- Definition: The board that stabilises and flies a drone.
- Example: Update the flight controller firmware.
- Related: cascaded PID; inertial measurement unit; telemetry

## telemetry
- Plain: live numbers sent back from the drone; see battery and speed while it flies
- Definition: Live data sent back from a robot or drone.
- Example: Show the battery voltage in the telemetry.
- Related: flight controller; LoRa radio; logging

## first-person view
- Plain: FPV; fly it through goggles; see what the drone sees; f p v
- Definition: Piloting by the live view from the vehicle's camera.
- Example: Add a first-person view feed to the drone.
- Related: teleoperation; unmanned aerial vehicle

## unmanned aerial vehicle
- Plain: UAV; drone; quadcopter; flying robot; u a v
- Definition: An aircraft with no pilot on board.
- Example: Plan the survey route for the unmanned aerial vehicle.
- Related: flight controller; tiltrotor

## counter-UAS
- Plain: stop other people's drones; spot and take down a drone
- Definition: Systems that detect and stop drones.
- Example: Compare counter-UAS detection methods.
- Related: unmanned aerial vehicle; object detection

## tiltrotor
- Plain: props tilt so it hovers then flies like a plane
- Definition: An aircraft whose rotors tilt to switch between hovering and cruising.
- Example: Model the tiltrotor's transition.
- Related: unmanned aerial vehicle; flight controller

## humanoid robot
- Plain: robot shaped like a person; two arms two legs and a head
- Definition: A robot with a human-like body.
- Example: Animate the humanoid robot waving.
- Related: biped robot; embodiment gap

## quadruped robot
- Plain: robot dog; four legged thing
- Definition: A robot that walks on four legs.
- Example: Teach the quadruped robot to climb stairs.
- Related: gait; trot; biped robot

## biped robot
- Plain: walks on two legs; keeps falling over on two feet
- Definition: A robot that walks on two legs.
- Example: Stabilise the biped robot on slopes.
- Related: zero moment point; balance control; humanoid robot

## modular robot
- Plain: robot made of blocks you can rearrange; snap parts on to change it
- Definition: A robot built from parts that can be rearranged.
- Example: Design a modular robot with swappable legs.
- Related: swarm robotics

## decentralised control
- Plain: every robot decides for itself; no boss computer telling them all
- Definition: Control in which each robot decides for itself instead of following a central computer.
- Example: Use decentralised control for the drone group.
- Related: swarm robotics; graph neural network

## embodied AI
- Plain: ai with a body; brain that works in the real world through a machine; physical ai
- Definition: AI that senses and acts through a machine in the real world.
- Example: Write a summary of embodied AI for the report.
- Related: vision-language-action model; policy

## policy
- Plain: the brain that turns what it sees into moves; model that decides the next action
- Definition: The model that turns what a robot senses into actions.
- Example: Deploy the trained policy on the arm.
- Related: imitation learning; reinforcement learning; vision-language-action model

## imitation learning
- Plain: learns by copying me; show it a few times and it does it; behaviour cloning
- Definition: Learning a task by copying human demonstrations; behaviour cloning is the simplest form.
- Example: Train the pouring task with imitation learning.
- Related: demonstration episode; policy; reinforcement learning

## demonstration episode
- Plain: one recorded go at the task; example run I drove by hand
- Definition: One recorded example run of a task; each time step in it is a frame.
- Example: Record more demonstration episodes of the grasp.
- Related: imitation learning; teleoperation

## reward shaping
- Plain: design the points so it learns the right thing; give it little treats along the way; it found a cheat to score
- Definition: Designing the reward so that learning heads the right way.
- Example: Improve the reward shaping for the walking task.
- Related: reward function; reward hacking; reinforcement learning

## RL post-training
- Plain: practise after copying the demos to get better; try small changes and keep what scores higher
- Definition: Improving a trained policy by reinforcement learning, trying small variations and keeping what scores better.
- Example: Add RL post-training after imitation.
- Related: reinforcement learning; imitation learning

## vision-language-action model
- Plain: VLA; tell the robot in words and it looks and does it; picture plus instruction in, movement out; v l a
- Definition: A model that turns images and an instruction into robot movements.
- Example: Fine-tune a vision-language-action model on our demos.
- Related: vision-language model; action expert; policy

## action expert
- Plain: small part of the model that makes the actual moves; the bit that outputs motor commands
- Definition: A small network beside a vision-language model that produces the movements.
- Example: Train only the action expert.
- Related: vision-language-action model; flow matching

## action chunking
- Plain: predict several moves at once so it isn't jittery; plan a burst of steps
- Definition: Predicting several future moves at once instead of one at a time.
- Example: Use action chunking to smooth the arm.
- Related: policy; imitation learning

## world model
- Plain: model that imagines what happens next; practise in its head
- Definition: A model that predicts what will happen next, so a robot can practise inside it.
- Example: Train the policy inside a world model.
- Related: dynamics model; policy

## domain randomisation
- Plain: change the weight, grip and lighting in the sim so it copes in real life; mix up the fake world
- Definition: Varying a simulation's physics and looks so that learned skills transfer to reality.
- Example: Add domain randomisation of mass and friction.
- Related: sim-to-real gap; synthetic data; zero-shot transfer

## zero-shot transfer
- Plain: trained only in the sim and it just worked on the real robot; no extra practice needed
- Definition: Running a policy trained in simulation on the real robot with no extra training.
- Example: Test zero-shot transfer to the real arm.
- Related: sim-to-real gap; domain randomisation

## policy distillation
- Plain: second network learns from the first one's best runs; copy the good robot brain into a smaller one
- Definition: Training a second policy on the best behaviour of a first one.
- Example: Use policy distillation to shrink the walking network.
- Related: knowledge distillation; policy

## embodiment gap
- Plain: my body moves differently from the robot's so copying looks off; human hand data doesn't fit the gripper
- Definition: The difference between a human body and a robot body, which stops motions copying across directly.
- Example: Account for the embodiment gap when mapping my hand.
- Related: retargeting; imitation learning; humanoid robot

## physics engine
- Plain: the bit that works out falling and bumping; fake gravity and collisions; stuff explodes when it touches
- Definition: Software that computes motion and contact in a simulation; its solver does the calculation.
- Example: Raise the solver accuracy in the physics engine.
- Related: collision geometry; robot simulator; rigid body simulation

## collision geometry
- Plain: simple shape used for bumping instead of the detailed one; invisible box around the part
- Definition: The simplified shapes a simulator or planner uses for contact.
- Example: Simplify the collision geometry of the gripper.
- Related: physics engine; collision detection; URDF

## joint limits
- Plain: how far each joint can bend; elbow goes the wrong way; stop it twisting past the end
- Definition: How far and how fast each joint may move.
- Example: Enforce the joint limits in the planner.
- Related: inverse kinematics; URDF

## robot simulator
- Plain: test the robot on the computer first; practise world for training; mujoco or isaac
- Definition: Software for testing and training robots virtually, such as MuJoCo or Isaac Sim.
- Example: Set up the arm in a robot simulator.
- Related: physics engine; Gazebo; sim-to-real gap

## graph neural network
- Plain: GNN; network for things that are connected; ai that knows who is next to who
- Definition: A neural network for connected things, such as a swarm of robots.
- Example: Coordinate the swarm with a graph neural network.
- Related: neural network; decentralised control

## LeRobot
- Plain: open library for teaching robot arms; lay robot; the hugging face robot thing; so 101 arm
- Definition: An open robot-learning library, often used with low-cost arms such as the SO-101 or home robots such as XLeRobot.
- Example: Record the demos with LeRobot.
- Related: imitation learning; demonstration episode

## MATLAB and Simulink
- Plain: maths program from uni; block diagram simulator; mat lab
- Definition: Maths software (MATLAB) and its block-diagram simulator (Simulink).
- Example: Model the motor in MATLAB and Simulink.
- Related: robot simulator; dynamics model

## smooth robot motion
- Plain: make it move smoothly; it's jerky; it's too twitchy; robot arm should move naturally; less shaky
- Definition: Broad goal. Rough motion can come from the planned path, the controller, the sensors or the mechanics.
- Could mean: planned path = trajectory planning, jerk, joint limits (speeds up and slows down gently); controller = controller gains, cascaded PID, loop rate, overshoot (stops hunting around the target); sensors = low-pass filter, derivative noise, sensor fusion (stops reacting to jitter); mechanics = backlash, stiffness, direct drive (no slop in the gears)

## stable flight
- Plain: make the drone fly better; improve the hover; it wobbles; drifts away; hold still in the air
- Definition: Broad goal. Unstable flight can come from tuning, position sensing, vibration or handling of limits.
- Could mean: tuning = cascaded PID, controller gains, loop rate (steady without wobble); position = sensor fusion, extended Kalman filter, visual-inertial odometry (stays in one place); vibration = low-pass filter, resonance (motor buzz kept out of the sensors); limits = integral windup, setpoint (no lunge after a gust)

## smarter navigation
- Plain: make the robot smarter; it keeps bumping into things; better at obstacles; gets stuck; drives like an idiot
- Definition: Broad goal. Better navigation can mean seeing more, knowing where it is, planning better or recovering.
- Could mean: seeing = lidar, depth camera, object detection (notices the obstacle at all); knowing where it is = simultaneous localisation and mapping, localisation, sensor drift (a map that stays right); planning = path planning, costmap, model predictive control (goes round with room to spare); recovering = behaviour tree, state machine (backs out when stuck)

## less position drift
- Plain: it doesn't know where it is; position slowly goes off; thinks it's somewhere else; map gets messed up
- Definition: Broad goal. Drift is cut by better sensing, combining sensors, or correcting against something known.
- Could mean: combine sensors = sensor fusion, extended Kalman filter, odometry (wheels and IMU correct each other); correct against the map = loop closure, scan matching, map matching (recognises places); fixed markers = AprilTag (a known spot to reset from); calibration = camera calibration, encoder (the raw numbers are right)

## works on the real robot
- Plain: works in the sim but not for real; make it work in real life; fails on the hardware
- Definition: Broad goal. The gap between simulation and hardware can be in the physics, the sensing, the timing or the training.
- Could mean: physics = domain randomisation, friction, collision geometry (the fake world is closer or more varied); sensing = synthetic data, camera calibration (sees what it saw in training); timing = loop rate, latency (real motors answer late); training = RL post-training, demonstration episode (practise on the real robot)

# Engineering (mechanical and robotics)

One entry per `##` heading. Edit freely: TechSpeak re-reads this file for every rewrite.
Plain meanings matter most. They are the everyday words you would use before you know the term.

## tolerance
- Plain: how exact the size has to be; allowed wiggle in the size
- Definition: The permitted variation of a dimension from its nominal value.
- Example: State the tolerance on the bore diameter.
- Related: clearance fit; interference fit

## clearance fit
- Plain: slides in easily; loose enough to move; spins freely in the hole
- Definition: A fit in which the shaft is always smaller than the hole, leaving a gap.
- Example: Use a clearance fit between the pin and the bracket.
- Related: interference fit; tolerance

## interference fit
- Plain: press it in tight; stays in with no glue; hammer it in
- Definition: A fit in which the shaft is larger than the hole, so that friction holds the parts once pressed together.
- Example: Seat the bearing with an interference fit.
- Related: clearance fit; press fit

## backlash
- Plain: gears have slop; play when it changes direction; a bit of dead movement; motor moves before the output does; play between the gear teeth
- Definition: Lost motion in a drivetrain when direction reverses, caused by gaps between mating teeth or threads.
- Example: Reduce the backlash in the elbow gearbox.
- Related: gear mesh; hysteresis

## torque
- Plain: twisting force; turning strength; motor isn't strong enough to turn it
- Definition: The rotational effect of a force about an axis.
- Example: Check the torque needed to lift the arm.
- Related: gear ratio; moment arm

## gear ratio
- Plain: trade speed for strength; make the motor slower but stronger; reduction ratio; how much the gearbox trades speed for torque
- Definition: The ratio of input speed to output speed in a gear train, which sets the torque multiplication.
- Example: Raise the gear ratio to increase output torque.
- Related: torque; backlash

## fillet
- Plain: round off the inside corner; smooth out the sharp inner edge
- Definition: A rounded transition along an edge or inside corner, used to spread stress.
- Example: Add a fillet at the base of the boss.
- Related: chamfer; stress concentration

## chamfer
- Plain: cut the edge at an angle; bevel the corner
- Definition: A flat angled cut that replaces a sharp edge.
- Example: Add a chamfer to the hole entry to ease assembly.
- Related: fillet; deburr

## stress concentration
- Plain: always cracks at the corner; snaps at the same spot
- Definition: A local rise in stress at a geometric change such as a notch, hole or sharp corner.
- Example: Reduce the stress concentration at the inner corner.
- Related: fillet; fatigue

## fatigue
- Plain: breaks after being bent many times; fails after a while of use
- Definition: Progressive cracking under repeated loading below the static strength.
- Example: Assess the clip for fatigue under cyclic loading.
- Related: cyclic loading; stress concentration

## stiffness
- Plain: bends too much; floppy; don't want it to flex
- Definition: Resistance to elastic deformation under load.
- Example: Increase the stiffness of the bracket.
- Related: deflection; rib

## strength
- Plain: doesn't break; holds the load without snapping
- Definition: The stress a material or part withstands before yielding or fracturing.
- Example: Choose a material with higher yield strength.
- Related: stiffness; yield

## deflection
- Plain: how much it sags; droops at the end
- Definition: The displacement of a structure under load.
- Example: Limit the deflection at the tip of the arm.
- Related: stiffness; cantilever

## rib
- Plain: thin wall to make it stiffer; little support fins
- Definition: A thin supporting wall that raises a part's stiffness with little added mass.
- Example: Add ribs under the shelf to reduce deflection.
- Related: stiffness; gusset

## resonance
- Plain: shakes badly at one speed; buzzes at a certain rpm
- Definition: Large vibration when the excitation frequency matches a natural frequency.
- Example: Identify the resonance that appears at mid throttle.
- Related: natural frequency; damping

## damping
- Plain: make the shaking die down; stop it wobbling; soak up the bounce
- Definition: Dissipation of vibration energy, which reduces oscillation over time.
- Example: Add damping to the camera mount.
- Related: resonance; overshoot

## heat dissipation
- Plain: gets too hot; get rid of the heat
- Definition: Transfer of heat away from a component to its surroundings.
- Example: Improve heat dissipation from the motor driver.
- Related: heat sink; thermal resistance

## degrees of freedom
- Plain: how many ways it can move; number of joints
- Definition: The number of independent motions a mechanism or body can make.
- Example: State the degrees of freedom of the arm.
- Related: joint; kinematics

## end effector
- Plain: the hand of the robot; the gripper bit at the end; tool on the arm
- Definition: The device at the end of a robot arm that interacts with the work.
- Example: Mount the camera on the end effector.
- Related: gripper; tool centre point

## inverse kinematics
- Plain: figure out the joint angles to reach a point; make the arm go to that spot
- Definition: Computing the joint positions that place an end effector at a desired pose.
- Example: Solve the inverse kinematics for the pick pose.
- Related: forward kinematics; end effector

## oscillation
- Plain: keeps wobbling around the target; jitters back and forth; hunts for the position
- Definition: Repeated movement about a setpoint, often from excessive gain or delay in a control loop.
- Example: Eliminate the oscillation when the arm reaches its setpoint.
- Related: overshoot; closed-loop control; damping

## steady-state error
- Plain: never quite gets there; stops just short of the target
- Definition: The constant difference between setpoint and output that remains after a system settles.
- Example: Remove the steady-state error in the wheel speed.
- Related: closed-loop control; setpoint

## closed-loop control
- Plain: checks itself and corrects; uses the sensor to fix its position
- Definition: Control that adjusts its output using measured feedback from the system.
- Example: Use closed-loop control for the wheel speed.
- Related: setpoint; oscillation

## odometry
- Plain: guess where the robot is from its wheels; loses track of where it is
- Definition: Estimating a robot's change in pose from motion sensors such as wheel encoders.
- Example: Correct the odometry drift over long runs.
- Related: drift; localisation

## obstacle avoidance
- Plain: don't bump into things; go around stuff in the way
- Definition: Detecting objects in the path and changing the motion to prevent a collision.
- Example: Add obstacle avoidance to the patrol behaviour.
- Related: path planning; localisation

## factor of safety
- Plain: how much stronger than needed; make sure it won't fail; margin
- Definition: The ratio of a part's capacity to the load it must carry.
- Example: State the factor of safety used for the hook.
- Related: yield strength; design load

## yield strength
- Plain: the point where it stays bent
- Definition: The stress at which a material begins to deform permanently.
- Example: Compare the peak stress with the yield strength.
- Related: plastic deformation; ultimate tensile strength

## ultimate tensile strength
- Plain: how hard you can pull before it snaps
- Definition: The highest tensile stress a material withstands.
- Example: List the ultimate tensile strength of the strap.
- Related: yield strength

## plastic deformation
- Plain: bent and won't go back
- Definition: Permanent change of shape under load.
- Example: Look for plastic deformation at the hinge.
- Related: elastic deformation; yield strength

## elastic deformation
- Plain: bends but springs back
- Definition: Change of shape that disappears when the load is removed.
- Example: Keep the clip within elastic deformation.
- Related: plastic deformation; stiffness

## creep
- Plain: slowly sags over months; droops under constant weight or in a hot car
- Definition: Slow, permanent deformation under sustained load.
- Example: Check the shelf for creep.
- Related: glass transition temperature; fatigue

## brittle fracture
- Plain: snaps suddenly without bending; shatters
- Definition: Sudden failure with little plastic deformation.
- Example: Investigate the brittle fracture of the cover.
- Related: ductility; stress concentration

## ductility
- Plain: stretches instead of cracking
- Definition: A material's ability to deform plastically before breaking.
- Example: Prefer an alloy with more ductility.
- Related: brittle fracture

## toughness
- Plain: takes a hit without breaking; survives being dropped
- Definition: The energy a material absorbs before fracturing.
- Example: Select a filament for toughness.
- Related: impact strength; ductility

## hardness
- Plain: scratches easily; dents too easily
- Definition: Resistance to indentation or scratching.
- Example: Specify the hardness of the shaft surface.
- Related: wear; heat treatment

## buckling
- Plain: thin leg bows out sideways when pushed
- Definition: Sudden sideways failure of a slender part in compression.
- Example: Check the strut for buckling.
- Related: slenderness ratio; stiffness

## bending moment
- Plain: leverage trying to bend it; load far from the wall
- Definition: The internal reaction that resists bending at a section.
- Example: Find the bending moment at the root of the arm.
- Related: cantilever; moment arm

## cantilever
- Plain: shelf fixed at one end only; sticks out with nothing under the end
- Definition: A beam fixed at one end and free at the other.
- Example: Model the bracket as a cantilever.
- Related: deflection; bending moment

## shear stress
- Plain: layers sliding apart; bolt getting cut in half sideways
- Definition: Stress acting parallel to a surface.
- Example: Check the shear stress in the pin.
- Related: tensile stress; fastener

## cyclic loading
- Plain: gets pushed again and again; repeated use
- Definition: Load that is applied and removed repeatedly.
- Example: Test the hinge under cyclic loading.
- Related: fatigue

## load path
- Plain: where the force goes through the part
- Definition: The route by which force travels through a structure to its supports.
- Example: Shorten the load path into the frame.
- Related: stress concentration; gusset

## gusset
- Plain: triangle piece in the corner to brace it
- Definition: A plate or web that reinforces a joint.
- Example: Add a gusset between the post and the base.
- Related: rib; stiffness

## moment of inertia
- Plain: harder to spin up when the weight is on the outside; heavy to swing
- Definition: Resistance of a body to angular acceleration.
- Example: Reduce the moment of inertia of the arm.
- Related: torque; second moment of area

## bearing
- Plain: makes it spin smoothly; the round thing with balls
- Definition: A component that supports a moving part with low friction.
- Example: Support the shaft with a bearing at each end.
- Related: bushing; lubrication

## bushing
- Plain: plain sleeve the shaft turns in
- Definition: A plain cylindrical sleeve that supports a moving shaft.
- Example: Replace the worn bushing.
- Related: bearing; wear

## lubrication
- Plain: squeaks; oil it; rubs too much
- Definition: Reducing friction and wear by placing a substance between surfaces.
- Example: Choose a lubrication method for the slide.
- Related: friction; wear

## friction
- Plain: doesn't slide easily; too grippy; slips too much
- Definition: The force that resists relative motion between surfaces.
- Example: Lower the friction in the drawer runners.
- Related: lubrication; wear

## wear
- Plain: gets worn down over time; loose after lots of use
- Definition: Gradual removal of material by contact.
- Example: Reduce the wear on the cam.
- Related: friction; lubrication

## binding
- Plain: jams halfway; sticks and won't slide; catches at one spot
- Definition: Jamming of moving parts through misalignment or too little clearance.
- Example: Eliminate the binding in the slide.
- Related: clearance fit; misalignment

## misalignment
- Plain: shafts don't line up; wobbles because it's off-centre
- Definition: A departure from the intended relative position of parts.
- Example: Use a coupling that accepts misalignment.
- Related: runout; flexible coupling

## runout
- Plain: wheel wobbles as it turns; not spinning true
- Definition: Variation of a rotating surface from its true axis.
- Example: Measure the runout of the spindle.
- Related: misalignment; concentricity

## concentricity
- Plain: circles not sharing the same centre
- Definition: The condition in which features share a common axis.
- Example: Control the concentricity of the bore and hub.
- Related: runout; geometric dimensioning and tolerancing

## geometric dimensioning and tolerancing
- Plain: the symbols on the drawing; how flat or straight it must be; rules for how much a part may vary; g d and t; GD&T
- Definition: A symbolic language that defines allowable variation in form, orientation and location.
- Example: Apply geometric dimensioning and tolerancing to the mating face.
- Related: tolerance; datum

## datum
- Plain: the point everything is measured from
- Definition: A reference from which measurements are taken.
- Example: Use the base face as the datum.
- Related: geometric dimensioning and tolerancing

## tolerance stack-up
- Plain: each part is slightly off and it adds up; doesn't fit when it's all put together
- Definition: The combined effect of individual tolerances in an assembly.
- Example: Work through the tolerance stack-up of the hinge.
- Related: tolerance; clearance fit

## surface finish
- Plain: how smooth it feels; rough machining marks
- Definition: The texture of a surface.
- Example: Specify the surface finish of the sealing face.
- Related: deburr; tolerance

## transition fit
- Plain: might need a tap to go in; just about snug
- Definition: A fit that may give slight clearance or slight interference.
- Example: Locate the dowel with a transition fit.
- Related: clearance fit; interference fit

## snap fit
- Plain: clicks together with no screws; plastic clip like a battery cover
- Definition: A joint in which a flexible feature latches into place.
- Example: Close the lid with a snap fit.
- Related: living hinge; elastic deformation

## living hinge
- Plain: thin bendy plastic that folds; shampoo cap hinge
- Definition: A thin flexible section that joins two rigid parts of one piece.
- Example: Mould the lid with a living hinge.
- Related: snap fit; fatigue

## draft angle
- Plain: so it comes out of the mould; slightly sloped sides
- Definition: A taper on walls that lets a part release from its mould.
- Example: Add a draft angle to the box walls.
- Related: injection moulding; undercut

## undercut
- Plain: bit that catches so it can't come out of the mould
- Definition: A feature that stops straight removal from a mould or cutter.
- Example: Remove the undercut below the clip.
- Related: draft angle; injection moulding

## wall thickness
- Plain: how thick the plastic is; too thin and flimsy
- Definition: The distance between a part's opposite surfaces.
- Example: Keep the wall thickness even across the housing.
- Related: sink mark; stiffness

## injection moulding
- Plain: squirt hot plastic in a mould; make thousands of them
- Definition: Forming parts by forcing molten material into a mould.
- Example: Adapt the case for injection moulding.
- Related: draft angle; wall thickness

## CNC machining
- Plain: computer-controlled cutting; milled from a solid block
- Definition: Shaping material with tools moved under computer control.
- Example: Make the plate by CNC machining.
- Related: toolpath; subtractive manufacturing

## additive manufacturing
- Plain: 3D printing; build it up in layers
- Definition: Making parts by adding material layer by layer.
- Example: Produce the prototype by additive manufacturing.
- Related: layer adhesion; infill

## layer adhesion
- Plain: print splits along the lines; snaps between layers
- Definition: The bond strength between the layers of a printed part.
- Example: Orient the hook so load does not rely on layer adhesion.
- Related: additive manufacturing; print orientation

## print orientation
- Plain: which way up to print it
- Definition: The direction in which a part is built relative to its layers.
- Example: Change the print orientation of the bracket.
- Related: layer adhesion; support structure

## infill
- Plain: how solid the inside is; honeycomb inside
- Definition: The internal structure of a printed part.
- Example: Raise the infill around the screw holes.
- Related: additive manufacturing; wall thickness

## support structure
- Plain: the extra bits you break off; holds up the overhang while printing
- Definition: Temporary material that holds up overhanging features during printing.
- Example: Reshape the arch to avoid a support structure.
- Related: overhang; print orientation

## overhang
- Plain: bottom looks droopy; printing in mid-air
- Definition: A feature that extends without material beneath it.
- Example: Limit the overhang on the handle.
- Related: support structure

## warping
- Plain: corners lift off the bed; flat part curls up
- Definition: Distortion caused by uneven cooling or shrinkage.
- Example: Reduce the warping of the base plate.
- Related: thermal expansion; bed adhesion

## glass transition temperature
- Plain: goes soft in the sun; melts in the car
- Definition: The temperature region in which an amorphous material softens from a rigid state.
- Example: Choose a polymer with a higher glass transition temperature.
- Related: creep; heat dissipation

## thermal expansion
- Plain: gets bigger when hot; tight in summer and loose in winter
- Definition: Change in size with temperature.
- Example: Allow for thermal expansion along the rail.
- Related: warping; tolerance

## corrosion
- Plain: rusts; goes green; eaten away by salt water
- Definition: Degradation of a material by chemical reaction with its surroundings.
- Example: Protect the bolts from corrosion.
- Related: galvanic corrosion; coating

## heat sink
- Plain: metal fins to cool it
- Definition: A component that spreads and releases heat.
- Example: Attach a heat sink to the driver.
- Related: heat dissipation; thermal conductivity

## thermal conductivity
- Plain: how fast heat goes through it
- Definition: A material's ability to conduct heat.
- Example: Use a pad with high thermal conductivity.
- Related: heat sink; insulation

## seal
- Plain: water gets in; keep the dust out
- Definition: A component that prevents leakage or ingress between surfaces.
- Example: Add a seal around the lid.
- Related: gasket; ingress protection

## ingress protection
- Plain: waterproof rating; can I use it in the rain; splash-proof
- Definition: A classification of how well an enclosure resists solids and water.
- Example: State the required ingress protection of the housing.
- Related: seal; enclosure

## fastener
- Plain: screws and bolts and stuff that holds it together
- Definition: A device that joins parts mechanically.
- Example: Use the same fastener throughout.
- Related: threaded insert; preload

## preload
- Plain: how tight the bolt is; tighten so it doesn't rattle
- Definition: Tension or force applied to a joint or bearing before the working load.
- Example: Set the preload on the bearings.
- Related: fastener; vibration loosening

## vibration loosening
- Plain: screws keep coming undone
- Definition: Loss of preload in fasteners caused by vibration.
- Example: Prevent vibration loosening of the motor bolts.
- Related: preload; thread locking

## threaded insert
- Plain: metal thread in plastic so it doesn't strip
- Definition: A threaded sleeve fixed in a softer material.
- Example: Install a threaded insert at each boss.
- Related: fastener; boss

## boss
- Plain: raised round bit for a screw
- Definition: A raised feature that locates or supports a fastener or part.
- Example: Add a boss under each screw.
- Related: threaded insert; rib

## gear mesh
- Plain: teeth fit together; gears grinding
- Definition: The engagement of teeth between mating gears.
- Example: Adjust the centre distance to correct the gear mesh.
- Related: backlash; gear ratio

## lead screw
- Plain: screw that turns spinning into sliding
- Definition: A screw that converts rotation into linear motion.
- Example: Move the stage with a lead screw.
- Related: backlash; linear actuator

## linkage
- Plain: bars and joints that turn one movement into another
- Definition: An assembly of connected links that transmits motion.
- Example: Lift the hatch with a linkage.
- Related: four-bar linkage; degrees of freedom

## cam
- Plain: lumpy wheel that pushes something up and down
- Definition: A shaped rotating part that drives a follower along a set motion.
- Example: Time the valve with a cam.
- Related: linkage; wear

## constraint
- Plain: stop it moving that way; model moves when I drag it
- Definition: A restriction on a part's movement or a sketch's geometry.
- Example: Add a constraint so the plate only slides.
- Related: degrees of freedom; parametric modelling

## parametric modelling
- Plain: change one number and it all updates; change one number and the whole model rebuilds
- Definition: Building geometry from dimensions and relations that can be edited.
- Example: Use parametric modelling for the box family.
- Related: constraint; computer-aided design

## computer-aided design
- Plain: draw it on the computer; 3D drawing of the part
- Definition: Creating and editing designs with software.
- Example: Provide the part in computer-aided design format.
- Related: parametric modelling

## finite element analysis
- Plain: see where it will break on the computer; coloured stress picture; FEA; CAE
- Definition: A numerical method that divides a body into small elements to predict its response.
- Example: Run a finite element analysis of the hook.
- Related: stress concentration; boundary condition

## computational fluid dynamics
- Plain: see how the air flows on the computer; simulate the air going over the wing; c f d; CFD
- Definition: Numerical simulation of fluid flow.
- Example: Check the vents with computational fluid dynamics.
- Related: drag; turbulence

## drag
- Plain: air slows it down; make it more slippery through the air
- Definition: The force that resists motion through a fluid.
- Example: Reduce the drag of the fairing.
- Related: turbulence; streamlining

## turbulence
- Plain: air goes all swirly
- Definition: Irregular, swirling fluid motion.
- Example: Cut the turbulence behind the fan.
- Related: laminar flow; drag

## design for manufacturing
- Plain: make it easier and cheaper to make
- Definition: Shaping a design so that it is simple and economical to produce.
- Example: Review the case for design for manufacturing.
- Related: draft angle; bill of materials

## bill of materials
- Plain: list of all the parts to buy
- Definition: A list of the parts and quantities needed to build a product.
- Example: Export a bill of materials.
- Related: design for manufacturing

## generative design
- Plain: let the computer find the best shape; bone-looking parts
- Definition: Using algorithms to propose geometry that meets stated goals and limits.
- Example: Explore the bracket with generative design.
- Related: topology optimisation; finite element analysis

## topology optimisation
- Plain: remove the material it doesn't need; lighter but just as strong
- Definition: Computing where material is needed in a part for given loads.
- Example: Lighten the arm with topology optimisation.
- Related: generative design; load path

## fully defined sketch
- Plain: lines keep moving when I drag them; lock the drawing so nothing shifts; blue lines not black
- Definition: A CAD sketch with enough constraints and dimensions that nothing in it can move by accident.
- Example: Make this a fully defined sketch before extruding.
- Related: constraint; parametric modelling

## extrude
- Plain: pull the flat shape up into a solid; give the outline some thickness
- Definition: Pulling a 2D sketch into a 3D solid.
- Example: Extrude the outline to make the plate.
- Related: revolve; fully defined sketch

## revolve
- Plain: spin the outline round to make a vase; lathe shape
- Definition: Spinning a sketch around an axis to make a solid.
- Example: Revolve the profile to make the knob.
- Related: extrude

## assembly mate
- Plain: tell it how two parts fit together; line the hole up with the bolt; make the hinge actually turn
- Definition: A rule that sets how two parts of a CAD assembly fit and move together.
- Example: Add an assembly mate for the hinge.
- Related: linkage; constraint; exploded view

## reverse engineering
- Plain: measure the old part and make a copy; work out how it was designed
- Definition: Recreating an object to learn or copy its design.
- Example: Reverse engineer the broken clip.
- Related: parametric modelling; photogrammetry

## STL file
- Plain: the file you send to print; triangle shape file
- Definition: A mesh file of a part's surface, used for 3D printing.
- Example: Export the bracket as an STL file.
- Related: STEP file; slicer

## STEP file
- Plain: exact model other cad programs can open; proper solid file not the triangle one
- Definition: An exact solid model file for exchange between CAD programs.
- Example: Send the machinist a STEP file.
- Related: STL file; computer-aided design

## slicer
- Plain: program that turns the model into printer steps; cuts it into layers
- Definition: Software that turns a 3D model into instructions for a printer.
- Example: Set the wall count in the slicer.
- Related: infill; layer adhesion; STL file

## printing filament
- Plain: the plastic spool; which plastic should I use; the one that dissolves in water
- Definition: The material fed to a 3D printer, such as PETG, carbon fibre blends, or PVA, which dissolves in water.
- Example: Choose a printing filament for outdoor use.
- Related: glass transition temperature; support structure

## airfoil
- Plain: shape of the wing if you slice it; curve that makes lift
- Definition: The cross-section shape of a wing.
- Example: Compare two airfoils for the glider.
- Related: drag; aerodynamic stability

## aerodynamic stability
- Plain: plane levels itself out after a gust; keeps nosing up and down
- Definition: A craft's tendency to return to level flight after a disturbance.
- Example: Check the aerodynamic stability of the glider.
- Related: airfoil; centre of mass

## scaling law
- Plain: what happens when I make it twice as big; small one works but the big one doesn't
- Definition: How performance changes with size.
- Example: Use a scaling law to size the larger rotor.
- Related: stiffness; moment of inertia

## statics
- Plain: forces when nothing is moving; will the shelf hold just sitting there
- Definition: The study of forces on objects at rest.
- Example: Solve the statics of the bracket.
- Related: load path; bending moment

## dynamics
- Plain: forces while it's moving; what happens when it swings
- Definition: The study of forces and the motion they cause.
- Example: Include the dynamics of the swinging arm.
- Related: statics; moment of inertia

## multibody simulation
- Plain: see how all the linked parts move together; simulate the whole mechanism
- Definition: Simulating several connected moving parts together.
- Example: Run a multibody simulation of the suspension.
- Related: linkage; dynamics; physics engine

## mechanics of materials
- Plain: how parts stretch and bend under load; will it bend or break
- Definition: The study of how parts deform and fail under load.
- Example: Check the shelf with mechanics of materials.
- Related: shear stress; bending moment; statics

## CAD program
- Plain: fusion or solidworks; on shape; the program I draw parts in
- Definition: Software for designing parts precisely, such as Fusion 360, SolidWorks, Onshape or FreeCAD.
- Example: Redraw the bracket in a CAD program.
- Related: computer-aided design; parametric modelling

## stronger part
- Plain: make it stronger; it keeps snapping; make it sturdier; it's flimsy; it bends too much
- Definition: Broad goal. A stronger part can need a better shape, material, print or joint, depending on how it fails.
- Could mean: shape = fillet, rib, wall thickness, load path (force spreads instead of gathering in a corner); material = yield strength, toughness, stiffness (bends, snaps or creeps less); printing = print orientation, layer adhesion, infill (layers don't split); joints = threaded insert, preload, gusset (it holds where parts meet); proof = finite element analysis, factor of safety (you know the margin)

## easy to print part
- Plain: make it printable; print keeps failing; make it print better; comes out ugly
- Definition: Broad goal. Print quality depends on the design, fit, orientation and settings.
- Could mean: design = overhang, wall thickness, chamfer (nothing prints in mid-air); fit = tolerance, clearance fit (parts go together); orientation = print orientation, support structure (strong side and clean side); settings = infill, layer adhesion, warping (no splitting or curling)

## clear product explainer
- Plain: show how it works; make the product look cool; explain the product; demo of how it fits together
- Definition: Broad goal. A product can be explained by showing its parts, its inside, its movement or its use.
- Could mean: parts = exploded view, assembly mate (how it fits together); inside = cutaway view (what is hidden); movement = linkage, multibody simulation, keyframe (how it runs); use = storyboard, motion graphics (why it matters)

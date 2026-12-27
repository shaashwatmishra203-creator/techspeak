# Animation

One entry per `##` heading. Edit freely: TechSpeak re-reads this file for every rewrite.
Plain meanings matter most. They are the everyday words you would use before you know the term.

## squash and stretch
- Plain: squish when it lands; flatten on impact; goes rubbery; stretches as it moves fast
- Definition: Deforming an object along its motion to show mass and flexibility while keeping its volume constant.
- Example: Apply squash and stretch to the ball on impact while preserving volume.
- Related: volume preservation; exaggeration; impact frame

## anticipation
- Plain: wind-up before the move; pulls back first; gets ready to jump
- Definition: A small preparatory motion opposite to the main action that signals it is about to happen.
- Example: Add anticipation: the character crouches before the jump.
- Related: follow-through; staging

## follow-through
- Plain: parts keep moving after it stops; hair settles after; doesn't stop dead
- Definition: Movement of attached or loose parts that continues after the main body has stopped.
- Example: Add follow-through to the cape when the character halts.
- Related: overlapping action; settle

## overlapping action
- Plain: parts move at different times; not everything moves at once; tail lags behind
- Definition: Offsetting the timing of related parts so they start and stop at different moments.
- Example: Use overlapping action so the ears trail the head turn.
- Related: follow-through; drag

## ease in
- Plain: starts slow then speeds up; gradual start
- Definition: Interpolation that begins at low velocity and accelerates out of the starting pose.
- Example: Ease in the camera push over the opening frames.
- Related: ease out; easing curve

## ease out
- Plain: slows down at the end; comes to a gentle stop; soft landing for a menu
- Definition: Interpolation that begins fast and decelerates into the final pose.
- Example: Ease out the panel so it decelerates into place.
- Related: ease in; easing curve

## easing curve
- Plain: not robotic movement; feels less linear; speed changes smoothly
- Definition: A function that maps time to progress, controlling acceleration and deceleration between keyframes.
- Example: Replace the linear interpolation with an ease-in-out easing curve.
- Related: ease in; ease out; linear interpolation

## linear interpolation
- Plain: moves at constant speed; same speed the whole way; looks mechanical
- Definition: In-between values spaced evenly, giving constant velocity with abrupt starts and stops.
- Example: Use linear interpolation for the conveyor belt.
- Related: easing curve; keyframe

## keyframe
- Plain: main poses; important moments in the motion
- Definition: A frame that fixes a property's value at a point in time, between which values are interpolated.
- Example: Set a keyframe at the peak of the jump.
- Related: in-between; pose-to-pose

## in-between
- Plain: frames between poses; filler frames
- Definition: A frame that carries the transition between two keyframes.
- Example: Add in-betweens between the two extremes.
- Related: keyframe; spacing

## timing
- Plain: how long the move takes; make it snappier; feels too slow
- Definition: The number of frames or the duration given to an action, which conveys weight and mood.
- Example: Shorten the timing of the punch so it reads as fast.
- Related: spacing; easing curve

## spacing
- Plain: gaps between positions each frame; how far it moves per frame
- Definition: The distance an object travels between consecutive frames, which sets its perceived acceleration.
- Example: Tighten the spacing near the apex of the arc.
- Related: timing; easing curve

## arc
- Plain: moves in a curve; swings naturally instead of a straight line
- Definition: A curved motion path, typical of natural movement.
- Example: Move the hand along an arc rather than a straight line.
- Related: motion path; spacing

## secondary action
- Plain: little extra movement; something small going on as well
- Definition: A supporting action that adds to the main action without competing with it.
- Example: Add finger tapping as a secondary action while the character waits.
- Related: overlapping action; staging

## exaggeration
- Plain: over the top; more cartoony; push it further
- Definition: Pushing a pose, expression or motion beyond realism to make it read more clearly.
- Example: Increase the exaggeration in the surprised take.
- Related: squash and stretch

## staging
- Plain: make it clear what to look at; readable pose; use light to point the viewer's eye
- Definition: Arranging pose, camera and setting so that the idea of a shot reads unmistakably.
- Example: Improve the staging so the prop reads in silhouette.
- Related: anticipation; silhouette

## stagger
- Plain: one after another; items pop in one by one; cascade of cards
- Definition: Offsetting the start times of a group of elements so they animate in sequence.
- Example: Stagger the entrance of the list items.
- Related: overlapping action; delay

## spring animation
- Plain: bouncy; overshoots and settles; feels elastic
- Definition: Motion driven by a simulated spring, set by stiffness, damping and mass, that can overshoot before settling.
- Example: Use a spring animation for the drag release.
- Related: damping; overshoot

## overshoot
- Plain: goes a bit past then comes back; bounces past the spot
- Definition: Motion that passes its target value before returning to it.
- Example: Add a slight overshoot as the badge scales in.
- Related: spring animation; settle

## crossfade
- Plain: one image melts into the next; blend between two pictures
- Definition: A transition in which one element fades out while another fades in at the same place.
- Example: Crossfade between the two hero images.
- Related: dissolve; opacity

## walk cycle
- Plain: character walking on repeat; looped steps
- Definition: A looping sequence of poses covering a full stride for each leg.
- Example: Create a walk cycle for the robot.
- Related: loop; foot sliding

## foot sliding
- Plain: feet skating on the floor; feet slip while walking; moonwalking
- Definition: An artefact in which planted feet drift because stride length and root motion do not match.
- Example: Fix the foot sliding in the walk cycle.
- Related: walk cycle; inverse kinematics

## inverse kinematics
- Plain: move the hand and the arm follows; keep the foot stuck to the ground
- Definition: Computing joint rotations of a chain from a desired position of its end.
- Example: Use inverse kinematics to pin the foot to the stair.
- Related: forward kinematics; rig

## rig
- Plain: skeleton for the character; controls to pose it; give the model a skeleton so it can move
- Definition: The joints, controls and constraints used to pose and deform a model.
- Example: Add a jaw control to the rig.
- Related: skinning; inverse kinematics

## skinning
- Plain: mesh follows the bones; skin tears at the elbow
- Definition: Binding a mesh to a skeleton by giving each vertex weights for the joints that move it.
- Example: Clean up the skinning weights around the shoulder.
- Related: rig; vertex weight

## pose-to-pose animation
- Plain: do the key poses first then fill in; plan the main drawings
- Definition: Creating the main poses first and adding the frames between them afterwards.
- Example: Block the dance as pose-to-pose animation.
- Related: straight-ahead animation; keyframe

## straight-ahead animation
- Plain: just draw one frame after another; make it up as I go
- Definition: Animating frame by frame in order from start to finish.
- Example: Use straight-ahead animation for the fire.
- Related: pose-to-pose animation

## blocking
- Plain: rough version with just the main poses; stiff first pass
- Definition: A first pass that sets key poses and timing before refinement.
- Example: Show the blocking before adding in-betweens.
- Related: keyframe; spline pass

## spline pass
- Plain: smooth it all out after the rough; change from jumpy poses to flowing
- Definition: The stage in which stepped keys are converted to smooth interpolation and refined.
- Example: Clean up the arcs in the spline pass.
- Related: blocking; animation curve

## animation curve
- Plain: the graph with handles; the line that shows speed; f-curve
- Definition: A graph of a property's value over time between keyframes.
- Example: Flatten the animation curve at the contact.
- Related: easing curve; keyframe

## moving hold
- Plain: character looks frozen when standing still; tiny movement so it stays alive
- Definition: A pose held with slight continuing motion.
- Example: Use a moving hold while she listens.
- Related: secondary action; idle animation

## idle animation
- Plain: what they do when nothing's happening; breathing and swaying
- Definition: A looping animation played while a character is inactive.
- Example: Make an idle animation for the shopkeeper.
- Related: loop; moving hold

## settle
- Plain: wobbles a little before it stops; comes to rest naturally
- Definition: The small motion as a body comes to rest after an action.
- Example: Add a settle after the landing.
- Related: overshoot; follow-through

## line of action
- Plain: body looks stiff; give the pose more flow
- Definition: An imaginary curve through a figure that gives a pose direction and energy.
- Example: Strengthen the line of action in the throw.
- Related: staging; silhouette

## silhouette
- Plain: can you tell what it is as a black shape
- Definition: The outline of a figure or object as a solid shape.
- Example: Check the silhouette of the attack pose.
- Related: staging; line of action

## twinning
- Plain: both arms doing the same thing; looks mirrored
- Definition: Mirrored poses in which both sides of the body match.
- Example: Break the twinning in the shrug.
- Related: staging; line of action

## smear frame
- Plain: blurry stretched drawing for fast moves; motion lines in one frame
- Definition: A distorted frame that suggests very fast movement.
- Example: Add a smear frame to the sword swing.
- Related: squash and stretch; motion blur

## frame rate
- Plain: how smooth it plays; choppy; frames per second; FPS
- Definition: The number of frames shown each second.
- Example: State the frame rate of the export.
- Related: animating on twos; motion blur

## animating on twos
- Plain: choppy like anime; stuttery movement like Spider-Verse; hold each drawing for two frames
- Definition: Showing each drawing for two frames so that motion updates at half the frame rate.
- Example: Keep the character animating on twos.
- Related: frame rate; stepped interpolation

## stepped interpolation
- Plain: jumps from pose to pose; no smoothing between
- Definition: Holding each value until the next keyframe with no in-between values.
- Example: Use stepped interpolation for the puppet style.
- Related: blocking; animating on twos

## lip sync
- Plain: mouth matches the words
- Definition: Matching mouth shapes to spoken sound.
- Example: Tighten the lip sync on the final line.
- Related: viseme; blend shape

## viseme
- Plain: mouth shape for each sound
- Definition: The visible mouth shape that corresponds to a speech sound.
- Example: Add a viseme for closed-lip sounds.
- Related: lip sync; blend shape

## blend shape
- Plain: slider to make it smile; face morphs into another expression; shape key
- Definition: A stored deformation of a mesh that can be mixed in by degree.
- Example: Model a blend shape for the smirk.
- Related: facial rig; viseme

## facial rig
- Plain: controls for the face
- Definition: The controls and deformations used to animate a face.
- Example: Extend the facial rig with cheek controls.
- Related: blend shape; rig

## forward kinematics
- Plain: swing the arm from the shoulder; rotate each joint myself
- Definition: Posing a chain by rotating each joint in turn from the root.
- Example: Animate the arm swing with forward kinematics.
- Related: inverse kinematics; rig

## weight painting
- Plain: elbow bends weirdly; paint how much each bone moves the skin
- Definition: Setting a mesh's joint influences by painting values on its surface.
- Example: Fix the shoulder with weight painting.
- Related: skinning; rig

## root motion
- Plain: animation actually moves the character forward
- Definition: Movement of a character's root stored in the animation itself.
- Example: Export the dodge with root motion.
- Related: foot sliding; walk cycle

## motion capture
- Plain: record a real person and put it on the character; suit with dots
- Definition: Recording real movement and applying it to a digital character.
- Example: Base the fight on motion capture.
- Related: retargeting; animation clean-up

## retargeting
- Plain: use the same animation on a different character; arms go through the body on the other model
- Definition: Transferring animation between skeletons of different proportions.
- Example: Correct the elbows after retargeting.
- Related: motion capture; rig

## animation blending
- Plain: go from walking to running smoothly; no snap between moves
- Definition: Mixing animations to move smoothly from one to another.
- Example: Add animation blending between walk and run.
- Related: animation state machine; crossfade

## rotoscoping
- Plain: trace over the video; cut the person out frame by frame
- Definition: Tracing footage frame by frame to animate it or to make a matte.
- Example: Isolate the dancer by rotoscoping.
- Related: matte; motion capture

## stop motion
- Plain: clay figures moved bit by bit; photos of toys
- Definition: Animating physical objects by photographing small changes in position.
- Example: Give the title a stop motion look.
- Related: animating on twos

## cel shading
- Plain: 3D that looks like a cartoon; flat colours with outlines; anime look in 3D
- Definition: Rendering three-dimensional models with flat bands of tone to resemble drawing.
- Example: Render the hero with cel shading.
- Related: toon outline; shader

## motion graphics
- Plain: moving text and shapes; animated logo; explainer video style
- Definition: Animated graphic design, usually type, shapes and icons.
- Example: Produce motion graphics for the intro.
- Related: kinetic typography; easing curve

## kinetic typography
- Plain: words fly around with the voice; animated lyrics
- Definition: Animating text to express meaning or rhythm.
- Example: Set the quote as kinetic typography.
- Related: motion graphics; stagger

## morphing
- Plain: one shape turns into another
- Definition: A continuous transformation from one shape or image into another.
- Example: Reveal the logo by morphing the circle.
- Related: crossfade; blend shape

## seamless loop
- Plain: repeats without a jump; gif that goes forever
- Definition: A sequence whose end matches its beginning so it repeats invisibly.
- Example: Make the background a seamless loop.
- Related: walk cycle; idle animation

## storyboard
- Plain: comic strip of the video; sketch each shot
- Definition: A sequence of drawings that plans the shots.
- Example: Draw a storyboard for the chase.
- Related: animatic; shot composition

## animatic
- Plain: rough video made from the sketches with sound
- Definition: A timed storyboard, usually with temporary sound.
- Example: Cut an animatic to test the pace.
- Related: storyboard; timing

## shot composition
- Plain: how things are placed in the picture; looks off-balance
- Definition: The arrangement of elements within the frame.
- Example: Improve the shot composition of the opening.
- Related: rule of thirds; staging

## rule of thirds
- Plain: don't put it dead centre; divide the picture in nine
- Definition: A guide that places key elements on lines dividing the frame into thirds.
- Example: Reframe the character using the rule of thirds.
- Related: shot composition

## camera shake
- Plain: make it feel like handheld; screen shakes when it explodes
- Definition: Small irregular camera movement that suggests impact or handheld filming.
- Example: Add camera shake on the explosion.
- Related: motion blur; easing curve

## dolly shot
- Plain: camera moves in closer; glide towards them
- Definition: A shot in which the camera itself moves towards, away from or beside the subject.
- Example: Open with a slow dolly shot.
- Related: tracking shot; focal length

## tracking shot
- Plain: camera follows them as they walk
- Definition: A shot in which the camera moves along with the subject.
- Example: Follow the runner in a tracking shot.
- Related: dolly shot; parallax

## depth of field
- Plain: blurry background; only the face is sharp
- Definition: The range of distance that appears acceptably sharp.
- Example: Use a shallow depth of field on the ring.
- Related: focal length; bokeh

## focal length
- Plain: zoomed-in look; wide fisheye look; face looks stretched up close
- Definition: A lens property that sets field of view and magnification.
- Example: Try a longer focal length for the portrait.
- Related: depth of field; field of view

## motion blur
- Plain: streaky when it moves fast; looks too crisp and fake
- Definition: Streaking of moving objects caused by exposure over time.
- Example: Enable motion blur on the wheels.
- Related: frame rate; smear frame

## three-point lighting
- Plain: main light plus a soft light and one from behind; classic portrait lighting
- Definition: A lighting setup with key, fill and back lights.
- Example: Start with three-point lighting on the bust.
- Related: rim lighting; key light

## rim lighting
- Plain: glowing edge around them; light from behind to make them pop
- Definition: Light from behind that outlines a subject's edge.
- Example: Add rim lighting to separate her from the wall.
- Related: three-point lighting

## global illumination
- Plain: light bounces around the room; looks realistic; colours reflect on each other
- Definition: Simulating light that bounces between surfaces.
- Example: Enable global illumination for the interior.
- Related: ray tracing; ambient occlusion

## ambient occlusion
- Plain: soft dark bits in the corners; shadow where things touch
- Definition: Shading that darkens creases and contact areas that receive less ambient light.
- Example: Add ambient occlusion to ground the props.
- Related: global illumination; contact shadow

## ray tracing
- Plain: realistic reflections and shadows
- Definition: Rendering by following light paths through a scene.
- Example: Use ray tracing for the glass.
- Related: global illumination; path tracing

## subsurface scattering
- Plain: skin looks like plastic; light glows through the ear; waxy look
- Definition: Light entering a translucent material, scattering and leaving elsewhere.
- Example: Add subsurface scattering to the skin.
- Related: shader; translucency

## physically based rendering
- Plain: metal looks like metal; realistic materials; pbr materials; wood looks wet and oily, not plastic
- Definition: Shading that models how light interacts with real materials.
- Example: Convert the props to physically based rendering.
- Related: roughness map; global illumination

## roughness map
- Plain: some parts shiny and some dull; smudges on the glass
- Definition: A texture that sets how sharp or blurred reflections are across a surface.
- Example: Paint a roughness map for the worn handle.
- Related: physically based rendering; texture map

## normal map
- Plain: fake bumps without more polygons; make the bricks look bumpy
- Definition: A texture that alters surface direction to suggest detail without extra geometry.
- Example: Bake a normal map from the sculpt.
- Related: displacement map; texture baking

## displacement map
- Plain: real bumps that change the shape
- Definition: A texture that moves the surface itself.
- Example: Use a displacement map for the cobbles.
- Related: normal map; subdivision surface

## UV unwrapping
- Plain: texture looks stretched; flatten the model like a paper cut-out
- Definition: Laying a model's surface out flat so that textures can be mapped onto it.
- Example: Redo the UV unwrapping of the boots.
- Related: texture map; seam

## texture baking
- Plain: save the lighting into the picture so it runs faster
- Definition: Computing surface detail or lighting in advance and storing it in textures.
- Example: Use texture baking for the static lights.
- Related: normal map; lightmap

## topology
- Plain: mesh looks messy; edges don't flow around the mouth
- Definition: The arrangement of vertices, edges and faces in a mesh.
- Example: Clean up the topology around the eyes.
- Related: retopology; edge loop

## retopology
- Plain: sculpt has millions of polygons; rebuild it lighter
- Definition: Rebuilding a mesh with cleaner, usually lighter, structure.
- Example: Do the retopology before rigging.
- Related: topology; polygon count

## polygon count
- Plain: too heavy for the game; too many triangles; laggy model
- Definition: The number of polygons in a model.
- Example: Reduce the polygon count of the trees.
- Related: level of detail; retopology

## level of detail
- Plain: simpler version when it's far away
- Definition: Swapping in simpler models as distance grows.
- Example: Add level of detail to the buildings.
- Related: polygon count

## subdivision surface
- Plain: make the blocky model smooth
- Definition: A method that smooths a coarse mesh by repeatedly dividing its faces.
- Example: Apply a subdivision surface to the vase.
- Related: topology; crease

## low-poly style
- Plain: chunky simple 3D; visible triangles; old PlayStation look
- Definition: A look that uses deliberately few, visible polygons.
- Example: Build the island in a low-poly style.
- Related: polygon count; flat shading

## shader
- Plain: the thing that makes it look like water or toon; surface effect
- Definition: A program that computes how surfaces or pixels are drawn.
- Example: Write a shader for the hologram.
- Related: physically based rendering; cel shading

## particle system
- Plain: sparks, smoke, snow; lots of tiny bits flying
- Definition: A simulation of many small elements, used for effects such as smoke or sparks.
- Example: Emit the dust from a particle system.
- Related: emitter; fluid simulation

## fluid simulation
- Plain: water that splashes properly; realistic smoke
- Definition: Computing the motion of liquids or gases.
- Example: Use a fluid simulation for the spill.
- Related: particle system

## cloth simulation
- Plain: cape moves by itself; fabric that folds; sails and fabric that fill and fold
- Definition: Computing how fabric moves and collides.
- Example: Run a cloth simulation on the skirt.
- Related: rigid body simulation; follow-through

## rigid body simulation
- Plain: things fall and crash into each other; bricks tumbling
- Definition: Computing the motion and collision of solid objects that do not deform.
- Example: Break the wall with a rigid body simulation.
- Related: cloth simulation; collision detection

## clipping
- Plain: hand goes through the leg; clothes poke through the body; intersection; surfaces pass through each other
- Definition: Visible intersection of meshes that should not overlap.
- Example: Remove the clipping between the cape and the legs.
- Related: collision detection; skinning

## z-fighting
- Plain: two surfaces flicker on top of each other
- Definition: Flicker where two surfaces lie at almost the same depth.
- Example: Separate the decal to stop the z-fighting.
- Related: depth buffer

## compositing
- Plain: put the layers together; add the character to the real video
- Definition: Combining separately made images into one.
- Example: Match the grain during compositing.
- Related: chroma keying; render pass

## chroma keying
- Plain: green screen; remove the background colour
- Definition: Replacing a chosen background colour with other imagery.
- Example: Refine the hair edge in the chroma keying.
- Related: compositing; matte

## matte
- Plain: the cut-out mask; which part to keep
- Definition: An image that defines which areas of a layer are visible.
- Example: Feather the edge of the matte.
- Related: rotoscoping; chroma keying

## colour grading
- Plain: cinematic colours; give it a moody look; orange and teal; final colour pass that makes it feel like film
- Definition: Adjusting colour and tone to set a look.
- Example: Apply cooler colour grading to the flashback.
- Related: look-up table; contrast

## uncanny valley
- Plain: looks almost human but creepy
- Definition: Unease caused by a figure that is nearly but not quite lifelike.
- Example: Simplify the face to avoid the uncanny valley.
- Related: facial rig; exaggeration

## render time
- Plain: takes forever to export
- Definition: The time needed to compute the final images.
- Example: Cut the render time of the forest shot.
- Related: polygon count; denoising

## denoising
- Plain: grainy speckled render; clean up the dots
- Definition: Removing random noise from a rendered or recorded image.
- Example: Apply denoising to the night shots.
- Related: render time; ray tracing

## rendering
- Plain: turn the scene into the final picture; export the image; press go and wait for the picture
- Definition: Turning a scene into an image or a sequence of images.
- Example: Speed up the rendering of the intro.
- Related: render time; ray tracing

## procedural noise
- Plain: make sand and clouds with maths; random but natural looking pattern; break up the flat look
- Definition: Mathematical randomness used for natural patterns such as sand, wood and clouds.
- Example: Break up the ground colour with procedural noise.
- Related: noise function; normal map; shader

## metalness map
- Plain: which bits are metal; make it look like real steel; shiny like chrome
- Definition: A texture that says which parts of a surface behave like metal.
- Example: Paint a metalness map for the armour.
- Related: roughness map; physically based rendering

## liquid distortion
- Plain: picture wobbles like water; ripple when I hover; melty warp effect
- Definition: A watery warping effect applied to an image or a scene.
- Example: Add liquid distortion to the title card.
- Related: displacement map; shader

## Gerstner waves
- Plain: make a flat plane move like the sea; proper ocean swell; pointy wave tops
- Definition: A wave formula that shapes a flat surface into a realistic ocean swell.
- Example: Drive the sea surface with Gerstner waves.
- Related: Jacobian foam; buoyancy; fluid simulation

## buoyancy
- Plain: boat should bob up and down; float on the water properly; stuff rides the waves
- Definition: The upward push of a fluid that makes objects float and ride on water.
- Example: Add buoyancy to the barrels.
- Related: Gerstner waves; rigid body simulation

## Jacobian foam
- Plain: white bits on top of the waves; froth where the waves bunch up; sea foam
- Definition: White foam placed where wave crests pinch together.
- Example: Add Jacobian foam to the storm sea.
- Related: Gerstner waves

## depth absorption
- Plain: water gets darker the deeper it is; see the sand in the shallow part
- Definition: Water darkening with depth, so that shallows show the floor.
- Example: Add depth absorption to the lagoon.
- Related: volumetric lighting; shader

## ray marching
- Plain: draw soft clouds and fog; step through the smoke a bit at a time; fluffy sky
- Definition: Stepping along each view ray to draw clouds, fog and other volumes.
- Example: Render the clouds with ray marching.
- Related: ray tracing; volumetric lighting; shader

## volumetric lighting
- Plain: light beams you can see; sun rays through the dust; headlights in the fog; god rays
- Definition: Visible beams of light in fog, haze or dust.
- Example: Add volumetric lighting to the forest.
- Related: ray marching; rim lighting

## HDRI lighting
- Plain: light the scene with a sky photo; make it look like it's really outside; wrap a 360 picture round it
- Definition: Lighting a scene with a wide-range photograph of real surroundings, such as a sky.
- Example: Use HDRI lighting for the car shot.
- Related: global illumination; soft shadows; planar reflection

## soft shadows
- Plain: shadows are too sharp and hard; blurry edge on the shadow; like a cloudy day
- Definition: Shadows with blurred edges, as cast by large light sources.
- Example: Use soft shadows under the table.
- Related: ambient occlusion; three-point lighting

## planar reflection
- Plain: lake that mirrors the mountains; shiny floor showing the room
- Definition: A mirror-like reflection on a flat surface.
- Example: Add a planar reflection to the lake.
- Related: roughness map; HDRI lighting

## fractal lightning
- Plain: lightning bolt that splits into smaller ones; zappy branching bolts
- Definition: Branching bolts made by repeating a pattern at smaller scales.
- Example: Generate the storm with fractal lightning.
- Related: procedural noise; glow effect

## Voronoi fracture
- Plain: smash it into random chunks; break the wall into bits; planks and shards flying
- Definition: Breaking an object into irregular pieces along a cell pattern.
- Example: Break the ship's hull with a Voronoi fracture.
- Related: rigid body simulation; particle system

## GPU instancing
- Plain: draw thousands of the same tree without lag; copy grass everywhere cheaply
- Definition: Drawing many copies of one object cheaply in a single pass.
- Example: Draw the grass with GPU instancing.
- Related: draw call; level of detail

## exploded view
- Plain: pull all the parts apart so you see how it fits; pieces floating in the air; teardown
- Definition: A view with the parts separated to show how they fit together.
- Example: Animate an exploded view of the gearbox.
- Related: cutaway view; assembly mate

## cutaway view
- Plain: slice it open to see inside; half of the case missing
- Definition: A view with part of the outside removed to show the inside.
- Example: Show the engine in a cutaway view.
- Related: exploded view

## showreel
- Plain: short video of my best stuff; highlight clip for my portfolio
- Definition: A short highlight video of someone's best work.
- Example: Cut the clips into a showreel.
- Related: motion graphics; pacing

## OpenUSD
- Plain: file type for whole 3D scenes; move the scene between 3D programs; u s d
- Definition: An open file format for 3D scenes that many programs can share.
- Example: Export the set as OpenUSD.
- Related: level of detail; rendering

## Blender
- Plain: free 3D program; where I model and animate
- Definition: Free software for 3D modelling, animation and rendering.
- Example: Set up the scene in Blender.
- Related: rendering; keyframe

## After Effects
- Plain: adobe program for moving text and effects; where people make logo animations
- Definition: Software for motion graphics and compositing.
- Example: Build the title in After Effects.
- Related: motion graphics; compositing

## realistic 3D render
- Plain: make it realistic; make it look real; looks fake; looks cheap; looks like plastic; photorealistic; beautify the render; make the scene look better
- Definition: Broad goal. A render looks real because of its surfaces, light, small imperfections and camera, and each is separate work.
- Could mean: surfaces = physically based rendering, normal map, roughness map, subsurface scattering (skin, wood and metal stop looking like plastic); lighting = HDRI lighting, soft shadows, ambient occlusion, global illumination (light behaves as it does outdoors or in a room); imperfections = procedural noise, displacement map (dirt, scratches and uneven ground); camera and finish = depth of field, motion blur, colour grading (looks filmed, not computed)

## natural movement
- Plain: make it move more naturally; moves like a robot; make the animation realistic; make it more alive; feels stiff; feels lifeless; make it lively
- Definition: Broad goal. Movement looks natural because of its timing, its weight, what trails behind and its small extras.
- Could mean: timing = easing curve, spacing, timing (starts and stops gently instead of at one speed); weight = anticipation, squash and stretch, settle (feels heavy or light); trailing parts = follow-through, overlapping action (hair, tails and clothes keep moving); life = secondary action, moving hold, idle animation (never fully frozen); source = motion capture (copied from a real performance)

## convincing weight
- Plain: it needs more weight; feels floaty; looks like it weighs nothing; make it heavier; no impact
- Definition: Broad goal. Weight is shown by how a thing starts, lands and affects what is around it.
- Could mean: build-up = anticipation, timing (it takes effort to start moving); landing = squash and stretch, settle, overshoot (it gives and recovers); surroundings = camera shake, particle system (dust and shake sell the hit)

## cinematic shot
- Plain: make it cinematic; make it look like a movie; film look; epic camera
- Definition: Broad goal. A cinematic look comes from camera movement, framing, lens, light and colour.
- Could mean: camera movement = dolly shot, tracking shot, ease in, ease out (glides instead of snapping); framing = shot composition, rule of thirds (what the eye goes to first); lens = focal length, depth of field, motion blur (soft background, film-like movement); light and colour = three-point lighting, volumetric lighting, colour grading (mood)

## realistic water
- Plain: make the water look real; ocean looks like jelly; better sea; water looks fake
- Definition: Broad goal. Water is convincing because of its shape, foam, depth and what floats on it.
- Could mean: shape = Gerstner waves, fluid simulation (real swell or splashes); foam = Jacobian foam (white crests); depth = depth absorption, planar reflection (darker when deep, mirrors the sky); objects = buoyancy (boats ride the waves)

## realistic outdoor scene
- Plain: make the road look real; snow looks fake; make the landscape better; ground looks flat
- Definition: Broad goal. An outdoor scene is convincing because of its ground detail, sky light, air and camera.
- Could mean: ground = procedural noise, normal map, roughness map, displacement map (uneven, wet or dusty ground); sky light = HDRI lighting, soft shadows, ambient occlusion (lit by a real sky); air = volumetric lighting, ray marching (haze, fog and clouds); camera and finish = motion blur, colour grading (looks filmed)

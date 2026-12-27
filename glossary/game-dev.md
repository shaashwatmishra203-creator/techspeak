# Game development

One entry per `##` heading. Edit freely: TechSpeak re-reads this file for every rewrite.
Plain meanings matter most. They are the everyday words you would use before you know the term.

## game loop
- Plain: the bit that runs over and over to keep the game going
- Definition: The cycle that reads input, updates the game state and draws each frame.
- Example: Move the timer into the game loop.
- Related: delta time; frame rate

## delta time
- Plain: runs faster on a fast computer; speed depends on the frame rate
- Definition: The time elapsed since the previous frame, used to make movement independent of frame rate.
- Example: Multiply the velocity by delta time.
- Related: frame rate; fixed timestep

## fixed timestep
- Plain: physics goes weird when it lags
- Definition: Updating the simulation in constant time increments.
- Example: Run the physics on a fixed timestep.
- Related: delta time; rigid body simulation

## hitbox
- Plain: bullets go through him; I touched it but it didn't count
- Definition: An invisible shape used to detect hits on an object.
- Example: Enlarge the hitbox of the coin.
- Related: collision detection; hurtbox

## game feel
- Plain: controls feel floaty; makes hitting things satisfying; juice
- Definition: The tactile quality of a game's controls and feedback.
- Example: Improve the game feel of the jump.
- Related: screen shake; input buffering

## input buffering
- Plain: I pressed jump just before landing and it ignored me
- Definition: Storing an input briefly so that it takes effect when it becomes valid.
- Example: Add input buffering to the attack combo.
- Related: coyote time; game feel

## coyote time
- Plain: let me jump just after I run off the edge
- Definition: A short grace period in which a character can still jump after leaving a ledge.
- Example: Add coyote time to the platforming.
- Related: input buffering; game feel

## screen shake
- Plain: screen rumbles when something explodes
- Definition: A brief camera shake that emphasises impact.
- Example: Add screen shake to the boss landing.
- Related: game feel; hit stop

## hit stop
- Plain: freezes for a split second when you land a punch
- Definition: A momentary pause on impact that conveys force.
- Example: Add hit stop to heavy attacks.
- Related: screen shake; game feel

## non-player character
- Plain: shopkeeper or villager; computer-controlled people
- Definition: A character controlled by the game rather than a player.
- Example: Give each non-player character a routine.
- Related: behaviour tree; pathfinding

## pathfinding
- Plain: enemies get stuck on walls; find a way to the player
- Definition: Computing a route between two points around obstacles.
- Example: Fix the pathfinding near doors.
- Related: navigation mesh; A* search

## navigation mesh
- Plain: the area where enemies are allowed to walk
- Definition: A simplified surface that marks where agents can move.
- Example: Rebuild the navigation mesh after moving the bridge.
- Related: pathfinding

## aggro range
- Plain: how close before they attack
- Definition: The distance at which an enemy notices and engages the player.
- Example: Shorten the aggro range of the guards.
- Related: non-player character

## procedural generation
- Plain: different level every time; world makes itself like Minecraft
- Definition: Creating content by algorithm rather than by hand.
- Example: Use procedural generation for the caves.
- Related: random seed; noise function

## random seed
- Plain: get the same random world again; share the code of the level
- Definition: A starting value that makes a pseudo-random sequence repeatable.
- Example: Expose the random seed on the menu.
- Related: procedural generation

## noise function
- Plain: natural-looking hills; not totally random, smooth random
- Definition: A function that produces smooth, pseudo-random variation.
- Example: Shape the terrain with a noise function.
- Related: procedural generation

## object pooling
- Plain: lags when lots of bullets spawn; reuse them instead of making new ones
- Definition: Reusing a set of pre-made objects instead of creating and destroying them.
- Example: Use object pooling for the projectiles.
- Related: garbage collection; instancing

## spawn point
- Plain: where you come back; where enemies appear
- Definition: A location at which characters or items enter the game.
- Example: Move the spawn point away from the trap.
- Related: respawn; checkpoint

## game checkpoint
- Plain: don't send me back to the start when I die
- Definition: A point from which play resumes after failure.
- Example: Add a game checkpoint before the boss.
- Related: spawn point; save system

## save system
- Plain: remember my progress; carry on where I left off
- Definition: The code that stores and restores a player's progress.
- Example: Extend the save system to the inventory.
- Related: serialization; game checkpoint

## heads-up display
- Plain: health bar and ammo on screen; the info over the game
- Definition: Information drawn over the game view during play.
- Example: Simplify the heads-up display.
- Related: user interface; minimap

## difficulty curve
- Plain: too easy then suddenly impossible
- Definition: The way challenge changes as a game progresses.
- Example: Smooth the difficulty curve after level three.
- Related: game balance; onboarding

## game balance
- Plain: one weapon is way too strong; unfair
- Definition: Tuning elements so that no option dominates unfairly.
- Example: Review the game balance of the classes.
- Related: difficulty curve

## power-up
- Plain: temporary boost you pick up; star that makes you invincible
- Definition: An item that grants a temporary or added ability.
- Example: Limit the duration of the power-up.
- Related: cooldown

## cooldown
- Plain: can't use it again straight away; wait before the next one
- Definition: A period during which an ability cannot be reused.
- Example: Show the cooldown on the ability icon.
- Related: power-up; game balance

## experience points
- Plain: level up by doing stuff; earn points to get stronger
- Definition: Points earned through play that advance a character's level.
- Example: Rebalance the experience points per quest.
- Related: skill tree; progression

## skill tree
- Plain: unlock abilities one after another; choose your upgrades
- Definition: A branching set of abilities unlocked in order.
- Example: Design a skill tree for the mage.
- Related: experience points

## loot table
- Plain: random stuff enemies drop; chances for rare items
- Definition: A list of possible rewards with their probabilities.
- Example: Adjust the loot table of the chest.
- Related: random number generation

## tile map
- Plain: level made of squares; grid of little pictures
- Definition: A level built from a grid of reusable tiles.
- Example: Draw the dungeon with a tile map.
- Related: sprite sheet

## sprite sheet
- Plain: all the little animation pictures in one file
- Definition: One image that holds many frames or sprites.
- Example: Pack the run frames into a sprite sheet.
- Related: tile map; animation frame

## ragdoll physics
- Plain: goes floppy when he dies
- Definition: Simulating a limp body as connected rigid parts.
- Example: Switch to ragdoll physics on defeat.
- Related: rigid body simulation

## raycasting
- Plain: check what I'm looking at; draw an invisible line and see what it hits
- Definition: Testing what a straight line through the scene intersects.
- Example: Select the item with raycasting.
- Related: collision detection; hitbox

## netcode
- Plain: laggy online; other players teleport about
- Definition: The code that keeps a multiplayer game's state consistent over a network.
- Example: Review the netcode for the racing mode.
- Related: client-side prediction; latency

## client-side prediction
- Plain: my own moves feel delayed online
- Definition: Applying a player's input locally before the server confirms it.
- Example: Add client-side prediction to movement.
- Related: netcode; server reconciliation

## authoritative server
- Plain: stop people cheating by changing their numbers
- Definition: A server whose version of the game state is final.
- Example: Move damage checks to an authoritative server.
- Related: netcode; client-side prediction

## occlusion culling
- Plain: don't draw what's behind the wall
- Definition: Skipping the drawing of objects hidden behind others.
- Example: Enable occlusion culling indoors.
- Related: level of detail; draw call

## draw call
- Plain: too many separate things being drawn; slow because of loads of objects
- Definition: A command that tells the graphics processor to draw something.
- Example: Reduce the draw calls in the market scene.
- Related: batching; instancing

## playtesting
- Plain: watch people play and see where they get stuck
- Definition: Observing people play in order to evaluate a game.
- Example: Plan playtesting for the tutorial.
- Related: usability testing

## game engine
- Plain: unity or unreal; the program I build the game in
- Definition: Software that provides a game's graphics, physics and input, such as Unity.
- Example: Choose a game engine for the prototype.
- Related: physics engine; game loop

## better game feel
- Plain: make it feel better; make it juicy; controls feel bad; jump feels off; hits feel weak; more satisfying
- Definition: Broad goal. Game feel comes from the response to input, impact, movement and sound.
- Could mean: response = input buffering, coyote time, game loop (it obeys at once and forgives near misses); impact = hit stop, screen shake, particle system (hits land hard); movement = easing curve, squash and stretch, anticipation (jumps and turns have shape); sound = sound design, audio synchronisation (every action is heard)

## more fun to play
- Plain: make it fun; it's boring; level is boring; make it more interesting; players get bored; make it harder
- Definition: Broad goal. Fun depends on challenge, choices, rewards, variety and feel.
- Could mean: challenge = difficulty curve, game balance, playtesting (neither dull nor unfair); choices = power-up, skill tree, cooldown (something to decide); rewards = experience points, loot table, game checkpoint (reasons to go on); variety = procedural generation, spawn point (not the same each time); feel = game feel, screen shake (nice to control)

## smarter enemies
- Plain: enemies are dumb; make them smarter; ai is stupid; bots just stand there
- Definition: Broad goal. Enemies seem smart because of how they move, notice, decide and work together.
- Could mean: movement = pathfinding, navigation mesh, obstacle avoidance (they reach you without getting stuck); noticing = aggro range, raycasting (they see and hear fairly); deciding = behaviour tree, state machine (attack, hide or flee); difficulty = difficulty curve, game balance (hard but fair)

# Software engineering

One entry per `##` heading. Edit freely: TechSpeak re-reads this file for every rewrite.
Plain meanings matter most. They are the everyday words you would use before you know the term.

## caching
- Plain: remember the answers for a bit; don't fetch it every time; keep a copy handy
- Definition: Storing results so later requests are served faster.
- Example: Add caching to the product list endpoint.
- Related: cache invalidation; time to live

## cache invalidation
- Plain: still shows the old version; clear the saved copy when it changes
- Definition: Removing or refreshing cached data once it is out of date.
- Example: Fix the cache invalidation after a price update.
- Related: caching; stale data

## time to live
- Plain: how long to keep it before checking again
- Definition: The period for which cached data is treated as valid.
- Example: Shorten the time to live for stock levels.
- Related: caching; cache invalidation

## idempotency
- Plain: clicking twice shouldn't do it twice; safe to retry; don't charge them two times
- Definition: The property that repeating an operation has the same effect as doing it once.
- Example: Guarantee idempotency for the payment request.
- Related: retry; deduplication

## debouncing
- Plain: wait till they stop typing; don't search on every letter
- Definition: Delaying an action until input has stopped for a set interval.
- Example: Apply debouncing to the search field.
- Related: throttling; event handler

## throttling
- Plain: only let it run every so often; it fires too many times when scrolling
- Definition: Limiting how often a function may run.
- Example: Use throttling on the scroll handler.
- Related: debouncing; rate limiting

## rate limiting
- Plain: stop people hammering the API; too many requests from one user
- Definition: Capping how many requests a client may make in a period.
- Example: Add rate limiting to the login route.
- Related: throttling; denial of service

## race condition
- Plain: sometimes works sometimes doesn't; two things happen at once and break; depends which finishes first
- Definition: A fault in which the result depends on the timing of concurrent operations.
- Example: Track down the race condition in the upload queue.
- Related: mutex; concurrency; deadlock

## deadlock
- Plain: both stuck waiting for each other; whole thing freezes
- Definition: A state in which operations wait on one another and none can proceed.
- Example: Resolve the deadlock between the two transactions.
- Related: mutex; race condition

## mutex
- Plain: only one at a time; lock it while I'm using it
- Definition: A lock that lets only one thread access a resource at a time.
- Example: Protect the counter with a mutex.
- Related: race condition; critical section

## concurrency
- Plain: doing several things at the same time; lots of people using it at once
- Definition: Managing multiple tasks whose execution overlaps.
- Example: Limit the concurrency of the import job.
- Related: parallelism; race condition

## asynchronous processing
- Plain: don't make them wait; do it in the background; page freezes while it works
- Definition: Running work without blocking the caller until it finishes.
- Example: Move the report export to asynchronous processing.
- Related: message queue; background job

## message queue
- Plain: line of jobs waiting; send it off to be done later
- Definition: A buffer that passes messages between senders and workers.
- Example: Send the emails through a message queue.
- Related: background job; asynchronous processing

## background job
- Plain: runs later by itself; does it behind the scenes
- Definition: Work executed outside the request that triggered it.
- Example: Resize the images in a background job.
- Related: message queue; scheduled task

## scheduled task
- Plain: runs every night; do it automatically each Monday; cron job
- Definition: Work that runs at set times.
- Example: Create a scheduled task for the weekly digest.
- Related: background job

## memory leak
- Plain: gets slower the longer it's open; keeps eating RAM
- Definition: Memory that is no longer needed but is never released.
- Example: Find the memory leak in the editor tab.
- Related: garbage collection; profiling

## garbage collection
- Plain: cleans up unused memory; random little pauses
- Definition: Automatic reclaiming of memory that is no longer reachable.
- Example: Measure the pauses caused by garbage collection.
- Related: memory leak

## profiling
- Plain: find out which part is slow; see where the time goes
- Definition: Measuring where a program spends time or memory.
- Example: Start with profiling the startup path.
- Related: bottleneck; latency

## bottleneck
- Plain: the one part holding everything up
- Definition: The component that limits overall throughput.
- Example: Identify the bottleneck in the import pipeline.
- Related: profiling; throughput

## latency
- Plain: lag; delay before it responds; takes ages to react
- Definition: The time between a request and its response.
- Example: Reduce the latency of the search request.
- Related: throughput; round trip time

## throughput
- Plain: how much it can handle per second; can't keep up
- Definition: The amount of work completed per unit of time.
- Example: Measure the throughput of the ingest service.
- Related: latency; scalability

## scalability
- Plain: cope with way more users; falls over when it gets busy
- Definition: A system's ability to handle growing load by adding resources.
- Example: Assess the scalability of the chat service.
- Related: load balancing; horizontal scaling

## load balancing
- Plain: share the traffic between servers
- Definition: Distributing requests across several servers.
- Example: Put load balancing in front of the API.
- Related: horizontal scaling; failover

## horizontal scaling
- Plain: add more machines instead of a bigger one
- Definition: Increasing capacity by adding instances.
- Example: Prepare the worker for horizontal scaling.
- Related: scalability; load balancing

## N+1 query
- Plain: asks the database again for every row; same query over and over in a loop
- Definition: A pattern in which one query for a list triggers a further query for each item.
- Example: Remove the N+1 query from the orders page.
- Related: eager loading; database index

## database index
- Plain: make lookups faster; searching the table takes forever
- Definition: A structure that speeds up finding rows by chosen columns.
- Example: Add a database index on the email column.
- Related: query plan; full table scan

## pagination
- Plain: show 20 at a time; next page button; loading everything at once is slow
- Definition: Splitting a result set into pages.
- Example: Add pagination to the customer list.
- Related: infinite scroll; cursor

## lazy loading
- Plain: only load it when needed; don't load all the pictures at once
- Definition: Deferring loading until the resource is needed.
- Example: Use lazy loading for the gallery images.
- Related: code splitting; eager loading

## code splitting
- Plain: don't send all the code at once; first load is too big
- Definition: Dividing a bundle into parts loaded on demand.
- Example: Apply code splitting to the admin area.
- Related: lazy loading; tree shaking

## tree shaking
- Plain: throw out code we don't use; bundle is huge
- Definition: Removing unused exports from a bundle at build time.
- Example: Check that tree shaking drops the unused icons.
- Related: code splitting; minification

## database transaction
- Plain: all of it happens or none of it; don't leave it half saved
- Definition: A group of operations that succeeds or fails as one unit.
- Example: Wrap the transfer in a database transaction.
- Related: rollback; atomicity

## rollback
- Plain: undo it if something breaks; go back to the last working version
- Definition: Returning a system or data to an earlier state.
- Example: Add a rollback step to the deployment.
- Related: database transaction; deployment

## schema migration
- Plain: change the database layout without losing data; add a column safely
- Definition: A versioned change to a database's structure.
- Example: Write a schema migration for the new address field.
- Related: rollback; database schema

## database schema
- Plain: how the tables are set up
- Definition: The structure of tables, fields and relationships in a database.
- Example: Review the database schema for the booking module.
- Related: schema migration; normalisation

## data normalisation
- Plain: same info stored in lots of places; stop copying the address everywhere
- Definition: Structuring data to remove redundancy.
- Example: Apply data normalisation to the customer tables.
- Related: database schema; foreign key

## foreign key
- Plain: links one table to another
- Definition: A column that references a row in another table.
- Example: Add a foreign key from orders to customers.
- Related: referential integrity; data normalisation

## authentication
- Plain: logging in; prove who you are
- Definition: Verifying a user's identity.
- Example: Add authentication to the dashboard.
- Related: authorisation; session

## authorisation
- Plain: who is allowed to do what; normal users shouldn't see admin stuff
- Definition: Deciding what an identified user may access.
- Example: Check authorisation on every project route.
- Related: authentication; role-based access control

## role-based access control
- Plain: admins, editors and viewers; different permissions for different people
- Definition: Granting permissions through roles assigned to users.
- Example: Introduce role-based access control for the workspace.
- Related: authorisation

## single sign-on
- Plain: log in with Google; one login for everything
- Definition: Letting users access several systems with one login.
- Example: Support single sign-on for company accounts.
- Related: authentication; OAuth

## multi-factor authentication
- Plain: code on your phone when logging in; second check
- Definition: Requiring two or more kinds of proof at sign-in.
- Example: Offer multi-factor authentication in settings.
- Related: authentication

## encryption
- Plain: scramble it so nobody can read it
- Definition: Encoding data so only holders of a key can read it.
- Example: Apply encryption to the stored tokens.
- Related: hashing; TLS

## hashing
- Plain: turn the password into something you can't reverse
- Definition: Mapping data to a fixed-size value that cannot practically be reversed.
- Example: Use a slow hashing function for passwords.
- Related: salt; encryption

## SQL injection
- Plain: someone types code in the box and messes with the database
- Definition: An attack that inserts SQL through unsanitised input.
- Example: Close the SQL injection in the search filter.
- Related: parameterised query; input validation

## cross-site scripting
- Plain: someone posts a script and it runs for other people
- Definition: An attack that runs injected script in other users' browsers.
- Example: Prevent cross-site scripting in the comments.
- Related: input sanitisation; content security policy

## input validation
- Plain: check what they typed; don't accept rubbish; must be a real email
- Definition: Checking that input meets expected rules before use.
- Example: Add input validation to the sign-up form.
- Related: input sanitisation; error handling

## error handling
- Plain: don't just crash; show something helpful when it fails
- Definition: Detecting failures and responding to them in a controlled way.
- Example: Improve the error handling around the file upload.
- Related: exception; graceful degradation

## graceful degradation
- Plain: still works a bit when something's down; don't break the whole page
- Definition: Keeping core functions available when parts fail.
- Example: Provide graceful degradation when the map service is down.
- Related: fallback; error handling

## retry with backoff
- Plain: try again but wait longer each time
- Definition: Repeating a failed operation with increasing delays.
- Example: Add retry with backoff to the webhook sender.
- Related: idempotency; circuit breaker

## circuit breaker
- Plain: stop calling it when it keeps failing
- Definition: A pattern that suspends calls to a failing dependency for a time.
- Example: Put a circuit breaker around the rates service.
- Related: retry with backoff; failover

## refactoring
- Plain: clean up the code without changing what it does; it's a mess, tidy it
- Definition: Restructuring code without altering its behaviour.
- Example: Limit this change to refactoring the parser.
- Related: technical debt; code smell

## technical debt
- Plain: shortcuts we need to fix later; messy old code slowing us down
- Definition: The future cost of expedient choices in code.
- Example: List the technical debt in the billing module.
- Related: refactoring; legacy code

## spaghetti code
- Plain: everything tangled together; touch one thing and another breaks
- Definition: Code with tangled control flow and unclear structure.
- Example: Untangle the spaghetti code in the event handlers.
- Related: coupling; refactoring

## coupling
- Plain: parts depend on each other too much; change one and have to change the other
- Definition: The degree to which modules depend on each other.
- Example: Reduce the coupling between the UI and the store.
- Related: cohesion; dependency injection

## modularity
- Plain: split it into separate pieces; one giant file
- Definition: Dividing a system into independent, replaceable parts.
- Example: Improve the modularity of the settings page.
- Related: coupling; separation of concerns

## separation of concerns
- Plain: keep the looks and the logic apart; each part does one job
- Definition: Dividing a program so that each part addresses one responsibility.
- Example: Restore the separation of concerns in this component.
- Related: modularity; coupling

## code duplication
- Plain: same code copied everywhere; fix it in five places
- Definition: The same logic repeated in several places.
- Example: Remove the code duplication across the three forms.
- Related: refactoring; abstraction

## dependency injection
- Plain: pass it in instead of making it inside
- Definition: Supplying an object's dependencies from outside.
- Example: Use dependency injection for the clock.
- Related: coupling; mock object

## design pattern
- Plain: usual way of solving this
- Definition: A reusable solution to a recurring design problem.
- Example: Name the design pattern used here.
- Related: observer pattern; singleton

## observer pattern
- Plain: tell everyone when it changes; other parts update automatically
- Definition: A pattern in which subscribers are notified of changes in a subject.
- Example: Notify the widgets through the observer pattern.
- Related: event-driven architecture; reactive programming

## event-driven architecture
- Plain: things react when something happens; when an order comes in, kick off the rest
- Definition: A structure in which components communicate through events.
- Example: Move order handling to an event-driven architecture.
- Related: message queue; webhook

## state management
- Plain: different parts of the app show different things; keep everything in sync
- Definition: Controlling how application data is stored, updated and shared.
- Example: Simplify the state management of the cart.
- Related: single source of truth; re-render

## single source of truth
- Plain: two places say different things; one place to change it
- Definition: Keeping each piece of data authoritative in exactly one place.
- Example: Make the server the single source of truth for prices.
- Related: state management; data normalisation

## re-render
- Plain: screen redraws too much; whole page refreshes when I type
- Definition: Running a component's drawing code again after a change.
- Example: Avoid the re-render of the list on every keystroke.
- Related: memoization; state management

## memoization
- Plain: don't work it out again if nothing changed
- Definition: Caching a function's result for given inputs.
- Example: Apply memoization to the filter function.
- Related: caching; pure function

## optimistic update
- Plain: show it straight away before the server says ok; like button should react instantly
- Definition: Updating the interface before the server confirms, and reverting on failure.
- Example: Use an optimistic update for likes.
- Related: latency; rollback

## real-time synchronisation
- Plain: see each other's changes live; like Google Docs; updates without refreshing
- Definition: Propagating changes to all clients as they happen.
- Example: Add real-time synchronisation to the board.
- Related: WebSocket; conflict resolution

## WebSocket
- Plain: keep the line open so it updates live
- Definition: A protocol for persistent two-way communication between browser and server.
- Example: Send chat messages over a WebSocket.
- Related: real-time synchronisation; polling

## polling
- Plain: keep checking if there's anything new
- Definition: Repeatedly requesting updates at intervals.
- Example: Replace polling with a push channel.
- Related: WebSocket; webhook

## webhook
- Plain: tell my app when something happens; they ping us
- Definition: An HTTP callback sent by one system when an event occurs.
- Example: Handle the payment webhook.
- Related: polling; event-driven architecture

## API
- Plain: let other programs talk to it; way for apps to connect
- Definition: An interface through which software uses another component.
- Example: Expose the inventory through an API.
- Related: REST; endpoint

## endpoint
- Plain: the address the app calls
- Definition: A specific URL and method that an API serves.
- Example: Add an endpoint for order status.
- Related: API; REST

## REST
- Plain: normal web API with get and post
- Definition: An architectural style for web APIs built on resources and standard HTTP methods.
- Example: Model the bookings as REST resources.
- Related: GraphQL; endpoint

## GraphQL
- Plain: ask for exactly the bits I need
- Definition: A query language for APIs in which clients specify the fields they want.
- Example: Fetch the profile screen through GraphQL.
- Related: REST; over-fetching

## serialization
- Plain: turn it into text to save or send
- Definition: Converting data structures into a storable or transmittable format.
- Example: Fix the serialization of dates.
- Related: parsing; JSON

## parsing
- Plain: read the file and pull the bits out; make sense of the text
- Definition: Analysing text to build structured data.
- Example: Handle quoted commas when parsing the CSV.
- Related: serialization; regular expression

## regular expression
- Plain: pattern to find text; match anything that looks like a phone number
- Definition: A pattern that describes a set of strings.
- Example: Match the invoice codes with a regular expression.
- Related: parsing

## unit test
- Plain: check one small piece works
- Definition: An automated test of a small piece of code in isolation.
- Example: Write a unit test for the tax calculation.
- Related: integration test; mock object

## integration test
- Plain: check the parts work together
- Definition: A test that exercises several components together.
- Example: Add an integration test for checkout.
- Related: unit test; end-to-end test

## end-to-end test
- Plain: test it like a real user clicking through
- Definition: A test that drives the whole system as a user would.
- Example: Cover sign-up with an end-to-end test.
- Related: integration test

## regression
- Plain: it worked before and now it doesn't; my last change broke it
- Definition: Previously working behaviour broken by a change.
- Example: Find the commit that caused the regression.
- Related: regression test; bisecting

## edge case
- Plain: weird situations; what if it's empty or huge
- Definition: An unusual input or condition at the limits of expected use.
- Example: Handle the edge case of an empty cart.
- Related: input validation; unit test

## mock object
- Plain: fake version for testing
- Definition: A stand-in that imitates a dependency in tests.
- Example: Replace the mail service with a mock object.
- Related: unit test; dependency injection

## continuous integration
- Plain: run the tests automatically on every push; run the tests by itself on every change; c i
- Definition: Automatically building and testing each change as it is merged.
- Example: Add the linter to continuous integration.
- Related: continuous deployment; pipeline

## continuous deployment
- Plain: goes live by itself after the tests pass
- Definition: Automatically releasing every change that passes the checks.
- Example: Enable continuous deployment for the docs site.
- Related: continuous integration; rollback

## feature flag
- Plain: switch to turn it on for some people; hide it until it's ready
- Definition: A runtime switch that enables or disables a feature.
- Example: Put the new editor behind a feature flag.
- Related: gradual rollout; A/B test

## A/B test
- Plain: show half the people one version and see which does better
- Definition: A controlled comparison of two variants on live users.
- Example: Run an A/B test on the headline.
- Related: feature flag; conversion rate

## containerisation
- Plain: pack it up so it runs the same everywhere; works on my machine but not yours
- Definition: Packaging software with its dependencies into isolated containers.
- Example: Use containerisation for the worker.
- Related: orchestration; environment variable

## environment variable
- Plain: settings kept outside the code; where to put the key
- Definition: A value supplied to a program by its environment.
- Example: Read the API key from an environment variable.
- Related: configuration; secret management

## version control
- Plain: save history of the code; go back to yesterday's version
- Definition: Tracking changes to files over time.
- Example: Put the configuration under version control.
- Related: branch; merge conflict

## merge conflict
- Plain: we both changed the same line
- Definition: Competing edits that a version control system cannot combine by itself.
- Example: Resolve the merge conflict in the config file.
- Related: version control; branch

## logging
- Plain: write down what happened so I can check later
- Definition: Recording events for later inspection.
- Example: Add logging around the sync step.
- Related: observability; stack trace

## observability
- Plain: can't tell what's going wrong in the live app; see what it's doing
- Definition: The ability to infer a system's internal state from its logs, metrics and traces.
- Example: Improve the observability of the worker.
- Related: logging; monitoring

## stack trace
- Plain: the big error text with line numbers
- Definition: The list of active calls at the point of an error.
- Example: Include the stack trace in the report.
- Related: logging; exception

## technical specification
- Plain: write down exactly how it should work
- Definition: A document that states how a system is to be built or behave.
- Example: Draft a technical specification for the export.
- Related: requirements

## offline support
- Plain: works without internet; saves and sends later
- Definition: The ability to work without a connection and synchronise later.
- Example: Add offline support to the field app.
- Related: service worker; real-time synchronisation

## cross-platform development
- Plain: one app for iPhone and Android
- Definition: Building for several operating systems from a shared codebase.
- Example: Evaluate cross-platform development for the companion app.
- Related: native app

## web scraping
- Plain: pull info off a website automatically
- Definition: Extracting data from web pages by program.
- Example: Collect the timetable through web scraping.
- Related: parsing; rate limiting

## algorithmic complexity
- Plain: gets way slower with more items; fine with 10 but dies with 10,000
- Definition: How running time or memory grows with input size.
- Example: Reduce the algorithmic complexity of the matching step.
- Related: profiling; bottleneck

## recursion
- Plain: function that calls itself; folders inside folders
- Definition: Solving a problem through calls to the same function on smaller parts.
- Example: Walk the folder tree with recursion.
- Related: base case; stack overflow

## accessibility tree
- Plain: what the screen reader sees
- Definition: The structure a browser exposes to assistive technology.
- Example: Check the button's name in the accessibility tree.
- Related: web accessibility; semantic HTML

## content delivery network
- Plain: slow for people far away; keep copies around the world
- Definition: Servers in many locations that deliver cached content from near the user.
- Example: Serve the images from a content delivery network.
- Related: caching; latency

## server-side rendering
- Plain: page is blank until the code loads; send the finished page
- Definition: Generating a page's HTML on the server for each request.
- Example: Use server-side rendering for the product page.
- Related: static site generation; hydration

## static site generation
- Plain: make all the pages ahead of time
- Definition: Producing pages as files at build time.
- Example: Use static site generation for the docs.
- Related: server-side rendering; content delivery network

## search engine optimisation
- Plain: show up on Google; nobody can find my site
- Definition: Improving a site so that it ranks well and appears correctly in search results.
- Example: Review the blog for search engine optimisation.
- Related: metadata; server-side rendering

## layout shift
- Plain: page jumps while it loads; button moves just as I tap it
- Definition: Unexpected movement of visible content while a page loads.
- Example: Eliminate the layout shift caused by the banner.
- Related: skeleton screen; lazy loading

## browser compatibility
- Plain: works in Chrome but not Safari
- Definition: Working correctly across different browsers.
- Example: Check browser compatibility of the date picker.
- Related: polyfill; progressive enhancement

## stale data
- Plain: shows old prices; not up to date
- Definition: Data that no longer matches its source.
- Example: Prevent stale data on the order page.
- Related: cache invalidation; time to live

## software development kit
- Plain: SDK; ready made toolkit for using their service; library from the company; s d k
- Definition: A set of tools and libraries for building on a platform or service.
- Example: Use the payment provider's software development kit.
- Related: API

## API key
- Plain: secret code to use their service; the password for the api; leaked my key
- Definition: A secret code that identifies and authorises a program using an API.
- Example: Move the API key out of the source code.
- Related: environment variable; authentication

## command-line interface
- Plain: typing commands instead of clicking; run it from the terminal; black window
- Definition: Controlling software with typed commands.
- Example: Add a command-line interface to the script.
- Related: API

## sandbox
- Plain: safe place to run stuff so it can't wreck my computer; try it without breaking anything
- Definition: An isolated space where code cannot harm the rest of the system.
- Example: Run the uploaded scripts in a sandbox.
- Related: containerisation

## repository
- Plain: project folder with all its history; the github folder; repo
- Definition: A project folder with its full version history.
- Example: Create a repository for the firmware.
- Related: version control; pull request

## pull request
- Plain: ask to add my changes; let someone check it before it goes in; p r
- Definition: A proposed change to a repository, open for review before merging.
- Example: Open a pull request for the login fix.
- Related: repository; merge conflict; continuous integration

## linter
- Plain: nags me about messy code; checks style automatically; red squiggles for style
- Definition: A tool that checks code for style problems and likely mistakes.
- Example: Fix the warnings from the linter.
- Related: refactoring; continuous integration

## ignore file
- Plain: stop git uploading my secrets; keep junk out of the repo; git ignore
- Definition: A file (.gitignore) listing what version control should leave out.
- Example: Add the build folder to the ignore file.
- Related: version control; environment variable

## headless browser
- Plain: browser with no window that clicks for me; robot browsing in the background; playwright thing
- Definition: A browser that runs without a window, controlled by code.
- Example: Take the screenshots with a headless browser.
- Related: end-to-end test; web scraping

## plugin
- Plain: add on that gives the tool new tricks; extension; mod
- Definition: An add-on that extends or changes a program.
- Example: Package the feature as a plugin.
- Related: modularity

## cleaner code
- Plain: clean up the code; make the code nicer; it's hacky; it's a mess; do it properly; tidy it up; make it readable
- Definition: Broad goal. Clean can mean structure, repetition, naming and style, or safety nets.
- Could mean: structure = refactoring, separation of concerns, modularity (each part has one job); repetition = code duplication, design pattern (written once); style = linter, technical debt (names and layout consistent); safety = unit test, error handling (safe to change later)

## more robust system
- Plain: make it robust; make it work properly; it keeps breaking; stop it crashing; make it reliable; make it solid; make it production ready
- Definition: Broad goal. Reliability depends on bad input, failing services, heavy load, tests and visibility.
- Could mean: bad input = input validation, edge case, error handling (odd data doesn't crash it); failing services = retry with backoff, circuit breaker, graceful degradation (copes when something is down); load = rate limiting, load balancing, message queue (copes when it is busy); proof = unit test, integration test, continuous integration (breakage is caught early); visibility = logging, observability (you can see why)

## faster program
- Plain: make it faster; it's slow; optimise it; speed it up; laggy; takes forever
- Definition: Broad goal. Speed can mean the first load, each response, heavy work or memory, and the fix depends on which.
- Could mean: find it first = profiling, bottleneck (measure before changing); first load = code splitting, lazy loading, content delivery network (the page appears sooner); each response = caching, database index, N+1 query (the data comes back sooner); heavy work = asynchronous processing, background job, algorithmic complexity (nothing waits on it); memory = memory leak, garbage collection (doesn't slow down over time)

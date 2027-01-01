// A–E, F–J and K–O are positions on a five-column drawing surface.
// Edges describe contracts. A dashed connection carries a reply or optional path.
export const maps = [
 {
  zones:['Game services','Admission','Match engine','State','Evaluation'],
  nodes:{
   A:'game|Game backend|Solo and party tickets', B:'key|Gateway|Auth · rate limits', C:'server|Regional API|Java 21 · Spring Boot', D:'db|PostgreSQL 17|Tickets and ratings',
   F:'chart|Game results|Role reports',G:'chart|Rating updates|Robust.java',H:'chip|Match worker|Bounded batches',I:'db|Redis 7|Queue depth index',
   K:'team|Two teams|5 vs 5',L:'grid|Team selection|Keep parties intact',M:'target|Eligibility|Skill · ping · wait',
   E:'chip|Offline optimizer|Policy candidates',J:'game|Season simulator|Synthetic matches',O:'chart|Validation|Reward and limits'
  },
  edges:'AB join,BC admit,CD persist,FB results,BG reports,GC ratings,CI index,HD claim,HI depth,DI reconcile,HM tickets,ML shortlist,LK split,LH selection,EJ policy,JO scores,OE reward',
  description:'The game backend submits parties through the gateway. Workers claim tickets from PostgreSQL and consult Redis for queue depth. The optimizer evaluates policies in isolation and cannot deploy them.'
 },
 {
  zones:['Video sources','Vision pipeline','Analysis','Local storage','Operator tools'],
  nodes:{
   A:'drone|Drone camera|Live video',B:'film|OpenCV|Sample + timestamp',C:'chip|Scene review|Optional vision model',D:'db|Recording reports|Frames + descriptions',E:'chat|Briefing|Summary + audio',
   F:'camera|Upload|Recorded MP4',G:'target|YOLO tracking|Boxes + track IDs',H:'car|Gate analysis|Crossings + plate OCR',I:'db|Visit history|visits.json',J:'clock|Vehicle timeline|Entry · exit · return',
   K:'user|Operator|Question or replay',L:'server|FastAPI console|POST /api/chat',M:'chat|Evidence search|Dialogue context',N:'db|SQLite index|Observations + turns',O:'screen|Evidence viewer|Timestamped video'
  },
  edges:'AB stream,FB decode,BC frames,BG frames,GH tracks,CD findings,HI visits,DE recap,IJ history,DN index,KL query,LM context,MN lookup,NM matches,ML answer,LK reply,JO seek,NO frames',
  
  description:'One recording supports two kinds of review. Scene reports describe what happened. Gate analysis links completed visits using plate evidence. The console queries local records and lets the operator replay the original footage.',
  details:{
   B:'OpenCV samples a live stream or uploaded recording. The source, frame number and time keep every observation tied to its evidence.',
   G:'Track IDs connect detections within a shot. A continuous track does not by itself establish a repeat visit.',
   H:'The gate line separates entries from exits. Verified annotations take precedence. Two matching OCR reads give a provisional ID. Appearance alone only suggests candidates.',
   I:'Each saved crossing has a time and direction. A return needs a prior entry with a recorded exit and matching identity evidence.',
   J:'GET /api/vehicles returns indexed history. GET /api/vehicles/crossings previews a gate line without overwriting saved crossings.',
   N:'The local index keeps one active analysis per recording. Time and label indexes support retrieval. Dialogue and turns retain follow-up context.',
   O:'The video and evidence endpoints support byte-range playback so the operator can inspect a selected moment.',
   E:'Recorded observations feed a written briefing and spoken recap. Site rules and fleet checks are a separate operator decision after review.'
  }
 },
 {
  zones:['Capture','Preprocessing','Detection','Tracking','Delivery'],
  nodes:{A:'camera|Dashcam|Video frames',B:'film|OpenCV|Frame preparation',C:'chip|YOLO|Box confidence',D:'target|Box matching|Persistent track ID',E:'queue|Confirmation|Minimum hit count',G:'grid|360° projection|Perspective views',H:'grid|Overlap filter|Across views',K:'pin|GPS receiver|Live or recorded',L:'clock|Time alignment|Nearest fix',M:'pin|Location estimate|Latitude + longitude',N:'db|Offline queue|Pending uploads',O:'server|Reporting API|HTTP submission',J:'pin|Candidate report|Time · source · ID'},
  edges:'AB frames,BC image,BG panorama,GC views,CH boxes,HD merged,DE hits,EJ confirmed,KL fixes,LM position,MJ location,JO submit,ON failure,NO retry',
  description:'The detector and GPS receiver run on different clocks. A confirmed track takes its last detection time to look up a position. Failed submissions remain in a local retry queue.'
 },
 {
  zones:['Player','Flutter input','Dart simulation','Room rules','Campaign'],
  nodes:{A:'game|Player|Move · jump · dash',B:'phone|Input handling|Direction + actions',C:'bolt|Movement|Air and ground state',D:'grid|Collision checks|Landing and hazards',E:'flag|Exit check|Puzzle complete?',F:'screen|Game view|Player + room',G:'film|Frame rendering|Updated positions',H:'chip|World state|Current game tick',I:'target|Fruit puzzle|Next required target',J:'grid|Level progression|50 rooms',M:'db|Room data|Platform layout',N:'clock|Hazard timing|Vents and patrols'},
  edges:'AB controls,BC actions,CD motion,DH contact,HI pickup,IE sequence,EJ advance,MH layout,ND timing,HG state,GF redraw,FA feedback,HC next tick',
  description:'The game loop turns actions into movement and resolves contact against the room layout. Collection order is evaluated separately from landing and exit checks.'
 },
 {
  zones:['Users','Web interface','Express API','Domain logic','PostgreSQL'],
  nodes:{A:'user|Organizer|Event owner',B:'grid|Venue editor|Custom seating',C:'key|Write routes|Role + ownership',D:'chip|Validation|Dates · seat limit',E:'db|Event records|Draft or published',F:'team|Visitors|Public access',G:'screen|Event listing|Published events',H:'server|Read routes|Event + seat lookup',I:'server|Prisma|Atomic transaction',J:'db|Seat records|Up to 10,000 seats',L:'camera|3D preview|Illustrative view',M:'grid|Seat selection|Row and seat'},
  edges:'AB layout,BC draft,CD request,DI checked,IE event,IJ batch,FG browse,GH fetch,HI query,IH records,HG listing,GM seats,ML viewpoint',
  description:'Organizer writes pass through role and input checks. Prisma commits the event and seats together. Public reads are limited to published events. The 3D view illustrates the proposed seating experience.'
 },
 {
  zones:['People','Dashboard','Spring Boot','Circulation','SQL records'],
  nodes:{A:'user|Reader|Title search',B:'book|Catalogue|Search and filter',C:'server|Catalogue service|Title operations',D:'grid|Availability|Check copy status',E:'db|Inventory|Titles and copies',F:'user|Librarian|Issue or return',G:'screen|Library desk|Member + copy',H:'server|Loan service|Borrow and return',I:'clock|Loan rules|Due dates + fines',J:'db|Loan history|Readers and loans',M:'queue|Reservations|Waiting readers',N:'book|Return handling|Hold or release'},
  edges:'AB query,BC search,CD lookup,DE copies,ED status,DC result,CB listing,FG scan,GH request,HD verify,HI due date,IJ update,HM reserve,MN waitlist,NI return,ID refresh',
  description:'The catalogue owns title information. Loan, reservation and return rules determine whether a physical copy is available to the next reader.'
 },
 {
  zones:['Roadside','Android device','Local rules','Warnings','Recipients'],
  nodes:{A:'radio|BLE beacon|Hazard zone ID',B:'phone|BLE scanner|Nearby broadcasts',C:'pin|Zone lookup|Known hazard?',D:'bolt|Zone alert|Approach warning',E:'car|Driver|Navigation view',F:'car|Moving vehicle|Approach context',G:'radio|Nearby signal|Local detection',H:'chart|Speed check|Speeding condition',I:'bolt|Vehicle alert|Incoming traffic',J:'user|Pedestrian|Phone notification',L:'phone|React Native|Scan-only start',M:'clock|Zone state|Enter · stay · leave',N:'screen|Alert display|Update or clear'},
  edges:'AB advertise,BC zone ID,CD hazard,DE notify,FG approach,GH context,HI speeding,IJ notify,CH location,LG scan,HM status,MN update,NI clear',
  description:'The local receiver interprets nearby signals in the context of a known zone. The diagram separates the driver warning from the pedestrian alert. Radio reception alone does not establish vehicle speed.'
 },
 {
  zones:['Patient','Application','Backend','Data','Care options'],
  nodes:{A:'user|Patient|Reported symptoms',B:'chat|Chat interface|Review responses',C:'server|Flask chatbot|Symptom comparison',D:'db|Condition data|Stored information',E:'screen|Information|Suggested remedies',F:'phone|Consultation|Request a visit',G:'clock|Booking view|Doctor and time',H:'server|Node.js API|Appointments',I:'db|Patient records|Booking history',J:'clock|Appointment|Confirmation',M:'chart|Ranked matches|Possible conditions',N:'chat|Chat response|Context + cautions'},
  edges:'AB input,BC question,CD lookup,DC matches,CM scores,MN results,NE guidance,BG checkup,FG request,GH slot,HI save,IJ status',
  description:'The chatbot compares symptoms with stored information. Appointment management uses a separate Node.js API. A ranked match is not a diagnosis.'
 },
 {
  zones:['Sources','Preparation','Model','Cached state','Results'],
  nodes:{A:'db|Film catalogue|Cast · tags · genres',B:'grid|Pandas|Combine text fields',C:'chip|CountVectorizer|10,000 features',D:'db|Sparse matrix|Term counts',E:'chart|Cosine similarity|Pairwise scores',F:'user|Viewer|Film title',G:'screen|Streamlit|Search interface',H:'target|Title lookup|Exact then partial',I:'db|Streamlit cache|Index + scores',J:'queue|Ranking|Exclude input row',L:'film|Recommendations|Top five movies',M:'grid|Metadata lookup|Title and details',N:'target|Result rows|Selected indices'},
  edges:'AB dataset,BC profiles,CD vectors,DE compare,EI scores,FG search,GH query,HI row,IJ values,JN top five,NM IDs,ML films,LG display',
  description:'Feature extraction and pairwise comparison prepare a reusable index. A title search retrieves one row and sorts the scores without rebuilding the model.'
 },
 {
  zones:['Browser','React routing','Experience','Game runtime','Local state'],
  nodes:{A:'user|Visitor|Entry URL',B:'server|React root|Route selection',C:'game|Three.js room|Arcade entrance',D:'film|GSAP|Scene transitions',E:'screen|Scrolling worlds|Portfolio sections',F:'book|Case study|Project details',G:'grid|Project route|Selected card',H:'game|World 2|Playable projects',I:'chip|Canvas engine|Animation loop',J:'db|Score store|Game progress',M:'grid|Game selection|Registered scene?',N:'target|React puzzles|Guess tracking',O:'bolt|Audio|Game feedback'},
  edges:'AB path,BC enter,CD start,DE reveal,EH projects,BG project,GF details,GH return,HM play,MI canvas,MN puzzle,IJ scores,NJ scores,NO effects',
  description:'The URL selects a direct case study or the interactive room. Playable cards use either the canvas loop or React puzzle state, with scores recorded separately.'
 }
]

maps.splice(9,0,{
 zones:['Authoring','Access','Orchestration','Durable state','Execution'],
 nodes:{A:'user|Workflow author|Prompt or canvas',B:'grid|React Flow|Visual editor',C:'chip|Draft generator|Rules or local Qwen3',D:'db|Versions|PostgreSQL',E:'server|Quartz|Scheduled runs',
 F:'user|Event source|Signed webhook',G:'key|Nginx|HTTP and SSE',H:'server|Spring Boot API|Validate and enqueue',I:'db|Job queue|PostgreSQL',J:'chip|Worker|Time-limited lease',
 K:'user|Operator|Replay or review',L:'chart|Run timeline|React',M:'server|Event stream|Server-sent events',N:'db|Run history|Step checkpoints',O:'grid|Connectors|HTTP and email'},
 edges:'AB edit,BC prompt,CB draft,BG publish,FG event,GH HTTP,HD version,HI job,EI trigger,JI claim,JO execute,JN save,NM events,ML SSE,LK review',
 description:'The editor and webhooks share one API. A separate worker claims jobs from PostgreSQL. Saved checkpoints power the timeline and recovery.',
 details:{C:'The generator returns an inactive draft. The author can test it before publication.',I:'A lease lets the worker claim a job without keeping a transaction open throughout the run.',N:'The timeline reads saved events. Replaying a run does not resend messages.'}
})

---
code: BCS456B
subject: Capacity Planning for IT
scheme: VTU 2022 Scheme
module: 0
kind: simp
book: MCQ Questions
band: MULTIPLE CHOICE QUESTIONS
title: Objective questions with answers for all five modules
syllabus: The VTU exam of this subject has only multiple choice questions, so this book has only multiple choice questions. They follow the official syllabus topic by topic, with the answer and a short reason under every question. The questions are written in our own words by VTU Star for practice. They are not copied from a VTU paper.
---

# Module 1: Goals, Issues and Processes; Setting Goals for Capacity

## What capacity planning is
Capacity planning answers the question :: How much hardware is needed, and when | Which colour the web site should have | Who should write the program | How the logo should look :: It makes sure that enough resources are ready before they are needed.
The first step of capacity planning is to :: Define the goals of the service | Buy as many servers as possible | Delete the old data | Move to another building :: Without a goal nobody can say how much is enough.
Which order of the capacity planning steps is right? :: Set goals, measure, predict, buy and deploy | Buy, deploy, measure, set goals | Predict, buy, set goals, measure | Deploy, predict, buy, measure :: The process is then repeated again and again.
Capacity planning is best described as :: A continuous process | A single task before the launch | A task only after a failure | A yearly holiday plan :: The load and the system change all the time.
Having too little capacity leads to :: A slow or failed service and lost users | Idle servers and lost money | Lower sales of hardware | Faster pages :: The users go to another site.
Having too much capacity leads to :: Money spent on idle equipment | Slow pages at the peak | Loss of all data | More failures of the network :: Unused servers also take power and space.
Money that is used for idle servers is lost also because :: Hardware becomes cheaper and better with time | Hardware becomes dearer every month | Servers grow in number by themselves | Idle servers need no power :: Buying later gives more performance for the same price.
The ideal time for new capacity to be ready is :: Just before it is needed | One year after it is needed | On the day of the failure | Five years before it is needed :: This is the "just enough, just in time" idea.
Capacity planning needs the work of :: Operations, development, finance and management together | Only the network engineer | Only the customers | Only the vendor of the servers :: The product plans and the budget decide as much as the graphs.
The maximum amount of work that a resource can do with acceptable performance is its :: Ceiling or limit | Floor | Price | Address :: Planning means staying safely below it.

## Quick and dirty math
"Quick and dirty math" in capacity planning means :: Simple estimates with measured numbers | Complex proofs without data | Guessing without any numbers | Counting the cables by hand :: A rough and fast answer is often enough to decide.
A photo site gets 50,000 photos a day, each of 2 MB. The new data for each day is about :: 100 GB | 25 GB | 10 GB | 1 TB :: 50,000 × 2 MB = 100,000 MB = 100 GB.
A site stores 100 GB a day and has 3 TB (3,000 GB) free. The space will last :: 30 days | 300 days | 3 days | 33 months :: 3,000 ÷ 100 = 30.
One web server can serve 200 requests per second. For 1,500 requests per second the site needs at least :: 8 servers | 7 servers | 5 servers | 15 servers :: 1,500 ÷ 200 = 7.5, so we round up.
A disk of 400 GB is used to 280 GB. Its use in percent is :: 70 % | 28 % | 120 % | 40 % :: 280 ÷ 400 = 0.7.
A server is at 40 % CPU with 800 requests per second. If the relation is linear, 80 % CPU is reached at about :: 1,600 requests per second | 1,200 requests per second | 2,000 requests per second | 880 requests per second :: Twice the CPU means twice the requests.
Before a linear estimate is trusted, one must check that :: The relation is really linear up to the limit | The graph has a nice colour | The server is new | The disk is empty :: Many resources behave badly near their ceiling.

## Predicting when systems will fail
To know when a system will fail, we must first know :: The load at which each resource reaches its limit | The name of each user | The age of the company | The colour of the racks :: Then the trend tells us when this load comes.
The best place to find the real limit of a web server is :: The production system with real traffic | A sales brochure | An empty test machine | A user survey :: Artificial tests never copy the real mix of requests.
A controlled way to find the ceiling of one web server in production is to :: Send it a slowly growing share of the real traffic | Switch off the power | Delete its log files | Remove the load balancer for ever :: The balancer's weight for this server is raised step by step.
While the load on one server is raised, we should watch :: Resource use and response time together | Only the room temperature | Only the price | Only the number of files :: The limit is where the response time becomes bad.
Before the system reaches its ceiling, an alert should be sent at :: A level safely below the ceiling | Exactly 100 percent | Zero percent | Ten times the ceiling :: People need time to react.
A single part whose failure stops the whole service is a :: Single point of failure | Point of presence | Load balancer pool | Safety factor :: Redundant parts remove it.

## Making statistics tell stories
System statistics "tell stories" when they are :: Put together with application and business events | Deleted every night | Printed without dates | Kept secret from the team :: A jump in the CPU graph makes sense when we know that a new feature was launched.
Which of these is an application-level metric? :: Photos uploaded in a minute | CPU temperature | Free memory | Fan speed :: It describes what the users do.
Which of these is a system-level metric? :: Disk reads per second | Number of comments | New users in a day | Orders in an hour :: It describes what the hardware does.
A sudden peak of traffic on a Sunday evening is useful for planning because :: The system must be built for the peak | The peak will never come again | The average is always larger | Sundays are not counted :: Peaks decide the needed capacity.
The daily graph of a web site normally shows :: A pattern that repeats with day and night | A straight line at zero | Only random dots | A constant fall :: Weekly and seasonal patterns appear too.

## Procurement is a process
Procurement means :: The whole process of getting new equipment | Writing of program code | The repair of old disks | The training of users :: It starts with the need and ends with a working machine.
The time from the decision to buy until the server works in production is the :: Lead time | Response time | Uptime | Access time :: It must be part of the forecast.
Which is **not** a part of the lead time of new servers? :: The browsing time of a visitor | Approval of the budget | Delivery by the vendor | Installing and testing :: Every other step delays the use of the new capacity.
Disks will be full in 60 days and the lead time is 21 days. The order must be given at the latest after :: 39 days | 21 days | 60 days | 81 days :: 60 − 21 = 39.
A good relation with the vendor helps because :: Delivery and prices become more predictable | Servers never fail | The goals are not needed | The tests can be skipped :: It shortens the process.
A purchase is easier to get approved when it is supported by :: Graphs of measured growth | A feeling of the engineer | An old newspaper | The size of the office :: Managers decide better with clear numbers.

## Performance and capacity: two different animals
Performance tuning means :: Making the existing system do its work better | Adding more servers | Predicting the next purchase | Buying a new data center :: Capacity planning accepts the system as it is and asks how many are needed.
Capacity planning should be based on :: The performance that the system has today | The performance that we hope to get by tuning | The best result in an advertisement | The performance of a rival site :: Hoped-for improvements may never come.
Tuning a database query so that it runs twice as fast is an example of :: Performance improvement | Capacity forecasting | Procurement | Inventory control :: It may move the date of the next purchase.
After a large performance improvement, the planner should :: Measure again and change the forecast | Ignore it | Stop all monitoring | Return the servers at once :: The ceiling has changed.
Spending weeks on tuning to avoid one cheap server is often :: A poor use of time | The only right way | Required by law | A kind of deployment :: The cost of people must be compared with the cost of hardware.

## Social web sites and open APIs
On a social web site the content is mainly created by :: The users | The server vendor | The network company | The operating system :: So the growth of the data cannot be fully controlled by the owner.
The growth of a social site can be very fast because :: Each new user can bring more users | The servers invite people | The pages are static | The users cannot talk to each other :: This is called the network effect.
An open API lets :: Other programs use the data and functions of a site | Only people with a browser use the site | The site work without a server | Users see the source code of the OS :: Many new programs can then send traffic.
The traffic from an open API is hard to predict because :: Programs of other people decide how often they call | It is always zero | It is fixed by the owner | It comes only at night :: One popular program can double the load in a day.
A link to a small site from a very popular site causes :: A sudden spike of traffic | A lower load | A change of the IP address | A smaller database :: The small site may fail if it has no reserve.

## Setting goals: requirements and measurements
An SLA is a :: Service Level Agreement | System Load Average | Server Location Address | Software Licence Act :: It fixes the promised level of service and often a penalty.
Availability of 99.9 percent allows a downtime in a year (8,760 hours) of about :: 8.76 hours | 87.6 hours | 52.6 minutes | 5.3 minutes :: 0.1 % of 8,760 hours.
Availability of 99.99 percent allows in a year about :: 52.6 minutes | 8.76 hours | 3.65 days | 5.3 minutes :: 0.01 % of 525,600 minutes = 52.56 minutes.
"Five nines" means an availability of :: 99.999 percent | 99.5 percent | 95 percent | 59 percent :: It allows only about 5.3 minutes of downtime in a year.
Two servers in series each have an availability of 99 percent. The whole chain has about :: 98 percent | 99 percent | 99.99 percent | 100 percent :: 0.99 × 0.99 = 0.9801.
Measuring a site from outside, as the users see it, is called :: External service monitoring | Internal audit | Kernel tracing | Disk scanning :: Companies with many test points in the world offer it.
External monitoring is important because :: The internal graphs may be fine while the users cannot reach the site | It makes the site faster | It needs no network | It replaces all the internal metrics :: The network between the users and the site is also part of the service.
"The page must load in less than 3 seconds" is an example of :: A user expectation goal | A disk metric | A procurement step | An installation tool :: The goals of users and business are changed into numbers.
Business capacity requirements come from :: Plans such as a new feature or a campaign | The type of the cable | The size of the monitor | The name of the host :: The planner must know these plans early.
A goal for capacity should be :: Measurable | Vague | Secret | Never changed :: Only a number can be compared with a measurement.

## Architecture decisions
Dividing the architecture into separate components (web, database, storage) helps because :: Each part can be measured and scaled alone | All the parts fail together | No monitoring is needed | The parts need the same hardware :: It is hard to plan for a machine that does everything.
Vertical scaling (scaling up) means :: Using a bigger and stronger machine | Adding more machines of the same size | Removing machines | Turning the rack :: There is a limit and the price rises fast.
Horizontal scaling (scaling out) means :: Adding more machines in parallel | Adding memory to one machine | Using a faster CPU in one machine | Lowering the load :: The work is shared by a load balancer.
Diagonal scaling means :: Replacing many old servers by fewer stronger ones in a horizontal design | Placing the servers at an angle | Scaling only the network | Removing the load balancer :: It saves power, space and maintenance.
An advantage of horizontal scaling is that :: The failure of one machine does not stop the service | Only one machine is needed | No load balancer is ever needed | The software never changes :: The other machines take the load.
A weakness of vertical scaling is that :: There is a largest machine that can be bought | It always needs many machines | It needs no money | It cannot use more memory :: It also leaves a single point of failure.
Twelve old servers use 250 W each. Three new ones of 400 W do the same work. The saving is :: 1,800 W | 1,200 W | 3,000 W | 150 W :: 3,000 W − 1,200 W = 1,800 W.
Disaster recovery planning asks :: How the service goes on if a whole site is lost | How a page gets a new colour | How a user changes the password | How to compress a picture :: It needs extra capacity at a second place.
If each of two data centers must be able to carry the whole load alone, each should normally run at most at :: 50 percent | 100 percent | 90 percent | 75 percent :: When one fails, the other gets the double load.

# Module 2: Measurement: Units of Capacity

## Aspects of capacity tracking tools
A capacity tracking tool should be able to :: Record and store data over time | Write the application | Order pizza for the team | Replace the web server :: Without history no trend can be seen.
A good measurement tool also lets us :: Build custom metrics and compare metrics from many sources | See only one server | Keep the data for one minute | Hide the graphs :: The relation between two metrics is often the key.
The collected data should be easy to :: Export and share with other tools | Lose | Encrypt so that nobody can read it | Print only :: It is needed in spreadsheets and reports.
RRD in monitoring tools stands for :: Round-Robin Database | Remote Read Device | Rapid Report Design | Random Row Data :: The file has a fixed size.
In a round-robin database, old data is :: Kept with less and less detail | Kept in full detail for ever | Sent to the users | Stored on paper :: Samples of a minute become averages of an hour and later of a day.
The size of an RRD file :: Stays constant | Grows each day | Doubles each week | Becomes zero :: New values overwrite the oldest ones.
A drawback of averaging old data is that :: Short peaks disappear | The file becomes larger | The time runs backwards | The servers stop :: So the peak values should be stored too.
Which tool is made for monitoring clusters and uses RRD files? :: Ganglia | Photoshop | Eclipse | Word :: Every node sends its metrics and the graphs are shown on the web.
Which tool is mainly used for alerts when a service has a problem? :: Nagios | GIMP | LaTeX | Excel :: It checks the services and sends a message.
Cacti and MRTG are mainly known for :: Graphs of network devices and servers | Editing of films | Writing of letters | Compiling of C programs :: They read counters, often with SNMP.
SNMP stands for :: Simple Network Management Protocol | Secure New Mail Program | System Node Memory Process | Standard Number of Machine Parts :: It reads counters from routers, switches and servers.
Taking samples too rarely can :: Miss short peaks | Fill the disk in an hour | Make the server too busy | Show too many details :: A peak of one minute is invisible in a sample of one hour.
Taking samples too often can :: Load the system that is measured | Hide the peaks | Lower the detail | Remove the trend :: The measurement itself has a cost.

## Monitoring and urgent problems
Monitoring for capacity planning differs from alerting because it :: Looks at the trend over a long time | Needs an answer in a second | Has no numbers | Works only after a failure :: Alerting looks for problems that need action now.
An alert should be sent only when :: Somebody has to do something | Any value changes | The day starts | The graph is green :: Too many alerts are ignored by people.
When the use of a disk passes 90 percent, the right kind of reaction is :: An alert, so that people can act in time | No reaction until it is full | Switching off the monitoring | Buying a new screen :: A full disk can stop the service.
Historical graphs help in an urgent problem because they :: Show what is normal | Repair the server | Remove the cause | Delete the logs :: The change from the normal pattern points to the cause.
A tool that samples CPU, memory and network of each node and sends them to a collector uses :: An agent on each node | A camera on each node | A printer on each node | A person at each node :: The agent is a small program.

## Network measurement and load balancing
The bandwidth of a link is used to 70 Mbps of 100 Mbps. The utilization is :: 70 % | 30 % | 7 % | 170 % :: 70 ÷ 100.
Many providers bill the traffic by the :: 95th percentile | Lowest value | Number of cables | First hour :: The highest 5 percent of the samples are ignored.
For network planning it is useful to measure the traffic :: At each switch port and at the border | Only on one PC | Only at midnight | Only for e-mail :: Inside traffic can be the bottleneck too.
A network device can reach its limit of :: Packets per second before its limit of bits per second | Colour before shape | Weight before height | Users before servers :: Many small packets load the processor of the device.
A load balancer :: Spreads the requests over several servers | Stores the backup | Measures the weight of a server | Writes the web pages :: It also removes failed servers from the pool.
In round-robin balancing, the requests are given :: To each server in turn | To the same server always | To the oldest server only | To nobody :: It is simple, but it does not see the real load of a server.
The "least connections" method sends a new request to the server with :: The fewest open connections | The longest name | The oldest CPU | The most errors :: It fits when the requests take different times.
For capacity planning the load balancer is helpful because it :: Lets us change the share of traffic of one server | Hides the traffic | Stops the growth | Makes the servers identical in age :: So the limit of a server can be found with real traffic.
Three servers have the weights 1, 1 and 2. The third one gets :: 50 percent of the requests | 25 percent of the requests | 33 percent of the requests | 75 percent of the requests :: 2 ÷ (1 + 1 + 2).
Different servers in one pool make planning harder because :: Each type has a different ceiling | They have the same limit | No requests arrive | The balancer fails at once :: Identical machines are easier to count.

## Applications of monitoring: application level and storage
Application-level metrics are joined with system metrics to find :: How much resource one unit of work needs | The birthday of the users | The price of the building | The best colour :: For example CPU percent per 100 uploads.
20 uploads per minute cause 10 percent CPU. Linear growth gives 60 percent CPU at :: 120 uploads per minute | 60 uploads per minute | 200 uploads per minute | 30 uploads per minute :: 60 ÷ 10 × 20 = 120.
Storage capacity has two sides: the space that is consumed and the :: Rate of access (I/O) | Colour of the disk | Name of the files | Age of the users :: A disk can be too slow long before it is full.
IOPS means :: Input/output operations per second | Internet offers per server | Integrated operating power system | Index of pages stored :: It shows how many reads and writes are done.
A disk array is only 40 percent full but the users wait for the disk. The bottleneck is :: The I/O rate | The free space | The file names | The screen :: More spindles, faster disks or a cache are needed.
One disk gives 150 IOPS. For 1,200 IOPS we need at least :: 8 disks | 6 disks | 12 disks | 4 disks :: 1,200 ÷ 150 = 8, without the overhead of RAID.
In RAID 1 (mirroring) with two disks of 1 TB, the usable space is :: 1 TB | 2 TB | 0.5 TB | 4 TB :: Every block is stored twice.
In RAID 5 with five disks of 1 TB, the usable space is :: 4 TB | 5 TB | 3 TB | 2.5 TB :: The space of one disk is used for parity.
Disk space grew from 400 GB to 490 GB in 30 days. The average growth is :: 3 GB a day | 9 GB a day | 30 GB a day | 0.3 GB a day :: 90 ÷ 30 = 3.
"Disk I/O wait" in the CPU statistics means that the CPU :: Is idle while it waits for the disk | Is writing a program | Has too much memory | Is switched off :: A high value points to slow storage.
Logs that are never removed are a capacity problem because :: They fill the disk slowly | They make the CPU faster | They lower the traffic | They delete the database :: Rotation and compression solve it.

## Databases and caches
Databases are often the hardest part to scale because :: The data must stay correct when it is changed | They have no disk | They need no memory | They serve only static files :: Writes cannot be spread as easily as reads.
A useful metric of a database is :: Queries per second | Pages of paper | Number of keyboards | Length of the cable :: It is compared with CPU, memory and disk I/O.
Replication with one master and many slaves (replicas) helps mainly with :: Read traffic | Write traffic | Electric power | Log rotation :: Each replica must still do all the writes.
When a replica is behind the master, the delay is called :: Replication lag | Page fault | Cache hit | Round trip :: It grows when the replica is overloaded.
Splitting a database into parts on different servers is called :: Sharding (partitioning) | Mirroring | Caching | Polling :: It spreads the writes too.
The real ceiling of a database is best found by :: Raising the real load on it step by step | Reading its manual | Counting the tables | Looking at its colour :: The result depends on the queries of the application.
A cache stores :: Data that is used often, in a faster place | Data that is never used | Only backups | Only passwords :: It takes load from the slower back end.
Cache hit ratio is :: Hits ÷ (hits + misses) | Misses ÷ hits | Hits × misses | Hits + misses :: It is usually given in percent.
A cache gets 10,000 requests and answers 9,200 of them itself. The hit ratio is :: 92 percent | 8 percent | 90 percent | 80 percent :: 9,200 ÷ 10,000.
The hit ratio falls from 95 to 90 percent. The requests to the back end :: Double | Stay the same | Fall by 5 percent | Rise by 5 percent :: The misses grow from 5 to 10 percent.
LRU in a cache means that the item is removed that was :: Least recently used | Last received and used | Largest and rarely updated | Loaded recently by users :: The idea is that old items are not needed again soon.
The set of objects that is asked for during a period is the :: Working set | Master set | Spare set | Empty set :: The cache works well when this set fits into it.
The LRU age (the age of the object that is removed) becomes very short. This means that the cache is :: Too small for the working set | Too large | Not used | Switched off :: Objects are thrown out before they are used again.
Running the web server and the database on one machine makes measurement :: Harder, because both use the same resources | Easier, because nothing is shared | Impossible to start | Free of errors :: We must find out which one uses what.

# Module 3: API Usage and Its Effect on Capacity; Riding Your Waves

## API usage and its effect on capacity
An API is a :: Set of calls by which one program uses another | Kind of power cable | List of server names | Type of disk :: API means Application Programming Interface.
API traffic affects the capacity differently from a browser because :: A program can send very many calls without a pause | A program never sends a call | It uses no back end | It works only with pictures :: A person reads the page before the next click.
An API key is used to :: Know which application is calling | Open the server room | Encrypt the disk | Start the computer :: With it, the calls of each application can be counted.
Measuring the API calls for each key helps to :: Find the applications that cause most of the load | Hide the callers | Increase the errors | Remove the database :: Often a few applications make most of the calls.
Limiting the number of calls in a time is called :: Rate limiting (throttling) | Load shedding of disks | Data mining | Bootstrapping :: It protects the service against overload.
An API limit is 3,600 calls an hour for each key. This is on average :: 1 call per second | 60 calls per second | 10 calls per second | 6 calls per second :: 3,600 ÷ 3,600 s.
50 applications each send 4 calls per second. One server handles 80 calls per second. The servers needed are :: 3 | 2 | 4 | 5 :: 200 ÷ 80 = 2.5, rounded up to 3.
Different API calls should be measured separately because :: Some need far more resources than others | All of them cost the same | They have no names | They run on the phone :: A search costs more than reading one record.
If a partner application has an error and calls in an endless loop, the best protection is :: A limit for each key and a way to block it | A larger monitor | More web designers | A new logo :: One bad client must not harm the others.
A clear document on the limits of an API helps the developers to :: Write programs that stay inside the limits | Read the source of the kernel | Avoid all errors of the network | Change the server :: Caching on their side also reduces the calls.
The HTTP status code for too many requests is :: 429 | 200 | 301 | 404 :: It tells the client to slow down.
To plan the API capacity, the history of the calls should be stored :: By key, by method and by time | Only as one total for each year | Only for the newest key | Not at all :: The growth of each part can then be predicted.

## Examples and reality
A real measurement is more useful than a benchmark from a vendor because :: It shows the behaviour with our own load | It is always higher | It is printed in colour | It costs more :: Every application uses the hardware in its own way.
Two graphs are laid over each other: requests per second and CPU. They have the same shape. This shows :: A strong relation between both | That the graphs are wrong | That the CPU is broken | No relation :: The requests drive the CPU use.
The requests stay the same but the CPU use doubles after a new version. The likely cause is :: The new code needs more work for each request | More users came | The disk is larger | The network is faster :: This is why events should be marked in the graphs.
The response time rises sharply when a resource :: Comes near to its ceiling | Is almost idle | Is newly bought | Is not measured :: The waiting queue grows quickly.
If one of ten equal web servers fails at a load of 60 percent each, the others go to about :: 67 percent | 60 percent | 70 percent | 54 percent :: 600 ÷ 9 = 66.7.
Five servers run at 70 percent. The number of servers that can fail while the rest stay at or below 90 percent is :: 1 | 2 | 3 | 0 :: 350 ÷ 4 = 87.5 percent; 350 ÷ 3 = 117 percent.
If the measured numbers do not fit our idea of the system, we should :: Check the measurement and then the idea | Ignore the numbers | Change the numbers | Stop measuring :: Surprises often teach most about the system.
The same metric should be collected on all the servers of a pool in order to :: Find a server that behaves differently | Use up the disk | Slow the pool | Avoid the average :: One odd server may have a fault.

## Predicting trends: riding your waves
"Waves" in a traffic graph are :: The ups and downs by day, week and season | Sound from the fans | Radio signals | Errors in the drawing :: Planning follows the tops of these waves.
For planning a web server pool, the most important value of each day is the :: Peak | Lowest value | Value at midnight | First value :: The pool must carry the busiest moment.
The growth of the disk space that is consumed is easy to predict because it :: Usually only goes up | Goes up and down each hour | Is always zero | Depends on the CPU :: Consumption of space is a cumulative value.
CPU and network are called ... resources. :: Peak-driven | Cumulative | Fixed | Unlimited :: They are free again after the peak.
Disk space is a :: Consumption-driven (cumulative) resource | Peak-driven resource | Resource without a limit | Resource of the user's PC :: It is not given back unless data is deleted.
To find the trend of a growing metric, we can use :: Curve fitting | Random numbers | Encryption | A word processor :: A line or curve is laid through the measured points.
Fitting a line to data means finding the line that :: Lies as near as possible to all the points | Joins only the first two points | Is always horizontal | Passes above all the points :: The method of least squares is used.
In curve fitting, R^{2} tells us :: How well the curve fits the data | How long the test took | The radius of the graph | The number of servers :: A value near 1 is a good fit.
An R^{2} value of 0.98 shows :: A good fit | No relation | A wrong unit | A negative trend only :: It does not prove that the future will follow the curve.
Peaks are 500, 550, 600 and 650 requests per second in four weeks. With the same trend the next week gives :: 700 | 650 | 1,300 | 660 :: The growth is 50 each week.
With that trend (650 now, 50 more each week) a limit of 900 is reached after :: 5 weeks | 4 weeks | 18 weeks | 9 weeks :: (900 − 650) ÷ 50 = 5.
A load grows by 10 percent each month from 1,000. After two months it is :: 1,210 | 1,200 | 1,100 | 1,020 :: 1,000 × 1.1 × 1.1.
Growth by a fixed percentage in each period is :: Exponential | Linear | Constant | Negative :: The curve becomes steeper and steeper.
Growth by a fixed amount in each period is :: Linear | Exponential | Random | Seasonal :: The curve is a straight line.
A forecast is more reliable when :: It uses a long and recent history | It uses one single value | It looks ten years ahead | It ignores the events :: The further we look ahead, the larger the error.
Forecasting with the application metric (for example photos in a day) helps because :: The product team can say how it will change | It hides the hardware | It needs no data | It is always constant :: New features change user behaviour first.
The steps of a forecast for web servers are: find the ceiling, find the peak trend, and then :: Find the date when the trend meets the ceiling | Delete the history | Buy at once without a date | Change the ceiling to 100 percent :: The lead time is then subtracted from this date.
Regular holidays such as the New Year should be :: Marked as special events in the forecast | Deleted from the calendar | Used as the normal day | Ignored always :: Photo and shopping sites have their highest peak then.
One server handles 500 requests per second safely. The expected peak is 4,200. The needed number is :: 9 | 8 | 10 | 5 :: 4,200 ÷ 500 = 8.4, rounded up.

# Module 4: Predicting Trends and Deployment

## Procurement
After the forecast gives the date, procurement begins with :: Subtracting the lead time from this date | Waiting for the failure | Selling the old servers | Switching off alerts :: The order must be placed early enough.
"Just-in-time" inventory means :: Equipment arrives shortly before it is used | Equipment is stored for years | Equipment is never bought | Equipment arrives after the failure :: Less money lies idle in the store.
Just-in-time buying is risky when :: The lead time is not reliable | The prices fall | The vendor is near | The growth is slow :: A late delivery means missing capacity.
Keeping a few spare servers in stock is useful to :: Replace failed machines quickly | Raise the electricity bill | Slow the deployment | Avoid all planning :: The size of the stock depends on the failure rate and the lead time.
Buying the same kind of hardware in each order :: Makes installation and planning simpler | Makes each server different | Increases the number of tools | Removes the need for tests :: One ceiling is valid for all machines.
A forecast says that 12 new servers are needed on 1 March. The lead time is 30 days. The order should be placed by about :: The end of January | The end of February | 1 March | The end of March :: 30 days before 1 March is 30 January.
It is often cheaper to buy later because :: The price for the same performance falls | The vendors close | The load becomes zero | The servers become older :: But waiting too long risks the service.
Leasing equipment in place of buying it :: Spreads the cost over the time of use | Makes the servers faster | Removes the lead time fully | Is always free :: The equipment is returned at the end.

## The effects of increasing capacity
After more web servers are added, a new bottleneck often appears in :: The database behind them | The logo of the site | The keyboard of the user | The old invoices :: More requests now reach the back end.
Removing one bottleneck usually :: Moves the limit to another part | Removes all limits for ever | Makes the system smaller | Stops the growth :: The system must be measured again.
The part of a system with the smallest capacity decides :: The capacity of the whole system | The price of each server | The name of the service | The number of users in the world :: A chain is as strong as its weakest link.
Web servers can handle 3,000, the cache 5,000 and the database 2,000 requests per second. Every request needs all three. The system can handle :: 2,000 | 3,000 | 5,000 | 10,000 :: The smallest value is the limit.
In the same system the database is doubled. The new limit of the system is :: 3,000 | 4,000 | 2,000 | 5,000 :: Now the web servers are the smallest part.
A faster site can itself cause more traffic because :: The users open more pages when it is fast | The servers send more mail | The users go away | The pages become larger :: This must be expected after an upgrade.
Before adding capacity in one layer, the planner should check :: Whether the next layer can take the extra load | The colour of the cables | The language of the users | Only the price :: Otherwise the new servers can overload it.
A new capacity should be added to production :: Step by step, with measurement | All at once without a test | Only after the failure | Without telling anybody :: Problems are then seen early.

## Long-term trends
Long-term trends are seen best in data of :: Many months or years | One minute | One hour | One request :: Seasonal changes appear only there.
A yearly pattern with more traffic in every December is called :: Seasonality | Latency | Redundancy | Granularity :: The forecast should compare December with December.
A change of the traffic pattern can come from :: A new feature or a new country | The colour of the racks | The age of the building | The type of the chair :: Users from another time zone make the daily curve flatter.
Users from many time zones make the daily load :: More even over the day | Zero at noon | Higher only on Sunday | Impossible to serve :: The peaks of the regions come at different times.
The accuracy of a forecast for two years compared with one for two months is :: Lower | Higher | Always equal | Always exact :: Errors add up over time.
Long-term forecasts are mainly used for :: Budget, space and power of the data center | Restarting a process | Answering an alert | Choosing a font :: These decisions need much time.
Power and cooling belong to capacity planning because :: A rack can be out of power before it is out of space | They have no limits | They are always free | They are used only at night :: Dense servers need much power.
A rack gives 5,000 W. Each server needs 350 W. The largest number of servers is :: 14 | 15 | 42 | 10 :: 5,000 ÷ 350 = 14.3, rounded down.

## Iteration and calibration
Calibration of a forecast means :: Comparing it with the real values and correcting it | Painting the graph again | Using the first forecast for ever | Removing the history :: The model becomes better with each round.
The forecast said 800 and the real peak was 880. The real value is above the forecast by :: 10 percent | 8 percent | 80 percent | 1.1 percent :: 80 ÷ 800 = 0.1.
Forecasts should be repeated :: Regularly, for example every month | Once in the life of the site | Only after a failure | Never :: New data changes the curve.
A safety factor in capacity planning is :: A reserve between the planned load and the ceiling | A lock on the server door | A fire alarm | A kind of password :: It covers errors of the forecast and sudden peaks.
The ceiling of a server is 1,000 requests per second and the safety factor is 20 percent. We plan with :: 800 | 1,200 | 980 | 200 :: 1,000 × (1 − 0.2).
The peak is 6,400 requests per second and we plan with 800 for each server. We need :: 8 servers | 6 servers | 7 servers | 10 servers :: 6,400 ÷ 800 = 8.
To survive the failure of one server as well, the last answer becomes :: 9 servers | 8 servers | 16 servers | 7 servers :: This is the N + 1 rule.
A large safety factor is chosen when :: The load is hard to predict | The load is constant | The servers are free of use | The forecast is exact :: The reserve costs money, so it should not be larger than needed.

## Automated deployment philosophies
Deployment means :: Bringing servers and software into working use | Counting the users | Writing the contract | Drawing the graphs :: Fast deployment makes late decisions possible.
The main goal of automated deployment is to :: Shorten the time until new capacity works | Employ more people | Make each server unique | Avoid the use of tools :: A server should be ready in minutes and not in days.
"All changes happen in one place" means that :: The configuration is changed centrally and then spread | Each server is changed by hand | The servers are in one room | Only one person may work :: The central copy always shows the real state.
"Never log in to an individual server to change it" is a good rule because :: Hand-made changes make the servers different | Logging in is not possible | It damages the keyboard | The password is too short :: The differences are forgotten and cause errors later.
New servers should start to work :: Without manual steps | After a week of typing | Only when a user calls | With a different OS each :: They get their role and settings automatically.
Consistent servers help because :: Troubleshooting is easier when all are alike | Each one needs its own manual | No monitoring is needed | They never fail :: If one behaves differently, the cause is easier to find.
Servers of the same type should have :: The same hardware and software | Different disks each | Different versions of the OS | Random settings :: This is called homogeneity.
Manual installation of 100 servers leads mostly to :: Errors and differences | Perfect equality | Lower cost | Faster delivery :: People forget steps.

## Automated installation tools
An automated installation tool :: Installs the OS on many machines without a person at each | Draws a traffic graph | Sells old servers | Writes the forecast :: The answers to the questions of the installer are in a file.
Kickstart is used to install :: Red Hat type Linux systems automatically | Games on a phone | Microsoft Word | Only printers :: The file lists disks, network and packages.
The automatic installation tool for Debian systems is :: FAI | MRTG | Nagios | RRDtool :: FAI means Fully Automatic Installation.
SystemImager installs a new machine by :: Copying the image of a prepared "golden" machine | Asking 100 questions | Sending a DVD by post | Compiling all the software :: The image is taken from one well-configured server.
PXE lets a computer :: Boot from the network | Print over the network | Measure its power | Play music :: PXE means Preboot Execution Environment.
For a network boot, the new machine gets its IP address from a :: DHCP server | Mail server | Print server | Game server :: It then loads the boot file, usually by TFTP.
A golden image is :: A tested master copy of an installed system | A gold-coloured disk | A photo of the rack | A backup of the users' photos :: All machines of one role start from it.
A weakness of images compared with package-based installation is that :: The image must be made again after each change | Images cannot be copied | They need no space | They work without a disk :: Many roles need many images.

## Automated configuration
Configuration management tools such as Puppet and Cfengine :: Bring every server to the described state | Measure the network speed | Design web pages | Order new hardware :: They repeat the check regularly.
Which of these is a configuration management tool? :: Puppet | Ganglia | Wireshark | Ping :: Cfengine, Chef and Ansible are others.
In configuration management, a role is :: A group of servers with the same job and settings | The name of the boss | One user account | A type of cable :: Examples are "web server" and "database server".
If a server is given the role "web server", the tool :: Installs the needed packages and files and starts the services | Shows only a message | Deletes the network | Changes the building :: One line in the central file is enough.
Running the tool twice should :: Give the same state as running it once | Double the settings | Delete the settings | Stop the server :: This property is called idempotence.
The configuration files should be kept in :: A version control system | The memory of one person | A paper notebook | The recycle bin :: We can see who changed what and go back.
An inventory of the servers is needed to know :: Which machines exist, where they are and what they do | The names of the users | The traffic of other companies | The weather at the site :: Planning starts from what we have.
Pushing a wrong central configuration is dangerous because :: All the servers get the error at once | Nobody can read it | It changes only one server | It repairs itself :: So changes are tested on a few machines first.
Automated deployment supports capacity planning because a short deployment time means :: A shorter lead time | A larger stock | A higher ceiling of the CPU | A slower growth :: Less reserve is needed.

# Module 5: Virtualization and Cloud Computing

## Virtualization
Virtualization means :: Running several virtual machines on one physical machine | Running one program on paper | Joining two monitors | Copying a web page :: Each VM behaves like an own computer.
The software that creates and runs the virtual machines is the :: Hypervisor | Compiler | Browser | Spreadsheet :: It is also called virtual machine monitor.
The main capacity benefit of virtualization is :: Better use of underused servers | More idle machines | Larger racks | Slower disks :: Several small loads share one machine.
Combining the loads of many weakly used servers on a few machines is :: Server consolidation | Load shedding | Data hiding | Rate limiting :: It saves power, space and money.
A physical server of 16 GB reserves 2 GB for itself. VMs of 3.5 GB each fit :: 4 times | 5 times | 3 times | 16 times :: 14 ÷ 3.5 = 4.
Virtualization makes the deployment faster because :: A new VM can be made from a template in minutes | A new building is not needed | The hardware is made faster | The users install it :: No delivery and no cabling are needed.
A disadvantage of virtualization is :: Some performance overhead | No isolation at all | A longer delivery time of each VM | That only one OS can run :: The hypervisor needs resources too.
Two VMs on one host disturb each other because both use the same disk heavily. This is called :: The noisy neighbour problem | Perfect isolation | Live migration | Cold standby :: The capacity of shared resources must also be measured.
If one physical host fails :: All the VMs on it fail | Only one VM fails | No VM is affected | The other hosts fail too :: So copies of a service should run on different hosts.
Different operating systems can run on one physical server because :: Each VM has its own guest OS | The server has many keyboards | They share one kernel always | The disk is shared :: This is useful for tests.

## Cloud computing and the evolution of resources
Cloud computing gives computing resources :: As a service over the network, paid by use | As a gift on a disk | Only inside one building | Only to large companies :: The user does not own the hardware.
Which order shows the evolution of computing resources? :: Mainframe, own servers, hosted servers, cloud | Cloud, mainframe, own servers, hosted servers | Hosted servers, cloud, mainframe, own servers | Own servers, cloud, mainframe, hosted servers :: The distance between the user and the hardware became larger.
In the early days a company that wanted computing power without buying a machine used :: Time sharing on a mainframe | A smartphone | A public cloud | A smart watch :: Many users shared one costly computer and paid for the time.
Placing own servers in the data center of another company is called :: Colocation | Virtualization | Compilation | Replication :: The customer owns the servers; the company gives power, cooling and network.
In dedicated hosting, the customer :: Rents a whole server of the provider | Builds a data center | Owns the building | Uses only a phone :: The provider owns and repairs the hardware.
Cloud computing differs from classic hosting because :: Resources can be added and removed in minutes | The contract lasts ten years | The servers stand at home | No network is needed :: The billing follows the real use.
Cloud computing is often compared with electricity because :: The user pays for what is used and does not own the plant | It can give a shock | It works only with lamps | It needs no money :: This is called utility computing.

## Mixed definitions
The definitions of "cloud computing" are mixed because :: The word is used for very different services | No company offers it | It has only one meaning | It is a weather term only :: Storage, virtual machines, platforms and applications are all called cloud.
Renting virtual servers such as Amazon EC2 belongs to :: Infrastructure as a Service | Software as a Service | Platform as a Service | Testing as a Service :: The user manages the OS and the software.
Amazon S3 is a service for :: Storage of objects | Virtual keyboards | Writing of code | Sending of e-mail only :: The user pays for the stored data, requests and transfer.
Google App Engine is an example of :: Platform as a Service | Infrastructure as a Service | Colocation | A desktop program :: The developer gives the code and the platform scales it.
Salesforce, used through a browser, is an example of :: Software as a Service | Infrastructure as a Service | Dedicated hosting | Vertical scaling :: The user only uses the application.
With which model does the user have the most control and the most work? :: IaaS | SaaS | PaaS | None of them :: The OS, the software and the scaling are in the user's hands.

## Cloud capacity: use it or lose it
"Use it or lose it (your wallet)" reminds us that in a cloud :: Running resources cost money even if they are idle | Idle resources are free | The data is lost each night | Only used servers fail :: Instances that are not needed should be stopped.
An instance costs 10 rupees an hour. Forgotten for 30 days it costs :: 7,200 rupees | 300 rupees | 2,400 rupees | 720 rupees :: 10 × 24 × 30.
20 instances are needed for 8 hours a day and 5 for the other 16 hours. The instance-hours in a day are :: 240 | 480 | 160 | 200 :: 20 × 8 + 5 × 16 = 160 + 80.
Compared with 20 instances running for all 24 hours, this saves :: 50 percent | 25 percent | 75 percent | 10 percent :: 480 − 240 = 240 hours.
Does a cloud remove the need for capacity planning? :: No, the use and the cost must still be measured and predicted | Yes, because the cloud has no limits | Yes, because nothing is paid | No, because a cloud cannot grow :: Only the lead time becomes much shorter.
The biggest change that the cloud brings to procurement is :: A very short lead time | A longer lead time | No need for money | No need for goals :: A server comes in minutes.
Capital expense for own servers becomes ... in a cloud. :: Operating expense | A one-time gift | A tax | Income :: The cost is paid with the use.
For a load that is high and constant all the year, own servers compared with a cloud can be :: Cheaper | Impossible | Always dearer | Free :: The cloud is strongest for changing loads.
A good use of the cloud for a company with own servers is to :: Cover short peaks | Store the idle servers | Double the lead time | Avoid all measurements :: This is called cloud bursting.
A provider may limit the number of instances for an account. The planner should :: Know the limit and ask early for more | Think that it is unlimited | Ignore the message | Stop the service :: Even a cloud has a ceiling for each customer.

## Measuring the clouds
In a cloud we should still measure :: CPU, memory, disk, network and cost | Only the weather | Only the number of clouds | Nothing at all :: The ceiling of each instance type must be known.
An own benchmark on a cloud instance is needed because :: Its real performance depends on the shared hardware | All instances are equal to our PC | The provider has no data | The price is hidden :: The same type can perform differently at different times.
Important for users in India of a cloud in America is the :: Latency of the network | Colour of the servers | Height of the building | Number of racks :: The distance adds delay to every request.
Automatic adding and removing of instances by a rule is called :: Autoscaling | Defragmentation | Hardcoding | Colocation :: The rule uses a metric such as the CPU use.
A rule starts a new instance at 70 percent CPU and not at 100 percent because :: The new instance needs time to start | 70 is a prime number | The CPU stops at 70 percent | The instance is free below 70 :: The reserve covers the start time.
To find the real cost of one unit of work, we divide :: The total cost by the number of units done | The number of users by the price | The CPU by the memory | The disk by the network :: For example rupees per 1,000 photos processed.
Processing of 50,000 photos costs 200 rupees in the cloud. The cost for 1,000 photos is :: 4 rupees | 250 rupees | 40 rupees | 0.25 rupees :: 200 ÷ 50.

## Cloud case studies
A company that should **not** move its service to a public cloud at once is one that :: Has strict legal rules on where the data is kept | Has changing loads | Is just starting | Has no own data center :: Control and compliance must be solved first.
A new company with an unknown number of users likes the cloud because :: It need not buy servers for a guess | It wants to own hardware | It needs a fixed cost for ten years | It has no software :: If the product fails, the instances are stopped.
A media site uses cloud storage for its pictures. The main benefit is :: No own disks to buy, install and replace | A smaller number of users | Slower growth of the site | No need for the Internet :: The space grows with the data.
A desktop software company adds an online service for its customers. The cloud suits it because :: It has little experience with running a data center | Its customers have no network | The software needs no server | It wants to sell hardware :: The company can stay with its main work, the software.
The desktop software company does not know how many customers will use the new service. The best plan is to :: Start with few instances, measure and add more | Buy a data center at once | Wait two years | Limit the service to one user :: The capacity follows the measured demand.
A release of new desktop software makes thousands of users download it in one day. The cloud helps by :: Giving extra capacity only for this day | Stopping the downloads | Sending DVDs | Making the file larger :: After the peak the capacity is given back.
The batch job of a company takes 100 hours on one instance. With 100 instances it ideally takes :: 1 hour at about the same cost | 1 hour at 100 times the cost | 100 hours at a lower cost | 10 hours at no cost :: 100 × 1 and 1 × 100 are the same instance-hours.
A risk that is often named in cloud case studies is :: Dependence on one provider (lock-in) | Too few offers of services | A lead time of one year | The need for own cooling :: Using standard tools and keeping backups elsewhere lowers it.
When the cloud provider has an outage, the customer :: Is also down unless there is a second place | Is never affected | Gets faster | Loses only the graphs :: Disaster recovery is still the work of the customer.
The main lesson of the case studies is that the cloud :: Fits some loads well and others less well | Is right for everybody | Is never useful | Replaces all the measuring :: The decision needs goals, measurements and cost figures.

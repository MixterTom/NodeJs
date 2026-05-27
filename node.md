Event loop: like setTimeout or setInternal or setImmidiate that is a way in nodesj to present in non-blocking IO likely the callback. It’s mean that the nodejs ensure the event loop is always call, finish after the other ones. 

The life cycle is that other code will be run first, then the event loop will check if any call back that need to be run. They will be executed when ready like pending tasks. 

 

Process.nextick is a something special of nodejs, its not a part of event-loop. Its will go first with highest priority to do something special before event-loop start like: sync a variable from the api return, ... 

 

Non Blocking I/O 

It’s is a way that nodejs can handle a thousand of request with single thread. 

Normally, when you hit the code like const a = fs.writefile(..). this is will be a blocked the process when nodejs trying to run. Other way, if the code will be applied under non-blocking I/O, the process will be delegated to kenel or something else. The code will be look like fs.writefile(…, (err, data) => { 
.. handle the exception here or success case 

}) 

The way is nodejs will trigger the other code first, then execute the call back/promise or async await after operation finishes 

The benefits are: non-blocking the process, better performance especially in large process, scalability and responsiveness. 

Buffer and stream 

Buffer was used when read, store the media data or network communication but only for small size due to Buffer.From, you need to allocate the fixed size for you buffer and it can not be changed after. All the binary data was stored in server memory so that is ease to make you memory exploring. 

Other way, you can use stream in case large file execution, stream will separate/chuck you network communication or file data into s 

maller chuck. Stream will handle piece by piece 

That make your server have better performance and save your memory which is high cost in memory 

There are something inside stream are readableStream, writableStream, Pipe to connect readableStream to writableStream 

//Const buf = Buffer.from(...) 

Const buf2 = Buffer.alloc(10) // 10 byte 

Buffer.write(‘hisdas’) 

Console.log(buf2.toString()) 

===== 

Const reader= Fs.createReadStream(path, {highWaterMark: 2048}) // kilobyte 

Reader.on(data, (data) => {}) 

Reader.on(‘end’, () => {}) 

Reader.on(‘error’, () => {}) 

 

 

Promise & Async/Await 

They are handling the asynchorous operation but have a little bit diff in sync tax, readably and error handling 

Readable is mean that the async method is always return the promise, so that the await is wait until that method is settle 

Event Emitter 

This is built-in event in node. That allow to create a listener to emit them to allow you handle the asynchronous event. Keep number of event emitter under control, better you should set that number to avoid memory leak. Remove if don’t use, remember kill the listener and do the error handling inside the listener 

Middleware 

There are 2 level of middleware: app level and route level to do something in the middle like authentication, authorization for every route or in app level 

 

SSR server side rendering 

This is the faster way to render a web page than CSR client side rendering. It mean that instead of browser send multiple requests to get the data then can render the html in client and javascript code behavior, it delegate to the server to do that. the server as a black box get request with cookie, authentication information, then retrieve all the needed data to wrap up them under a HTML file. It wll be returned to client. 

That why it’s faster rendering way for user.  

But it will be slower in case low network connection or the server is under a network exploring.  

It will make the higher cost of server physical resource like RAM, GPU, CPU,… its require more resources to handle SSR, hard to maintain 

So that, nowadays there are some way to reduce cost like return a chuck of html instead of full version or caching the existing HTML template 

Summary, SSR need in case you need a faster web page solution with higher cost is no problem or your requirements are render dynamic data type for your web page likely there are a kind of diff user in you webpage and you need to transfer it quickly 

 

 

 

 

 

SSG static site generation 

This is used in nextjs in case the data is not change to much like landing page or documentation or a dashboard 

In case you web page is a combination of static and dynamic content, you should use ISR incremental static regeneration. Its looklike a upgrade version of SSG that best for update the static content without reload 

Example getStaticPaths, getStaticProps 

 

CSR client site rendering 

This is best for real time app that need to update the UI data realtim, or with the dashboard that have the monitor realtime data in admin 

 

Use client 

This should be used when you need an interactivity like useEffect, Hook. 

Its mean that in that component, you need to fetch the data, change state or render static content, … it maybe led to memory leak and waste of resources 

 

Use Image instead of img 

Its better in how img handle an image. Like always load the image even if it’s in somewhere that don’t show in the view. The size is always full that can make the heivy loading and can break the layout. The UX is not good enough because its’ not have the image loading or some modern file format, it can not be loaded 

That why we have the Image element instead 

 

============== REACTJS=========== 

UseEffect va useLayoutEffect 

99% useEffect is a hook that you need in common case, but incase you need to update the DOM before regenerate the UI when state change, useLayoutEffect is what you need 

 

Vitual DOME receive the changes, reactjs trigger the REALDOM, <useLayoutEffect>, broweser paint the UI, <useEffect> 

 

useMemo and useCallback 

using useMemo to freeze a value of state like array or object 

useCallback to freeze a function make sure it always located in a memory address 

function Parent() { 

  const [count, setCount] = useState(0); 

 

  // Tham chiếu của handleClick giờ đây được giữ nguyên 

  const handleClick = useCallback(() => { 

    console.log("Hello"); 

  }, []); // Dependency rỗng = không bao giờ đổi tham chiếu 

 

  // Tham chiếu của options được giữ nguyên 

  const options = useMemo(() => ({ color: 'blue' }), []); 

 

  return ( 

    <div> 

      <button onClick={() => setCount(count + 1)}>Tăng count</button> 

      <ChildComponent onCustomClick={handleClick} config={options} /> 

    </div> 

  ); 

} 

 

Example code above, the ChildComponent will re-render but its pointless. If ChildComponent have some hook that need the options or handleClick as dependencies or some case it wll make the infinite loop. 

It will re-render when the Count was updated.  

To prevent that, useMemo and useCallback 

 

 

custom hook 

 

somecase you need a reusable code logic for example like fetching api data for some component. Normally, you will need to call that api, handle the loading and exception in every component. When something changed like a secret or url, you will make the duplicate work on those pages. 

That why we have a custom hook for that 

import { useState, useEffect } from 'react'; 

 

function useFetch(url) { 

  const [data, setData] = useState(null); 

  const [loading, setLoading] = useState(true); 

  const [error, setError] = useState(null); 

 

  useEffect(() => { 

    const fetchData = async () => { 

      try { 

        const response = await fetch(url); 

        if (!response.ok) throw new Error("Lỗi kết nối mạng"); 

        const result = await response.json(); 

        setData(result); 

      } catch (err) { 

        setError(err.message); 

      } finally { 

        setLoading(false); 

      } 

    }; 

 

    fetchData(); 

  }, [url]); // Hook tự động gọi lại nếu URL thay đổi 

 

  return { data, loading, error }; 

} 

 

Easy to test, to maintanaince and reusable and clean code 

 

useContext + user Reducer with Redux/Zustand 

 

Normally in simple app, we usually use useContext to manage state, because it make the bundle size small, no externall lib.  but must be carefull when using. useContext will make a re-render for every component is using that context, even thought those components is not using them, or using in a small part of logic. That why in other project, we use redux or zustand instead.  

In redux toolkit I remember we have to Provider for every context, when exploding context, its hard to code or trace them where are they? 

So zustand is simpler than, it have the Selector operation to prevent the re-render. 

 

Prop drilling 

Instead of passing all prop from the parent to the child as nested component even though they are not using them. But you have to defined them for working. 

Prop Drilling is an operation that allow you pass it to child component directly without parent. But limit in 2-3 layout of component 
 

 

You can use useContext to broastcast the prop to the child without the parent . Try to small the context into smaller to prevent the re-render issue in useContext. Or you can wrap up in custom hook or use redux or zustand 

 

localStorage, sessionStorage and cookie 

localStorage and sessionStorage have the same syntax and easy for hacker can read 

because it store on your storage webpage. Just diff in how long does it keep the your data. 

For cookie, its more secure than others. Because its have the httpOnly operation and limit time to store. It’s a only thing can interact with server. For every api call, the cookie will be combined and send to server. 

 

So that, to store something sensitive, they should be located in cookie. 

 

React.Fragment 

Instead of using <div> that is redundant code that make your web layout is more complexity. Using Fragement is fine due to </> emply element 

 

React.memo 

useMemo is feeze the value, React.memo is feeze a component. Its will store the memory address of component in your memory, when something change in state, prop or dependency, React will come again to compare them which the old one in memory. If it’s still old, React will re-use the stored value. Its will prevent the re-render operation on React. 

 

But in parent, you should useMemo or useCallBack for every prop to make sure it still freeze  

 

Vitual DOM and RealDOM 

Vitual DOM just like a paper for RealDOM, before any updating RealDOM, React will create a new tree, store in vitual DOM for comparation first. Then just update the RealDOM 1 time even if there are a lot of change in UI. 

By using the Batching and Diffing operation, React can handle it 

 

 

Data Fetching: Bạn xử lý Race Condition như thế nào khi gọi API (ví dụ: người dùng nhấn tab A rồi nhấn nhanh sang tab B)? 

 

Use flag in component where the api triggered. If flag is true its mean user still in current screen. Then render the component 

Otherway use abortController, this is default operation of web browser. If user leave page, just abort the api call immediately. 

Quickly, professional, best performance 

In the end of useEffect, put the return method to call the controller.abort() function 

 

Memory leak 

 

This is an issue with that make the memory exploding without cleaning. Like no closesure reference, init too many listen emitter, forget clear event loop like settimout or setinterval, ... 

The garbace collection isn’t clear a value if it’s still has dependencies as reference. 

So, carefull in initiate variable, event loop, stream, ... 

 

Especially in buffer or stream because its store the media data or network communication in RAM directly, so please be carefull 

 

 

Architecture for large-scale React app 

the first thing is something like instead of you set the struture like component, hook, .. 

Inside component, you have LoginComponent, DashboardComponent. And for the Hook, you have the authorizationHook, FetchAPIHook, .. 

This is for the some medium or small project. For large-scale projects, should struture that based on the features. Like FeatureA/Hook,Component, ... 

 

The secondthing is bring all the serveraction to the service folder, or server folder to separate with the client action. Like fetching the API, just put that code the service, like UserService inside Service folder as a layer 

 

. For the shareComponent, its should located at the root folder, like the index.tsx. We can store the route, utility,sharedHook, ... 

 

For the shareComponentUI, its the same and please do not input the business logic inside like button, form, modal,,.... 

 

For the large-scalibility, you should have the naming convention policy, so please use external lib like eslint, prettier to setup your global code policy like max record of a component UI, a naming convention for all variable or function, .... 

 

Explore the ReactJS offical documentation for see the hook, that is a powerfull tool to improve your app’s performance, save time in coding, ... 

 

Using jest for unittest, make sure you cover at least 90% for every component 

 

How do you manage global state in a large React application? 

 

global state for something like server state after fetch action finish, theme, language, userState, Authorization, .. 

 

to manage it, just use UseContext however just for small project, POC, not enterprise. Because it hard to debug unless you find the provider, re-render issue 

For other project, you should consider redux or zustand because its more powerfull, clear structrure, no provider. 

But be carefull in drop drilling issue which is happen when a child component wannt to use a prop from the parent that parent does not use anymore. 

 

For the server state, its managed by UserQuery, not for global state. Good for call API data, cache or sync with backend 

 

What strategies do you use to optimize rendering performance in React applications? 

 

Belong to your project scope and data characteristic, but built a react app. Using context or redux to manage state for rendering better 

Explore using the hook carefully in office documentation like usememo or usecallback to prevent the re-rendering issue. 

Separate the UI into small to reduce the unescessory re-render component. Just re-render what you need. 

Using ‘Use client’ in correct compoenent 

Dont using inline style or inline function to keep your code clean and easy to maintain. 

Do not rendering all the UI at once, just visible for the current visible parts that is what the user can see by apply pagination or lazy loading, error exeption with friendly message or use Image instead of img element. 

 

Using Fragment instead of div to reduce DOM memory, keep your HTML clean, be carefull working with the loop, event loop, callback, promise, async await function 

 

How do you debug a performance issue in a production React application? 

Define, reproduce what is the low performance. What is the UI that re-render offen or what is the API low performance or the network traffic low. 

Check the related state in reacjts. Sometime its happen when something wrong with state like we used redux to store the server state instead of useQuery 

 

How do you design reusable and maintainable UI components? 

 

first, a button is different with UserButton. They are in two features. So please do not put the bussiness logic to the sharecomponent. Define the propery, action and output property.  

Its better if we build something like storybook. Then integrate it to reactapp. Its better for large-scale project that have many developer and modules 

 

 

When should you use worker threads in Node.js? 

 

The worker can be implemented when you need to do something large, heavy process that need the powerfull of CPU in offload. Your CPU is a powerfull tool with over ten thread. Its good in PDF generation, data processing, data transfomation, data backup, server sync up behavior, .... because it not block the process of nodejs, just like a non-delegate funciton however its more special. 

Its work similar with worker in front end side  

 

 

How would you handle high concurrency in a Node.js server? 

Consider apply the non-blocking IO operation in asynchorouse behavior, using worker in heavy process. Caching the important data that is belong to you and your requirement. 

We can consider run the node server on another cpu process because one node only run on one cpu core. You can research, i don’t remember maybe about the cluster nodejs. 

 

Apply middleware action to reject the request shortly. 

Apply the stream instead of buffer. 

 

Using express-rate-limit to protect the server under pressure. Normally i set max 100 in 60 seconds. 

 

 

How do you debug a slow API in Node.js? 

 

Firsly, re-produce it in postman example with the same request. See what happen? 

If the issue is happening, I'll set breakpoint the code from the middleware to controller to route, to the server action, to the external API. Using the Date() method in node to see how long does it take for each scope. 

 

Then appy the change, re-test again. 

 

How does garbage collection work in Node.js (V8)? 

not sure how it work because its run in background automatically to clear the value in silent. From nodejs V8. Its prevent the memory leak issue when some ariable that still have the reference to another, so please make sure you clear them before closure. 

 

optimize the SQL QUERY in microservices. 

 

If that SQL QUERY for only 1 database in 1 microservice, just do it like analysis first see what is the problem, you can filter the data first, before JOIN, see do we need to change the JOIN method to INNER or LEFT JOIN, ... consider to put the index to column to save query time. Only select the needed columns. You can try it on poorSQL and visual studio. 

 

If you are in microservice. You can use the SQL composite that apply in medium microservice about 3,4 service. That good enough.  or use a READ model for heavy query, join. That support search, filter, sort from many service at the same time 

 

secure the SQL to prevent the SQL injection in nodejs. 

 

do not use plus syntax for the query. 

Using variable instead with the fixed data type 

Scope the value example status in [success, fail, pending] only 

Don't allow raw data 

 

Parse the SQL first in strict mode to see if any warning. If oke then run, if not, reject. There are some tools to do that. 

Only CRUD, no drop table, no drop database, no grant access permission. 

 

Pure component in ReactJS 

 

This is only render when the state changed as dependency.  purecomponent is extend the React.PureComponent class of Reacjts, function components are extend the React.Component class. 

The child will not re-render if the prop from parent have the same value with the old one. Don't care the memory address. 

 

class component and function component 

fimiliar with function component because it's better performance than class, simpler syntax and easy to understand. 

Function Counter () { 

Const [count],setCount] = useState(0); 

Return (<React.Fragment><p {onClick=setCount(count => count+1)}>{count}</p></React.Fragment>) 

} 

Instead of  

Class Counter extends React.PureComponent { 

Constructor (prop) { 

Super(props); 

This.state = {count: 0} 

} 

Render () { 

Return ( 

<p onClick={() => this.setState({count: this.state.count + 1})}>{count}</p> 

) 

} 

} 

 

 

How do you optimize performance in a large React application? 

 

Separate the component into smaller by. You can modify that by eslint or prettier. 

Void re-render issue with useMemo or useCallback 

Consider when do you use the purecomponent or function component 

Choose the app structure, client side rendering or serverside rendering or hybrid 

Cache the complex value calculation with useMemo 

Becarefull with drop grilling 

Delegate the heavy action to server action like bulk update, ... 

Use Fragment instead of dev element 

Remove unesscessary code 

Consider use browser worker for large process on client example 

Becarefull when open websocket, listener, MQTT broker, ... remember close and limit the number of listener under your control  

Use async await, callback, promise when you need it for achynchorouse behavior. 

UseCOntext or redux or zustand, consider to apply belong to your project. 

 

UseRef and useQuery 

 

UseRef is used incase you wannt to interact with the DOM without trigger render event. 

Like just set pointer focus into an element 

 Or store websocket id, ... to do not trigger the re-render event 

 

UseQuery is used for the server state, like sync the server state 

It's super important thing that every developer need to be explore before working with reactjs. Store the previouse data to prevent the UI flicker or abort the api call when needed 

 

 

 

How to know when finish the file when reading large media data file 

in stream when reading a large file or writing, we use the listener ‘end’ to know when the file finish transfer. Inside that, stream is calculate the checksum normally using sha256 hash algorithm due to the secure and performance. 

 

how the lazy loading work 

Normally reactjs provide the suspense and react.lazy for loading heavy component. 

Using by put the suspense element outside the heavy component with react.lazy 

 

Like const heavyComponent = React.Lazy(() => import(‘.....’)) 

Function App() { 

<Suspense fallback={<p>loading</p>}> 

<heavyComponent/> 

</Suspense> 

} 

 

The first runtime, ReactJS will load and paint the UI without that component. So make a better performance 

Then, when needed, like user redirect to a screen that need that heavy component. Reactjs will trigger a HTTP call to load it. 

When Reactjs call try to load the HeavyComponent, suspense will load the fallback value to the UI 

 

 

 NextJS data fetching 

Nowaday we use fetch function instead of getStatisProp, getServerSideProp 

By default, nextJS just call fetch function as Server Component data fetching by return response.json() 

 

In somecase like with a few dynamics data, we have fetching like increment static generation using with fetch(url, {next: revalidate: 60}). Its mean this api call will be triggered every 60 second and response.json() to the UI 

 

There is an another when we need something in parallel for optimize the performance, we can apply Promise.All to get all api at the same time 

Like const [a, b] = await Promise.All([fetch(), fetch()]) 

 

Client side fetching for updating frequently 

Server side fetching with no cache, apply the fetch method with option like await fetch(url, {cached: ‘no-store’}) 

 

 

getStaticProp and getServerSideProp 

 

I just remember getStaticProp run only one time when npm run build, and return a static HTML 

The code should be 

Export async function getStaticProp(prop) { 

Await fetch(url, ...) 

Const result = Await res.json() 

Return {result} 

} 

Export default function product ({result}) { 

Return <div>{result.name}</div> 

} 

 

For the getServerSideProp is on server side rendering in nextjs, it’s will be call every user go the page or refresh 

Its has a context parameter 

Export function getServerSideProp(context) { 

Const {req} = context; 

// fetch (url, {Authorization: req.Header.Authorization || ‘’}) 

// return {result} 

} 

 

Export default function UserProfile({result}) { 

Return (<div>{result.name}</div>) 

} 

 

routing in nextjs 

normally, we have route in react like base on the compoent, its mean every components in reactjs is a route. Example 

 

Pages/ 

Index.tsx 

Contact.tsx 

Production/ 

[id].tsx 

The last id.tsx is a dynamic page in reactjs. Use useRouter to get the id (const router = useRouter(); const { id } = router.query) 

 

In nextjs we have another approach in routing that is app-base route 

it's like app/contact, app/products/[id]/product.tsx 

The children will be in the general layout, then we define that child component like this 

Export default function ProductDetail({param}: params: {id: string}) { 

Return (html with id) 

} 

 

 

Optimize the SEO performance in nextjs 

Its mean that to make the higher rank in the internet, or easy apprear on the google search, we need some strategies to optimize the SEO performance 

In nextjs, it provide the tool, to make the higher of performance, its belong to how the developer structure the code 

 

First, choose the structure of SSR or SSG or ISG 

Refer SSR first, due to good performance, the HTML is already ready when api returned 

Use next/Image instead of img element 

The css and script should be store in somewhere internal for reusable, instead of calling from google cdn example 

Reduce the HTML with Fragment 

Apply standard like eslint to remove redundant code in logic or HTML 

 

Worker in nodejs 

 

It used for data calculation like sort, transform, ... without blocking the main process 

Normally we just use fetch or axios for get the data, then use async await to get the response. However sometime we need a data transformation. 

 

Its should work like this 

 

Function runProductWorker(serviceURL, params) { 

Return new Promise((resolve, reject) => { 

Const worker = new Worker(...serviceURL, params); 

Worker.on(‘message’, (result) => {resolve(result.data)}) 

Worker.on(‘error’,(reject) => throw new Error()); 

Worker.on(‘exit’,(code) => {...}) 

}) 

} 

 

Const result = Await runProductWorker(...) 

Const data = result.data 

 

you can use Promise.All with worker to save time 

 

 

secure React app 

store the credential in cookie with http Only cookie mode 

Call api to validate user permission for every api calls 

Use external lib to secure the user form to prevent the XSS, can clear the content before api calls like limit the data type, ... 

I remember in react, its auto escape data in user form 

Do not use state to store the credentials, or in .env  

store the script in internal system 

 

Authen user in every needed component url 

 

 

api composite in microservice 

 

to call the microservice. incase you have to call some independency microservice, just use fetch or axios to call the endpoint, not an IP inside the Promise.All 

Waiting until finish and do the aggregate data then return to the client. 

 

Speciall case, to call a microservice from other microservice, the endpoint should be registered in somewhere to the other know. 

In internally, its mean that all the microservice are located in the same network, so we can use kubernet DNS. 

But normally, they are in other network, so we need to something like service registry on Eureka.  

Inside microservice, call the endpoint instead of the ip 

 

the api composite should be 

 

a.get(req, res) { 

Const [a, b, c] = await Promise.All( 

Axios.get(url, (error) => {}), 

Axios.get(url, (error) => {}), 

Axios.get(url, (error) => {}) 

) 

 

// aggregate a, b, c 

Const data = { 

A,b,c} 

 

Res.json(data); 

} 

 

 

 

 

Good morning Sir 

My Name is Son, everybody call me Son. Really happy to see you in this session today with power platform. Im 28 years old with over 6 year exp in software development varity in FrontEnd/Backend and low code platform also. Specially in power platform, I have more 3 years ex with that. i remember there are 4 projects about it. I worked with Power App, Power Model driven app, power automate, power automate desktop, dataverse, sharepoint, external api, power BI. I had experience in migration from other platform to PP, deployment a hold above thing through diff environmental, config them, …. 

That is a little bit about my background. 

Hope you are interested in it. 

Have a nice day guys. 

Bye-bye 

 

 

2. What inspired you to pursue a career as a full stack developer/QE/BA? 

Let's say to make happy when chatting, gaining new skill, to be a usefull person to sociaty, family in earning money 

 

3. greatest strength as developer 

In my opinion, developer have to non stop learning, learning new things, new skills, soft skill, technical skills, ... its will make them better every  long day. 

 

When you faced a challenge, do not hesitate to find out the way to by pass it, even though you have to spend a lot of time. Try and re-try with a better thing, better way. 

 

So for your project, i know that, something i will faced a challenge in chatting, technical or just in my personal family issue, i will try my best to go through the issue. Dont worry 

 

4. strength 

Networking person, strong technical skill set, kindly and useful and allway ready to gain new things 

 

5. weakness 

Let's say that is my En is not good enough for every daily life talk. So sometime, i just focus on the topic. Looklike a non-romantic man is in a date. 

 

6. recent project 

That is a project about MS power platform for a banking system. We have to daily meeting, daily work for developing features using canvas app, optimize, design the solution, get approval, ... build the optimized backend with power automate and do the automation process with PAD. Deployment is an important part of our work, we have to take care them. 

Documentation is something a known that is so important in banking. We tried to document with all kindness. Clearable  from scatch from feature, auditlog, prod issue, deployment version controll, architecture, POC solution design, ... 

 

7. face challeng and how to resolve 

Merged conflict is alway happen in PP, you can apply the git version controll to do that like pro-code. However, just a little bit. Anyway, we have to separate the screen, component, ... to smaller one. Every member will do the change in other module to minimize the merge conflict. 

Its better even in power automate flow. Using the version controll of the app to give the final version of deployment. 

 

8. no meet the timeline 

 

Its should be found soon, at least 8 hours before starting coding. You need a POC first to seen any blocker, dependency that you can’t address in your side. Then i will ping team, techlead to show up why and disscuss the solution. Need to be join of other team to make sure it can go through soon to meet the deadline. If not, raise to techlead to report or escalate to find the final talk. 

 

9. techlead do not like the idea 

Hold on, show up what i say first, explain why and how to address. Any limitation, other cost.  then ask them any other idea to reduce cost example ,... 

Make a ppt if available 

Delegate to techlead for final decision. 

Something we do not have enough resouce to build or just not enough time to change 

 

 
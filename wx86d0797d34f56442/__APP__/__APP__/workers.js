
	define("workers/fib/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";function e(r){return r<1?0:r<=2?1:e(r-1)+e(r-2)}worker.onMessage((function(r){"execFunc_fib"===r.type&&worker.postMessage({type:"execFunc_fib",result:e(r.params[0])})})); 
 			});
 	
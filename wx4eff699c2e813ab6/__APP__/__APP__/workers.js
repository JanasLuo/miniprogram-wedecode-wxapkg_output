
	define("static/workers/request/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var a=null;worker.onMessage((function(t){t.data&&t.data.ask_interval>0&&(clearInterval(a),a=null,a=setInterval((function(){worker.postMessage({type:"ask",timestamp:Date.now()})}),t.data.ask_interval))})); 
 			});
 	
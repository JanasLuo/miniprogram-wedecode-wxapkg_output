$gwx54_XC_73=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx54_XC_73 || [];
function gz$gwx54_XC_73_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx54_XC_73_1)return __WXML_GLOBAL__.ops_cached.$gwx54_XC_73_1
__WXML_GLOBAL__.ops_cached.$gwx54_XC_73_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'||'],[[2,'!'],[[7],[3,'guideTaskList']]],[[2,'!'],[[6],[[7],[3,'guideTaskList']],[3,'length']]]])
Z([3,'__index0'])
Z([3,'guideTask'])
Z([[7],[3,'loopArray15']])
Z([3,'advertId'])
Z([[2,'==='],[[6],[[7],[3,'guideTask']],[3,'status']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx54_XC_73_1);return __WXML_GLOBAL__.ops_cached.$gwx54_XC_73_1
}
__WXML_GLOBAL__.ops_set.$gwx54_XC_73=z;
__WXML_GLOBAL__.ops_init.$gwx54_XC_73=true;
var x=['./pages/farm/pages/TaskList/guideTaskListView.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx54_XC_73_1()
var hSQ=_v()
_(r,hSQ)
if(_oz(z,0,e,s,gg)){hSQ.wxVkey=1
var oTQ=_v()
_(hSQ,oTQ)
if(_oz(z,1,e,s,gg)){oTQ.wxVkey=1
}
else{oTQ.wxVkey=2
var cUQ=_v()
_(oTQ,cUQ)
var oVQ=function(aXQ,lWQ,tYQ,gg){
var b1Q=_v()
_(tYQ,b1Q)
if(_oz(z,6,aXQ,lWQ,gg)){b1Q.wxVkey=1
}
b1Q.wxXCkey=1
return tYQ
}
cUQ.wxXCkey=2
_2z(z,4,oVQ,e,s,gg,cUQ,'guideTask','__index0','advertId')
}
oTQ.wxXCkey=1
}
hSQ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx54_XC_73";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx54_XC_73();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/farm/pages/TaskList/guideTaskListView.wxml'] = [$gwx54_XC_73, './pages/farm/pages/TaskList/guideTaskListView.wxml'];else __wxAppCode__['pages/farm/pages/TaskList/guideTaskListView.wxml'] = $gwx54_XC_73( './pages/farm/pages/TaskList/guideTaskListView.wxml' );
	;__wxRoute = "pages/farm/pages/TaskList/guideTaskListView";__wxRouteBegin = true;__wxAppCurrentFile__="pages/farm/pages/TaskList/guideTaskListView.js";define("pages/farm/pages/TaskList/guideTaskListView.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function e(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!e||"object"!=(void 0===e?"undefined":o(e))&&"function"!=typeof e?t:e}function n(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+(void 0===e?"undefined":o(e)));t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)}var o="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t};Object.defineProperty(exports,"__esModule",{value:!0});var r,a,i,u,s=function(){function t(t,e){for(var n=0;n<e.length;n++){var o=e[n];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(t,o.key,o)}}return function(e,n,o){return n&&t(e.prototype,n),o&&t(e,o),e}}(),l=function t(e,n,o){null===e&&(e=Function.prototype);var r=Object.getOwnPropertyDescriptor(e,n);if(void 0===r){var a=Object.getPrototypeOf(e);return null===a?void 0:t(a,n,o)}if("value"in r)return r.value;var i=r.get;return void 0!==i?i.call(o):void 0},c=require("../../npm/@tarojs/taro-weapp/index.js"),p=(function(t){t&&t.__esModule}(c),require("../../npm/@tarojs/redux/index.js")),d=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var n in t)Object.prototype.hasOwnProperty.call(t,n)&&(e[n]=t[n]);return e.default=t,e}(require("../../adapters/report.js")),f=require("../../adapters/lbs/index.weapp.js"),y=require("../../redux/store/index.js"),g=require("../../libs/common/ImageUrlMap.js"),m=require("../../redux/action/TaskListAction.js");(0,y.getGardenStore)();var _=(r=(0,p.connect)(function(t){return{farmImgConfig:t.ConfigReduce.farmImgConfig,guideTaskListInit:t.TaskListReduce.guideTaskListInit,pageParams:t.ConfigReduce.pageParams,showGuideTaskModal:t.TaskListReduce.showGuideTaskModal,curGuideTask:t.TaskListReduce.curGuideTask}},function(t){return{doGuideTask:function(e){t((0,m.Do_Guide_Task)(e))}}}))((u=i=function(){function o(){var n,r,a;t(this,o);for(var i=arguments.length,u=Array(i),s=0;s<i;s++)u[s]=arguments[s];return(r=a=e(this,(n=o.__proto__||Object.getPrototypeOf(o)).call.apply(n,[this].concat(u)))).$usedState=["loopArray15","guideTaskList","guideTaskListInit","doGuideTask","farmImgConfig"],a.anonymousFunc0Map={},a.anonymousFunc1Map={},a.anonymousFunc2Map={},a.customComponents=[],e(a,r)}return n(o,c.Component),s(o,[{key:"_constructor",value:function(t){l(o.prototype.__proto__||Object.getPrototypeOf(o.prototype),"_constructor",this).call(this,t),this.$$refs=[]}},{key:"componentDidMount",value:function(){var t=this.props.guideTaskListInit.guideTaskList,e=void 0===t?[]:t;if(e&&e.length)for(var n=0;n<e.length;n++)d.universalReportClick({ptag:"138695.50.4",eventId:"Babel_dev_expo_DDNC_ylrw",eventParam:"00600381_0066657793_05601377_1_"+e[n].status+"_"+(0,f.getLBSArea)(),taskState:e[n].status,area:(0,f.getLBSArea)()})}},{key:"doTask",value:function(t){var e=0<arguments.length&&void 0!==t?t:{};d.universalReportClick({ptag:"138695.50.3",eventId:"Babel_dev_other_DDNC_ylrw",eventParam:"00600381_0066657792_05601377_1_"+e.status+"_"+(0,f.getLBSArea)(),taskState:e.status,area:(0,f.getLBSArea)()}),0!==e.status&&1!==e.status||this.props.doGuideTask(e)}},{key:"_createData",value:function(t,e,n){var o=this;this.__state=t||this.state||{},this.__props=e||this.props||{},this.$prefix;var r=this.__props,a=r.farmImgConfig,i=r.guideTaskListInit.guideTaskList,u=void 0===i?[]:i;if(!u||!u.length)return null;var s=u.map(function(t,e){var n=(t={$original:(0,c.internal_get_original)(t)}).$original,r=n.icon,i=void 0===r?"":r,u=n.mainTitle,s=n.status,l=n.advertId,p=void 0===l?"":l,d=n.subTitle,f=void 0===d?"":d,y=n.amount,m=1===s?(0,g.getImgUrl)(a,"dutyIcon"):null,_="bjzzz"+e;o.anonymousFunc0Map[_]=function(){return o.doTask(t.$original)};var v=1===s?(0,c.internal_inline_style)({backgroundImage:"url("+(0,g.getImgUrl)(a,"dutyListBtnBac")+")"}):null,h="cazzz"+e;o.anonymousFunc1Map[h]=function(){return o.doTask(t.$original)};var k=(0,c.internal_inline_style)({backgroundImage:"url("+(0,g.getImgUrl)(a,"taskBtnTodoBg")+")"}),b="cbzzz"+e;return o.anonymousFunc2Map[b]=function(){return o.doTask(t.$original)},{mainTitle:u,status:s,amount:y,icon:i,advertId:p,subTitle:f,$loopState__temp2:m,_$indexKey:_,$loopState__temp4:v,_$indexKey2:h,$loopState__temp6:k,_$indexKey3:b,$original:t.$original}});return Object.assign(this.__state,{loopArray15:s,guideTaskList:u}),this.__state}},{key:"anonymousFunc0",value:function(t){for(var e,n=arguments.length,o=Array(1<n?n-1:0),r=1;r<n;r++)o[r-1]=arguments[r];return this.anonymousFunc0Map[t]&&(e=this.anonymousFunc0Map)[t].apply(e,o)}},{key:"anonymousFunc1",value:function(t){for(var e,n=arguments.length,o=Array(1<n?n-1:0),r=1;r<n;r++)o[r-1]=arguments[r];return this.anonymousFunc1Map[t]&&(e=this.anonymousFunc1Map)[t].apply(e,o)}},{key:"anonymousFunc2",value:function(t){for(var e,n=arguments.length,o=Array(1<n?n-1:0),r=1;r<n;r++)o[r-1]=arguments[r];return this.anonymousFunc2Map[t]&&(e=this.anonymousFunc2Map)[t].apply(e,o)}}]),o}(),i.$$events=["anonymousFunc0","anonymousFunc1","anonymousFunc2"],i.$$componentPath="pages/TaskList/guideTaskListView",a=u))||a;exports.default=_,Component(require("../../npm/@tarojs/taro-weapp/index.js").default.createComponent(_));
},{isPage:false,isComponent:true,currentFile:'pages/farm/pages/TaskList/guideTaskListView.js'});require("pages/farm/pages/TaskList/guideTaskListView.js");
$gwx72_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_20 || [];
function gz$gwx72_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'doTask'])
Z([[7],[3,'taskInfo']])
Z([[7],[3,'viewagain']])
Z([[7],[3,'viewpage']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_20=true;
var x=['./pages/marketing/glb-components/components/jdc-superfission/skin1/components/task/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_20_1()
var bKE=_mz(z,'view',['bindtap',0,'data-taskInfo',1,'data-viewagain',1,'data-viewpage',2],[],e,s,gg)
var oLE=_n('slot')
_(bKE,oLE)
_(r,bKE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb-components/components/jdc-superfission/skin1/components/task/index.wxml'] = [$gwx72_XC_20, './pages/marketing/glb-components/components/jdc-superfission/skin1/components/task/index.wxml'];else __wxAppCode__['pages/marketing/glb-components/components/jdc-superfission/skin1/components/task/index.wxml'] = $gwx72_XC_20( './pages/marketing/glb-components/components/jdc-superfission/skin1/components/task/index.wxml' );
	;__wxRoute = "pages/marketing/glb-components/components/jdc-superfission/skin1/components/task/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb-components/components/jdc-superfission/skin1/components/task/index.js";define("pages/marketing/glb-components/components/jdc-superfission/skin1/components/task/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=Object.assign||function(t){for(var a=1;a<arguments.length;a++){var i=arguments[a];for(var e in i)Object.prototype.hasOwnProperty.call(i,e)&&(t[e]=i[e])}return t},a=require("../../../../../../../../common/navigator.js"),i=require("../../report"),e=function(t){if(t&&t.__esModule)return t;var a={};if(null!=t)for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(a[i]=t[i]);return a.default=t,a}(require("../../../common/stream-constants")),r=require("../../../common/zw-report"),o=require("../../../../../../../../common/utils");Component({properties:{taskInfo:Object,jumpToTaskTime:Number,hasDoDurationTask:Boolean,viewagain:Number,viewpage:Number,list:{type:Object,value:{}},query:{type:Object,value:{}},pageId:{type:String,value:""}},data:{taskInfo:{},jumpToTaskTime:0,hasDoDurationTask:!1,viewagain:0,viewpage:1},pageLifetimes:{show:function(){var t=this.data.taskInfo||{},a=t.duration,r=void 0===a?5:a,o=t.active_id,s=void 0===o?"":o,n=t.group_id,d=void 0===n?"":n;this.data.hasDoDurationTask&&this.data.taskInfo&&(new Date).getTime()-this.data.jumpToTaskTime>=1e3*r?(this.triggerEvent("showDoTaskModal",{switch:"3"}),this.triggerEvent("showAgainTaskModal",{switch:"3"}),this.triggerEvent("joinGroup",{group_id:d,active_id:s}),this.data.jumpToTaskTime=0):this.data.hasDoDurationTask&&(this.triggerEvent("showDoTaskModal",{switch:"3"}),this.triggerEvent("showAgainTaskModal",{switch:"1"}),(0,i.addPtagExposure)(37),this.reportExpo(e.TASK_FAIL_CURTAIN_EXPO,{user_type:"member"})),this.data.hasDoDurationTask=!1},hide:function(){}},lifetimes:{detached:function(){}},methods:{doTask:(0,o.throttle)(function(t){var r=t&&t.currentTarget&&t.currentTarget.dataset.viewagain?t.currentTarget.dataset.viewagain:0,o=t&&t.currentTarget&&t.currentTarget.dataset.viewpage?t.currentTarget.dataset.viewpage:0,s=t&&t.currentTarget&&t.currentTarget.dataset.taskinfo?t.currentTarget.dataset.taskinfo:{},n=(s||{}).jumpUrl,d=void 0===n?"":n,g=s||{},u=g.is_task,c=void 0===u?0:u,p=g.duration,h=void 0===p?5:p,v=g.active_id,l=void 0===v?"":v,T=g.group_id,m=void 0===T?"":T;r?((0,i.addPtag)(38),this.reportClick(e.TASK_BROWSE_AGAIN,{user_type:"member"})):o?((0,i.addPtag)(53,{link:d}),this.reportClick(e.JION_GROUP,{click_pos:"home"})):((0,i.addPtag)(35,{link:d}),this.reportClick(e.JION_GROUP,{click_pos:"curtain"}));try{if(1===s.finishFlag)return;return this.triggerEvent("clickJoinGroup"),0==c?(this.triggerEvent("showDoTaskModal",{switch:"3"}),void this.triggerEvent("joinGroup",{group_id:m,active_id:l})):(d=d||"/pages/bean_park/index/index",(0,a.goto)(d,{counttime:h}),this.data.jumpToTaskTime=(new Date).getTime(),void(this.data.hasDoDurationTask=!0))}catch(t){console.log(t)}},2e3),reportClick:function(){var a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",i=arguments[1];(0,r.ZwReportClick)({pageId:e.PAGE_CODE+String(this.data.pageId).padStart(6,"0"),eid:a,eparam:t({},i,{activityid:this.data.list.active_id,floorid:this.data.list.floorId,id:this.data.pageId})})},reportExpo:function(){var a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",i=arguments[1];(0,r.ZwReportExpo)({pageId:e.PAGE_CODE+String(this.data.pageId).padStart(6,"0"),eid:a,eparam:t({},i,{activityid:this.data.list.active_id,floorid:this.data.list.floorId,id:this.data.pageId})})}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb-components/components/jdc-superfission/skin1/components/task/index.js'});require("pages/marketing/glb-components/components/jdc-superfission/skin1/components/task/index.js");
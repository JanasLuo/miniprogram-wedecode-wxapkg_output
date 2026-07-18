$gwx72_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_14 || [];
function gz$gwx72_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'doTask'])
Z([[7],[3,'createGroupInfo']])
Z([[7],[3,'viewagain']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_14=true;
var x=['./pages/marketing/glb-components/components/jdc-superfission/skin1/components/createGroup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_14_1()
var eDD=_mz(z,'view',['bindtap',0,'data-create-group-info',1,'data-viewagain',1],[],e,s,gg)
var bED=_n('slot')
_(eDD,bED)
_(r,eDD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb-components/components/jdc-superfission/skin1/components/createGroup/index.wxml'] = [$gwx72_XC_14, './pages/marketing/glb-components/components/jdc-superfission/skin1/components/createGroup/index.wxml'];else __wxAppCode__['pages/marketing/glb-components/components/jdc-superfission/skin1/components/createGroup/index.wxml'] = $gwx72_XC_14( './pages/marketing/glb-components/components/jdc-superfission/skin1/components/createGroup/index.wxml' );
	;__wxRoute = "pages/marketing/glb-components/components/jdc-superfission/skin1/components/createGroup/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb-components/components/jdc-superfission/skin1/components/createGroup/index.js";define("pages/marketing/glb-components/components/jdc-superfission/skin1/components/createGroup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=Object.assign||function(t){for(var a=1;a<arguments.length;a++){var e=arguments[a];for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&(t[i]=e[i])}return t},a=require("../../../../../../../../common/navigator.js"),e=require("../../report"),i=function(t){if(t&&t.__esModule)return t;var a={};if(null!=t)for(var e in t)Object.prototype.hasOwnProperty.call(t,e)&&(a[e]=t[e]);return a.default=t,a}(require("../../../common/stream-constants")),r=require("../../../common/zw-report"),o=require("../../../../../../../../common/utils");Component({properties:{createGroupInfo:Object,jumpToTaskTime:Number,hasDoDurationTask:Boolean,viewagain:Number,list:{type:Object,value:{}},query:{type:Object,value:{}},pageId:String},data:{createGroupInfo:{},jumpToTaskTime:0,hasDoDurationTask:!1,viewagain:0},pageLifetimes:{show:function(){var t=this.data.createGroupInfo||{},a=t.duration,r=void 0===a?5:a,o=t.active_id,s=void 0===o?"":o;this.data.hasDoDurationTask&&this.data.createGroupInfo&&(new Date).getTime()-this.data.jumpToTaskTime>=1e3*r?(this.triggerEvent("showBrowserAgainModal",{switch:"3"}),this.triggerEvent("toCreateGroup",{active_id:s}),this.data.jumpToTaskTime=0):this.data.hasDoDurationTask&&((0,e.addPtagExposure)(66),this.reportExpo(i.TASK_FAIL_CURTAIN_EXPO,{user_type:"master"}),this.triggerEvent("showTaskSuccessModal",{switch:"3"}),this.triggerEvent("showBrowserAgainModal",{switch:"1"})),this.data.hasDoDurationTask=!1},hide:function(){}},lifetimes:{detached:function(){}},methods:{doTask:(0,o.throttle)(function(t){var r=t.currentTarget.dataset.viewagain?t.currentTarget.dataset.viewagain:0,o=t.currentTarget.dataset.createGroupInfo?t.currentTarget.dataset.createGroupInfo:{},s=o||{},d=s.is_task,n=void 0===d?0:d,c=s.active_id,u=void 0===c?"":c,p=s.duration,h=void 0===p?5:p,g=(o||{}).jumpUrl,l=void 0===g?"":g;0==n?2==r?((0,e.addPtag)(43),this.reportClick(i.MEMBER_TO_MASTER_CREATE,{click_pos:"curtain"})):((0,e.addPtag)(2),this.reportClick(i.CREATE_GROUP)):2==r?((0,e.addPtag)(43),this.reportClick(i.MEMBER_TO_MASTER_CREATE,{click_pos:"curtain"})):1==r?((0,e.addPtag)(67),this.reportClick(i.TASK_BROWSE_AGAIN,{user_type:"master"})):((0,e.addPtag)(65),this.reportClick(i.CREATE_GROUP));try{if(1===o.finishFlag)return;return this.triggerEvent("clickCreateGroup"),0==n?void this.triggerEvent("toCreateGroup",{active_id:u}):(l=l||"/pages/bean_park/index/index",(0,a.goto)(l,{counttime:h}),this.data.jumpToTaskTime=(new Date).getTime(),void(this.data.hasDoDurationTask=!0))}catch(t){console.log(t)}},2e3),reportClick:function(){var a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=arguments[1];(0,r.ZwReportClick)({pageId:i.PAGE_CODE+String(this.data.pageId).padStart(6,"0"),eid:a,eparam:t({},e,{activityid:this.data.list.active_id,floorid:this.data.list.floorId,id:this.data.pageId})})},reportExpo:function(){var a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=arguments[1];(0,r.ZwReportExpo)({pageId:i.PAGE_CODE+String(this.data.pageId).padStart(6,"0"),eid:a,eparam:t({},e,{activityid:this.data.list.active_id,floorid:this.data.list.floorId,id:this.data.pageId})})}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb-components/components/jdc-superfission/skin1/components/createGroup/index.js'});require("pages/marketing/glb-components/components/jdc-superfission/skin1/components/createGroup/index.js");
$gwx18_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_6 || [];
function gz$gwx18_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_6=true;
var x=['./modules/trails/components/weeklysubscribe/weeklysubscribe.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_6_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/trails/components/weeklysubscribe/weeklysubscribe.wxml'] = [$gwx18_XC_6, './modules/trails/components/weeklysubscribe/weeklysubscribe.wxml'];else __wxAppCode__['modules/trails/components/weeklysubscribe/weeklysubscribe.wxml'] = $gwx18_XC_6( './modules/trails/components/weeklysubscribe/weeklysubscribe.wxml' );
	;__wxRoute = "modules/trails/components/weeklysubscribe/weeklysubscribe";__wxRouteBegin = true;__wxAppCurrentFile__="modules/trails/components/weeklysubscribe/weeklysubscribe.js";define("modules/trails/components/weeklysubscribe/weeklysubscribe.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=a(require("../../../../@babel/runtime/regenerator")),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=a(require("../../TrailsModel"));function a(e){return e&&e.__esModule?e:{default:e}}Component({properties:{show:{type:Boolean,value:!1,observer:function(a){var u=this;return t(e.default.mark((function t(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!a){e.next=5;break}return e.next=3,u.queryWeeklySubscribe();case 3:return e.next=5,r.default.getPubFollowStatus().then((function(e){return u.setData({followStatus:e})}));case 5:case"end":return e.stop()}}),t)})))()}},wecarId:{type:String,value:""}},data:{weeklyStatus:!1,followStatus:!1},methods:{subscribeClose:function(){this.triggerEvent("subscribeClose",{weeklySubscribe:!1})},queryWeeklySubscribe:function(){var e=this;r.default.queryWeeklySubscribe(this.data.wecarId).then((function(t){if(t){var r=t.status;e.setData({weeklyStatus:r})}}))},toSubscribeWeekly:function(){var a=this;return t(e.default.mark((function t(){var u;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!a.data.followStatus){e.next=7;break}return e.next=3,r.default.getPubOpenId();case 3:u=e.sent,r.default.toSubscribeWeekly(a.data.wecarId,u).then((function(){wx.showToast({title:"订阅成功",icon:"none"}),a.setData({weeklyStatus:!0}),r.default.reportEvt({wecarId:a.wecarId,evtType:"E032",funcName:a.data.weeklyStatus})})).catch((function(){wx.showToast({title:"订阅失败",icon:"none"})})),e.next=9;break;case 7:r.default.followThePublic(),r.default.reportEvt({wecarId:a.wecarId,evtType:"E032",funcName:"followThePublic"});case 9:case"end":return e.stop()}}),t)})))()}}});
},{isPage:false,isComponent:true,currentFile:'modules/trails/components/weeklysubscribe/weeklysubscribe.js'});require("modules/trails/components/weeklysubscribe/weeklysubscribe.js");
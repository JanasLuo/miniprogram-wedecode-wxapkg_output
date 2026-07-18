$gwx66_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_20 || [];
function gz$gwx66_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'getUserInfo'])
Z([3,'button-class'])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_20=true;
var x=['./waimai-mt-sub-1/packages/restaurant/mc$69/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_20_1()
var cRQ=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var hSQ=_n('slot')
_(cRQ,hSQ)
_(r,cRQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-1/packages/restaurant/mc$69/index.wxml'] = [$gwx66_XC_20, './waimai-mt-sub-1/packages/restaurant/mc$69/index.wxml'];else __wxAppCode__['waimai-mt-sub-1/packages/restaurant/mc$69/index.wxml'] = $gwx66_XC_20( './waimai-mt-sub-1/packages/restaurant/mc$69/index.wxml' );
	;__wxRoute = "waimai-mt-sub-1/packages/restaurant/mc$69/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-1/packages/restaurant/mc$69/index.js";define("waimai-mt-sub-1/packages/restaurant/mc$69/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../waimai-mt/mt-app-adaptor.js"),t=e.Component,r=e.wx,s=require("../../../../waimai-mt/npm/babel/runtime7_2_0/helpers/interopRequireDefault.js"),n=s(require("../../../../waimai-mt/npm/babel/runtime7_2_0/helpers/extends.js")),a=s(require("../../../../waimai-mt/npm/babel/runtime7_2_0/regenerator/index.js")),i=s(require("../../../../waimai-mt/mmb/wx/index.js")),u=require("../../../../waimai-mt/npm/promise-polyfill6_0_2/promise.js");t({externalClasses:["button-class"],properties:{expires:{type:Number,value:1296e3},muteLock:{type:Number,value:172800},desc:{type:String,value:"用于完善会员资料"}},data:{userInfo:null},attached:function(){var e;return a.default.async((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,a.default.awrap(i.default.getUserInfo());case 2:(e=t.sent)&&this.setData({userInfo:e});case 4:case"end":return t.stop()}}),null,this)},methods:{getUserInfo:function(e){return a.default.async((function(t){for(;;)switch(t.prev=t.next){case 0:this.userInfoCallback(this.data.userInfo,e),this.triggerEvent("tap",(0,n.default)({},e.detail));case 2:case"end":return t.stop()}}),null,this)},userInfoCallback:function(e,t){var s=this.properties.expires;if(-2===s)e?this.triggerEvent("getUserInfo",(0,n.default)({},t.detail,{userInfo:e})):this.triggerEvent("getUserInfoFail",(0,n.default)({},t.detail));else if(-1===s)this.authUser(e,t);else if(0===s);else{var a=(new Date).getTime();if(e&&(a-1e3*e.modtime<1e3*s||s===1/0))this.triggerEvent("getUserInfo",(0,n.default)({},t.detail,{userInfo:e}));else{var i=r.getStorageSync("userRefuseTime");i&&a-i<1e3*this.properties.muteLock?e?this.triggerEvent("getUserInfo",(0,n.default)({},t.detail,{userInfo:e})):this.triggerEvent("getUserInfoFail",(0,n.default)({},t.detail)):this.authUser(e,t)}}},authUser:function(e,t){var s=this;r.getUserProfile?r.getUserProfile({desc:this.properties.desc,success:function(e){return a.default.async((function(r){for(;;)switch(r.prev=r.next){case 0:if(!e.userInfo){r.next=4;break}return s.setData({userInfo:(0,n.default)({},e.userInfo,{modtime:Math.floor((new Date).getTime()/1e3)})}),r.next=4,a.default.awrap(u.race([new u((function(e){setTimeout(e,3e3)})),i.default.updateWxInfo(e.userInfo)]));case 4:s.triggerEvent("getUserInfo",(0,n.default)({},t.detail,{userInfo:e.userInfo,getNewInfoResult:"success"}));case 5:case"end":return r.stop()}}))},fail:function(a){r.setStorage({key:"userRefuseTime",data:String((new Date).getTime())}),e?s.triggerEvent("getUserInfo",(0,n.default)({},t.detail,{userInfo:e,getNewInfoResult:"fail"})):s.triggerEvent("getUserInfoFail",(0,n.default)({},t.detail,a,{getNewInfoResult:"fail"}))}}):r.getUserInfo({success:function(e){return a.default.async((function(r){for(;;)switch(r.prev=r.next){case 0:if(!e.userInfo){r.next=4;break}return s.setData({userInfo:(0,n.default)({},e.userInfo,{modtime:Math.floor((new Date).getTime()/1e3)})}),r.next=4,a.default.awrap(u.race([new u((function(e){setTimeout(e,3e3)})),i.default.updateWxInfo(e.userInfo)]));case 4:s.triggerEvent("getUserInfo",(0,n.default)({},t.detail,{userInfo:e.userInfo,getNewInfoResult:"success"}));case 5:case"end":return r.stop()}}))},fail:function(r){e?s.triggerEvent("getUserInfo",(0,n.default)({},t.detail,{userInfo:e,getNewInfoResult:"fail"})):s.triggerEvent("getUserInfoFail",(0,n.default)({},t.detail,r,{getNewInfoResult:"fail"}))}})}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt-sub-1/packages/restaurant/mc$69/index.js'});require("waimai-mt-sub-1/packages/restaurant/mc$69/index.js");
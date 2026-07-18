$gwx56_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_28 || [];
function gz$gwx56_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'goInvite'])
Z([a,[3,'friendAssistanceBg '],[[2,'?:'],[[2,'==='],[[7],[3,'type']],[1,'mine']],[1,'friendAssistanceBgMine'],[1,'friendAssistanceBgrestaurant']]])
Z([[7],[3,'poiInfo']])
Z([[7],[3,'friend_assistance_title']])
Z([3,'invite-img'])
Z([[2,'||'],[[6],[[7],[3,'friendAssistance']],[3,'icon']],[1,'https://p0.meituan.net/ingee/20be041f87210ec84d9bfd4b61e6660242638.png']])
Z([[7],[3,'friendAssistance']])
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_28=true;
var x=['./shangou/components/friend-assistance/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_28_1()
var lOR=_mz(z,'view',['bindtap',0,'class',1,'data-poiInfo',1],[],e,s,gg)
var aPR=_v()
_(lOR,aPR)
if(_oz(z,3,e,s,gg)){aPR.wxVkey=1
}
var eRR=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(lOR,eRR)
var tQR=_v()
_(lOR,tQR)
if(_oz(z,6,e,s,gg)){tQR.wxVkey=1
}
aPR.wxXCkey=1
tQR.wxXCkey=1
_(r,lOR)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/components/friend-assistance/index.wxml'] = [$gwx56_XC_28, './shangou/components/friend-assistance/index.wxml'];else __wxAppCode__['shangou/components/friend-assistance/index.wxml'] = $gwx56_XC_28( './shangou/components/friend-assistance/index.wxml' );
	;__wxRoute = "shangou/components/friend-assistance/index";__wxRouteBegin = true;__wxAppCurrentFile__="shangou/components/friend-assistance/index.js";define("shangou/components/friend-assistance/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(0,require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../app.js"));Component({properties:{friendAssistance:{type:Object,value:"",observer:function(e){this.handleActivityDesc(e)}},lxViewId:{type:Object,value:""},lxClickId:{type:Object,value:""},lab:{type:Object,value:{}},type:{type:String,value:"restaurant"}},data:{friend_assistance_title:[]},attached:function(){this.bindShowLog()},detached:function(){this.showObservers.disconnect()},methods:{goInvite:function(){this.triggerEvent("friendAssistanceClick")},bindShowLog:function(){var e=this;this.showObservers=[];try{this.showObservers=this.createIntersectionObserver(),this.showObservers.relativeTo(".friendAssistanceBg").relativeToViewport().observe(".invite-button-wrap",(function(t){var i=t.intersectionRatio;(void 0===i?0:i)&&e.triggerEvent("friendAssistanceShow")}))}catch(e){console.error("监听模块曝光失败",e)}},handleActivityDesc:function(e){var t=(e||{}).title,i=void 0===t?"":t,s=i?i.split(/<\/*highlight>/):[],r=[];s.forEach((function(e,t){r.push({text:e,isHighLight:t%2!=0})})),this.setData({friend_assistance_title:r})}}});
},{isPage:false,isComponent:true,currentFile:'shangou/components/friend-assistance/index.js'});require("shangou/components/friend-assistance/index.js");
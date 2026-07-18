$gwx_XC_86=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_86 || [];
function gz$gwx_XC_86_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_86_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_86_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_86_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,false])
Z([1,'#FFFFFF'])
Z([3,'cancelFollow'])
Z([1,0])
Z(z[0])
Z([[7],[3,'safeArea']])
Z([[7],[3,'show']])
Z([1,5001])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_86_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_86_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_86=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_86=true;
var x=['./pages/club/component/channel-component/remove-follow/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_86_1()
var tUU=_mz(z,'auto-popup',['afterColor',0,'background',1,'bind:close',1,'bottom',2,'isShowClose',3,'safeArea',4,'show',5,'zIndex',6],[],e,s,gg)
_(r,tUU)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_86";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_86();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/club/component/channel-component/remove-follow/index.wxml'] = [$gwx_XC_86, './pages/club/component/channel-component/remove-follow/index.wxml'];else __wxAppCode__['pages/club/component/channel-component/remove-follow/index.wxml'] = $gwx_XC_86( './pages/club/component/channel-component/remove-follow/index.wxml' );
	;__wxRoute = "pages/club/component/channel-component/remove-follow/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/club/component/channel-component/remove-follow/index.js";define("pages/club/component/channel-component/remove-follow/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),r=s(require("../../../../../service/collect.js")),n=s(require("../../../../../utils/debounce.js"));function s(e){return e&&e.__esModule?e:{default:e}}Component({properties:{show:{type:Boolean,value:!1},safeArea:{type:Boolean,value:!0},bbsInfo:{type:Object,value:{}}},data:{},methods:{cancelFollow:(0,n.default)(t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:this.setData({show:!this.data.show});case 1:case"end":return e.stop()}}),t,this)}))),300),removeFollow:(0,n.default)(function(){var n=t(e().mark((function t(n){var s,a=this;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s=this.data.bbsInfo,e.next=3,r.default.remove(8,s.bbsid);case 3:e.sent&&(getApp().AH_STAT.Event.stat("evt","click","auto_mini_bbs_forum_cancfollow_click",{bbsid:s.bbsid}),wx.showToast({title:"已取消关注!",icon:"none"})),this.setData({show:!this.data.show},(function(){a.triggerEvent("clubFollowState",s.bbsid)}));case 6:case"end":return e.stop()}}),t,this)})));return function(e){return n.apply(this,arguments)}}(),300)}});
},{isPage:false,isComponent:true,currentFile:'pages/club/component/channel-component/remove-follow/index.js'});require("pages/club/component/channel-component/remove-follow/index.js");
$gwx4_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_0 || [];
function gz$gwx4_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'infoShow']])
Z([3,'show-group'])
Z([[6],[[7],[3,'groupPurchase']],[3,'discValue']])
Z([[7],[3,'text']])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_0=true;
var x=['./pages/search/countdown_group/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_0_1()
var oP=_v()
_(r,oP)
if(_oz(z,0,e,s,gg)){oP.wxVkey=1
var xQ=_n('view')
_rz(z,xQ,'class',1,e,s,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,2,e,s,gg)){oR.wxVkey=1
}
var fS=_v()
_(xQ,fS)
if(_oz(z,3,e,s,gg)){fS.wxVkey=1
}
oR.wxXCkey=1
fS.wxXCkey=1
_(oP,xQ)
}
oP.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/countdown_group/_index.wxml'] = [$gwx4_XC_0, './pages/search/countdown_group/_index.wxml'];else __wxAppCode__['pages/search/countdown_group/_index.wxml'] = $gwx4_XC_0( './pages/search/countdown_group/_index.wxml' );
	;__wxRoute = "pages/search/countdown_group/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/countdown_group/_index.js";define("pages/search/countdown_group/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t,e=require("../../../scripts/countdown"),i=(t=e)&&t.__esModule?t:{default:t};getApp().MovieComponent({properties:{groupPurchase:{type:Object,value:{}}},observers:{groupPurchase:function(t){var e=this.data.oldInfo;e?(t.tabIndex!==e.tabIndex||t.id!==e.id||t.currentTime!==e.currentTime||t.endTime!==e.endTime)&&(this.setData({oldInfo:t}),this.format(t)):(this.setData({oldInfo:t}),this.format(t))}},lifetimes:{detached:function(){this.clear()}},methods:{clear:function(){this.data.timerId&&(i.default.clear(this.data.timerId),this.setData({timerId:""}))},format:function(t){var e=this;this.clear();var a=t.id,r=t.tabIndex,o=t.currentTime,n=t.endTime,d="timer_group_"+r+"_"+a;this.setData({timerId:d},(function(){var t=n-o;t/1e3/60/60<24&&t>0?i.default.initObj(d,{diffTimeGroup:t},["diffTimeGroup"],(function(t){var i=t.diffTimeGroup_cd,a=void 0===i?{}:i,r=t.diffTimeGroup_over,o=a.hour,n=a.minutes,d=a.second;r?(e.clear(),e.setData({text:"",infoShow:!1})):e.setData({text:"仅剩"+o+":"+n+":"+d,infoShow:!0})})):e.setData({text:"",infoShow:!0})}))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/search/countdown_group/_index.js'});require("pages/search/countdown_group/_index.js");
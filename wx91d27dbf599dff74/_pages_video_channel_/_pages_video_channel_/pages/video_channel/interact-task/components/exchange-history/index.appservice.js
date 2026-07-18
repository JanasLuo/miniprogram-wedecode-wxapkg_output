$gwx11_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_23 || [];
function gz$gwx11_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'exchange-history-wrap'])
Z([[2,'&&'],[[7],[3,'historyData']],[[2,'!='],[[6],[[7],[3,'historyData']],[3,'length']],[1,0]]])
Z([[7],[3,'historyData']])
Z([3,'time'])
Z([3,'historyItem'])
Z([[6],[[7],[3,'item']],[3,'data']])
Z([3,'index'])
Z([[7],[3,'historyItem']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_23=true;
var x=['./pages/video_channel/interact-task/components/exchange-history/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_23_1()
var fEH=_n('view')
_rz(z,fEH,'class',0,e,s,gg)
var cFH=_v()
_(fEH,cFH)
if(_oz(z,1,e,s,gg)){cFH.wxVkey=1
var hGH=_v()
_(cFH,hGH)
var oHH=function(oJH,cIH,lKH,gg){
var tMH=_v()
_(lKH,tMH)
var eNH=function(oPH,bOH,xQH,gg){
var fSH=_n('exchange-history-item')
_rz(z,fSH,'historyInfo',7,oPH,bOH,gg)
_(xQH,fSH)
return xQH
}
tMH.wxXCkey=4
_2z(z,5,eNH,oJH,cIH,gg,tMH,'historyItem','index','index')
return lKH
}
hGH.wxXCkey=4
_2z(z,2,oHH,e,s,gg,hGH,'item','index','time')
}
else{cFH.wxVkey=2
}
cFH.wxXCkey=1
cFH.wxXCkey=3
_(r,fEH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/interact-task/components/exchange-history/index.wxml'] = [$gwx11_XC_23, './pages/video_channel/interact-task/components/exchange-history/index.wxml'];else __wxAppCode__['pages/video_channel/interact-task/components/exchange-history/index.wxml'] = $gwx11_XC_23( './pages/video_channel/interact-task/components/exchange-history/index.wxml' );
	;__wxRoute = "pages/video_channel/interact-task/components/exchange-history/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/interact-task/components/exchange-history/index.js";define("pages/video_channel/interact-task/components/exchange-history/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(Array.isArray(e)){for(var t=0,r=Array(e.length);t<e.length;t++)r[t]=e[t];return r}return Array.from(e)}function t(e){return function(){var t=e.apply(this,arguments);return new Promise(function(e,r){function n(a,o){try{var i=t[a](o),c=i.value}catch(e){return void r(e)}if(!i.done)return Promise.resolve(c).then(function(e){n("next",e)},function(e){n("throw",e)});e(c)}return n("next")})}}var r=require("../../../../../bases/component.js"),n=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../api/index")),a=require("../../../common/runtime");new r.JDComponent({properties:{},behaviors:[],data:{timeList:[],historyData:[]},observers:{},attached:function(){},ready:function(){this.getRedPacketList()},moved:function(){},detached:function(){},methods:{getRedPacketList:function(){var r=this;return t(a.mark(function t(){var o,i,c,u,s,d,f;return a.wrap(function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,n.default.queryExchangeRecord();case 3:o=t.sent,console.log("-----兑换记录----",o),i=o.data,c=void 0===i?[]:i,o&&0===o.code&&o.data&&(u={},s=new Set,c.forEach(function(t){u[t.rewardTime]?u[t.rewardTime]=[].concat(e(u[t.rewardTime]),[t]):u[t.rewardTime]=[t],s.add(t.rewardTime)}),d=[].concat(e(s)),f=d.map(function(e){return{time:e,data:u[e]}}),console.log(d.size,f),r.setData({historyData:f})),t.next=12;break;case 9:t.prev=9,t.t0=t.catch(0),console.log("报错---",t.t0);case 12:case"end":return t.stop()}},t,r,[[0,9]])}))()},handleClose:function(){this.triggerEvent("close")}}});
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/interact-task/components/exchange-history/index.js'});require("pages/video_channel/interact-task/components/exchange-history/index.js");
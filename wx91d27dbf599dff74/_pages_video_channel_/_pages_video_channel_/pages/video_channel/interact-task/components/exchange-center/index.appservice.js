$gwx11_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_21 || [];
function gz$gwx11_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'exchange-center-wrap'])
Z([[2,'&&'],[[7],[3,'redPacketList']],[[2,'!='],[[6],[[7],[3,'redPacketList']],[3,'length']],[1,0]]])
Z([[7],[3,'redPacketList']])
Z([3,'encryptAssignmentId'])
Z([[7],[3,'item']])
Z([3,'getRedPacketList'])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_21=true;
var x=['./pages/video_channel/interact-task/components/exchange-center/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_21_1()
var eVG=_n('view')
_rz(z,eVG,'class',0,e,s,gg)
var bWG=_v()
_(eVG,bWG)
if(_oz(z,1,e,s,gg)){bWG.wxVkey=1
var oXG=_v()
_(bWG,oXG)
var xYG=function(f1G,oZG,c2G,gg){
var o4G=_v()
_(c2G,o4G)
if(_oz(z,4,f1G,oZG,gg)){o4G.wxVkey=1
var c5G=_mz(z,'exchange-item',['bindrefresh',5,'redPacketInfo',1],[],f1G,oZG,gg)
_(o4G,c5G)
}
o4G.wxXCkey=1
o4G.wxXCkey=3
return c2G
}
oXG.wxXCkey=4
_2z(z,2,xYG,e,s,gg,oXG,'item','index','encryptAssignmentId')
}
else{bWG.wxVkey=2
}
bWG.wxXCkey=1
bWG.wxXCkey=3
_(r,eVG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/interact-task/components/exchange-center/index.wxml'] = [$gwx11_XC_21, './pages/video_channel/interact-task/components/exchange-center/index.wxml'];else __wxAppCode__['pages/video_channel/interact-task/components/exchange-center/index.wxml'] = $gwx11_XC_21( './pages/video_channel/interact-task/components/exchange-center/index.wxml' );
	;__wxRoute = "pages/video_channel/interact-task/components/exchange-center/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/interact-task/components/exchange-center/index.js";define("pages/video_channel/interact-task/components/exchange-center/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return function(){var t=e.apply(this,arguments);return new Promise(function(e,n){function r(o,i){try{var c=t[o](i),a=c.value}catch(e){return void n(e)}if(!c.done)return Promise.resolve(a).then(function(e){r("next",e)},function(e){r("throw",e)});e(a)}return r("next")})}}var t=require("../../../../../bases/component.js"),n=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../api/index")),r=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[n]=e[n]);return t.default=e,t}(require("../../../../../common/toast/toast")),o=require("../../../common/runtime");new t.JDComponent({properties:{},behaviors:[],data:{redPacketList:[]},observers:{},attached:function(){},ready:function(){this.getRedPacketList()},moved:function(){},detached:function(){},methods:{getRedPacketList:function(){var t=this;return e(o.mark(function e(){var i,c,a;return o.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,n.default.getRedPacketList();case 3:i=e.sent,console.log("-----兑换中心----",i),c=i.data,a=void 0===c?{}:c,i&&0===i.code&&0===i.subCode&&i.data?t.setData({redPacketList:a}):(t.triggerEvent("close"),r.show({icon:"none ",content:"兑换中心升级中，稍后再来试试~"})),e.next=13;break;case 9:e.prev=9,e.t0=e.catch(0),t.triggerEvent("close"),r.show({icon:"none ",content:"兑换中心升级中，稍后再来试试~"});case 13:case"end":return e.stop()}},e,t,[[0,9]])}))()},handleClose:function(){this.triggerEvent("close")}}});
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/interact-task/components/exchange-center/index.js'});require("pages/video_channel/interact-task/components/exchange-center/index.js");
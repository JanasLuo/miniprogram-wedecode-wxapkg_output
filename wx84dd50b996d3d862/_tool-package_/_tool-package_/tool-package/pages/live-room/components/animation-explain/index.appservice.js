$gwx10_XC_59=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_59 || [];
function gz$gwx10_XC_59_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_59_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_59_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_59_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'live__interaction__gift'])
Z([[2,'&&'],[[6],[[7],[3,'renderItems']],[3,'length']],[[6],[[6],[[7],[3,'renderItems']],[1,0]],[3,'explainId']]])
Z([[2,'&&'],[[6],[[7],[3,'renderItems']],[3,'length']],[[6],[[6],[[7],[3,'renderItems']],[1,0]],[3,'giftId']]])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_59_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_59_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_59=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_59=true;
var x=['./tool-package/pages/live-room/components/animation-explain/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_59_1()
var lAR=_n('view')
_rz(z,lAR,'class',0,e,s,gg)
var aBR=_v()
_(lAR,aBR)
if(_oz(z,1,e,s,gg)){aBR.wxVkey=1
}
var tCR=_v()
_(lAR,tCR)
if(_oz(z,2,e,s,gg)){tCR.wxVkey=1
}
aBR.wxXCkey=1
tCR.wxXCkey=1
_(r,lAR)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_59";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_59();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/live-room/components/animation-explain/index.wxml'] = [$gwx10_XC_59, './tool-package/pages/live-room/components/animation-explain/index.wxml'];else __wxAppCode__['tool-package/pages/live-room/components/animation-explain/index.wxml'] = $gwx10_XC_59( './tool-package/pages/live-room/components/animation-explain/index.wxml' );
	;__wxRoute = "tool-package/pages/live-room/components/animation-explain/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/live-room/components/animation-explain/index.js";define("tool-package/pages/live-room/components/animation-explain/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../../../@babel/runtime/helpers/toConsumableArray"),i=(e=require("../../../../../utils/debounce.js"))&&e.__esModule?e:{default:e};Component({options:{pureDataPattern:/^_/},properties:{items:{type:Array,value:[],observer:function(e){if(e.length){var i=this.data._explainItems;this.data._explainItems=function(e){if(0==e.length)return[];var t=[];return e.map((function(e){-1==t.map((function(e){return e.messageId})).indexOf(e.messageId)&&t.push(e)})),t}([].concat(n(i),n(e.map((function(e){return t({messageId:e.messageId},e.contentInfo)}))))),this.renderBlock()}}}},lifetimes:{detached:function(){this.__countTimer&&clearTimeout(this.__countTimer)}},data:{_explainItems:[],_renderItems:[],renderItems:[]},methods:{renderBlock:function(){var e=this,t=this.data,n=t._renderItems,i=t._explainItems;if(i.length&&!n.length){var r=i[0];if(r.explainId){var a=i.filter((function(e){return e.explainId===r.explainId}));this.data._renderItems=a,this.data._explainItems=i.filter((function(e){return e.explainId!==r.explainId})),this.setData({renderItems:a},(function(){e.countDownClear()}))}if(r.giftId){var s=i.filter((function(e){return e.giftId===r.giftId}));this.data._renderItems=s,this.data._explainItems=i.filter((function(e){return e.giftId!==r.giftId})),this.setData({renderItems:s},(function(){e.countDownClear()}))}}},countDownClear:function(){var e=this;this.__countTimer&&clearTimeout(this.__countTimer),this.__countTimer=setTimeout((function(){e.setData({renderItems:[]},(function(){clearTimeout(e.__countTimer),e.data._renderItems=[],e.renderBlock()}))}),2100)},addClick:(0,i.default)((function(){var e=this.data.renderItems[0],t={objectName:"AHLS:EXPLAINMSG",explainIdData:{explainType:1,explainId:e.explainId,explainName:e.explainName,explainUrl:e.explainUrl,explainUrlMini:e.explainUrlMini}};this.triggerEvent("call",t)}),300)}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/live-room/components/animation-explain/index.js'});require("tool-package/pages/live-room/components/animation-explain/index.js");
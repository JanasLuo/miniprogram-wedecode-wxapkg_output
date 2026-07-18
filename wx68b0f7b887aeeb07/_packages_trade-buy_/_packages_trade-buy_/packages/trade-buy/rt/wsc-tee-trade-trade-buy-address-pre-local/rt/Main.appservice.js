$gwx22_XC_93=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx22_XC_93 || [];
function gz$gwx22_XC_93_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_XC_93_1)return __WXML_GLOBAL__.ops_cached.$gwx22_XC_93_1
__WXML_GLOBAL__.ops_cached.$gwx22_XC_93_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b36-28']])
Z([3,'_tic'])
Z([[7],[3,'rmId']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_XC_93_1);return __WXML_GLOBAL__.ops_cached.$gwx22_XC_93_1
}
__WXML_GLOBAL__.ops_set.$gwx22_XC_93=z;
__WXML_GLOBAL__.ops_init.$gwx22_XC_93=true;
var x=['./packages/trade-buy/rt/wsc-tee-trade-trade-buy-address-pre-local/rt/Main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx22_XC_93_1()
var fIY=_v()
_(r,fIY)
if(_oz(z,0,e,s,gg)){fIY.wxVkey=1
var cJY=_v()
_(fIY,cJY)
if(_oz(z,1,e,s,gg)){cJY.wxVkey=1
var hKY=_mz(z,'a',['bind:_init',2,'rmId',1],[],e,s,gg)
_(cJY,hKY)
}
cJY.wxXCkey=1
cJY.wxXCkey=3
}
fIY.wxXCkey=1
fIY.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx22_XC_93";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx22_XC_93();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-buy/rt/wsc-tee-trade-trade-buy-address-pre-local/rt/Main.wxml'] = [$gwx22_XC_93, './packages/trade-buy/rt/wsc-tee-trade-trade-buy-address-pre-local/rt/Main.wxml'];else __wxAppCode__['packages/trade-buy/rt/wsc-tee-trade-trade-buy-address-pre-local/rt/Main.wxml'] = $gwx22_XC_93( './packages/trade-buy/rt/wsc-tee-trade-trade-buy-address-pre-local/rt/Main.wxml' );
	;__wxRoute = "packages/trade-buy/rt/wsc-tee-trade-trade-buy-address-pre-local/rt/Main";__wxRouteBegin = true;__wxAppCurrentFile__="packages/trade-buy/rt/wsc-tee-trade-trade-buy-address-pre-local/rt/Main.js";define("packages/trade-buy/rt/wsc-tee-trade-trade-buy-address-pre-local/rt/Main.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("L1kv",Object.assign({},require("~/v.js").modules,{L1kv:function(e,s,r){r.r(s);var o=r("Fcif"),t=r("VmHG"),d=r("YeA1"),i={logicData(){return Object(o.a)({grouponModel:{},address:{},reserves:{}},Object(t.d)(this,["expressType","showMain"]))},computed:{visible(){var{showAddressBlock:e=!0}=this.address||{},{activityId:s}=this.reserves;return e&&(this.showMain||"express"===this.expressType&&(this.grouponModel.showGrouponHeader||this.grouponModel.showGrouponMember))&&!s}},created(){Object(d.b)(this,["grouponModel","address","reserves"])},ud:!0},a=r("9ZMt");s.default=a.default.component(i)}}));
},{isPage:false,isComponent:true,currentFile:'packages/trade-buy/rt/wsc-tee-trade-trade-buy-address-pre-local/rt/Main.js'});require("packages/trade-buy/rt/wsc-tee-trade-trade-buy-address-pre-local/rt/Main.js");
$gwx58_XC_71=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_71 || [];
function gz$gwx58_XC_71_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_71_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_71_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_71_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'van-sku-stepper-container'])
Z([3,'onSelectNumChange'])
Z([3,'onOverLimit'])
Z([3,'van-sku__stepper'])
Z([1,true])
Z([[7],[3,'max']])
Z([[7],[3,'min']])
Z([3,'small'])
Z([[7],[3,'selectedNum']])
Z([[7],[3,'quotaText']])
Z([3,'van-sku__quota'])
Z([3,'general'])
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_71_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_71_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_71=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_71=true;
var x=['./packages/async-main/common/components/base-sku/sku-stepper/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_71_1()
var oPQ=_n('view')
_rz(z,oPQ,'class',0,e,s,gg)
var cRQ=_mz(z,'a',['bind:change',1,'bind:overlimit',1,'class',2,'integer',3,'max',4,'min',5,'size',6,'value',7],[],e,s,gg)
_(oPQ,cRQ)
var fQQ=_v()
_(oPQ,fQQ)
if(_oz(z,9,e,s,gg)){fQQ.wxVkey=1
var hSQ=_mz(z,'b',['class',10,'color',1],[],e,s,gg)
_(fQQ,hSQ)
}
fQQ.wxXCkey=1
fQQ.wxXCkey=3
_(r,oPQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_71";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_71();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-main/common/components/base-sku/sku-stepper/index.wxml'] = [$gwx58_XC_71, './packages/async-main/common/components/base-sku/sku-stepper/index.wxml'];else __wxAppCode__['packages/async-main/common/components/base-sku/sku-stepper/index.wxml'] = $gwx58_XC_71( './packages/async-main/common/components/base-sku/sku-stepper/index.wxml' );
	;__wxRoute = "packages/async-main/common/components/base-sku/sku-stepper/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-main/common/components/base-sku/sku-stepper/index.js";define("packages/async-main/common/components/base-sku/sku-stepper/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("MgSP",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{MgSP:function(e,t,a){a.r(t);var u=a("Fcif"),i=a("u8kV"),r=a("4k4N"),s=a("dYp/");Object(i.b)({behaviors:[r.a],properties:{hideStock:Boolean,stepperTitle:String,quotaText:String,quota:Number,quotaUsed:Number,quotaCycle:Number,selectedNum:Number,selectedSkuComb:{type:Object,observer:"updateStockNum"},sku:{type:Object,observer:"updateStockNum"},startSaleNum:{type:Number,observer:"updateStockNum",value:1},calendarStock:{type:null,observer:"updateStockNum"}},data:{min:1,max:Number.MAX_VALUE,stockNum:Number.MAX_VALUE,limitType:s.a.STOCK_LIMIT},methods:{updateStockNum(){var{selectedSkuComb:e,sku:t,calendarStock:a}=this.data,i=0;if("number"==typeof(i="number"==typeof a?a:e&&e.stockNum||t&&t.stockNum)){var r=this.updateStepperLimit(i);this.setYZData(Object(u.a)({stockNum:i},r))}},updateStepperLimit(e){var t,a,{quota:u,quotaUsed:i,selectedNum:r,startSaleNum:m=1}=this.data,o=u-i,d=m<1?1:m;return u>0&&o<=e?(t=o<0?0:o,a=s.a.QUOTA_LIMIT):(t=e,a=s.a.STOCK_LIMIT),r<d||d>t?this.updateSelectedNum(d):r>t&&this.updateSelectedNum(t),this.onInitState({valid:d<=t,min:d,max:t,limitType:a}),{min:d,max:t,limitType:a}},updateSelectedNum(e){this.triggerEvent("sku:numChange",e)},onSelectNumChange(e){var t=e.detail;this.updateSelectedNum(t)},onOverLimit(e){var t=e.detail,{quota:a,quotaUsed:u,quotaCycle:i,limitType:r,startSaleNum:s}=this.data;this.triggerEvent("sku:overlimit",{action:t,quota:a,quotaUsed:u,quotaCycle:i,limitType:r,startSaleNum:s})},onInitState(e){var{quota:t,quotaUsed:a,quotaCycle:i,limitType:r,startSaleNum:s}=this.data;this.triggerEvent("sku:initstate",Object(u.a)({quota:t,quotaUsed:a,quotaCycle:i,limitType:r,startSaleNum:s},e))}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-main/common/components/base-sku/sku-stepper/index.js'});require("packages/async-main/common/components/base-sku/sku-stepper/index.js");
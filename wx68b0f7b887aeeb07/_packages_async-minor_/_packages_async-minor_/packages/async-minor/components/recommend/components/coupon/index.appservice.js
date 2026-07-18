$gwx57_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_24 || [];
function gz$gwx57_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleFetch'])
Z([3,'recommend-coupon'])
Z([[7],[3,'heightStyle']])
Z([[2,'==='],[[7],[3,'layout']],[[6],[[7],[3,'COUPON_LAYOUT']],[3,'horizontal']]])
Z([1,true])
Z([[7],[3,'couponValidDesc']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_24=true;
var x=['./packages/async-minor/components/recommend/components/coupon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_24_1()
var eRD=_mz(z,'view',['bind:tap',0,'class',1,'style',1],[],e,s,gg)
var bSD=_v()
_(eRD,bSD)
if(_oz(z,3,e,s,gg)){bSD.wxVkey=1
}
else{bSD.wxVkey=2
var oTD=_v()
_(bSD,oTD)
if(_oz(z,5,e,s,gg)){oTD.wxVkey=1
}
oTD.wxXCkey=1
}
bSD.wxXCkey=1
_(r,eRD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/recommend/components/coupon/index.wxml'] = [$gwx57_XC_24, './packages/async-minor/components/recommend/components/coupon/index.wxml'];else __wxAppCode__['packages/async-minor/components/recommend/components/coupon/index.wxml'] = $gwx57_XC_24( './packages/async-minor/components/recommend/components/coupon/index.wxml' );
	;__wxRoute = "packages/async-minor/components/recommend/components/coupon/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/recommend/components/coupon/index.js";define("packages/async-minor/components/recommend/components/coupon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("p6eh",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{p6eh:function(t,a,e){e.r(a);var i=e("u8kV"),r=e("GFa9"),o={horizontal:1,verticalShort:2,verticalLong:3},l=1,n=2,s=e("v6dD"),v=1,c=2;Object(i.c)({properties:{componentData:{type:Object,value:{},observer:"initData"},layoutConfig:{type:Object,value:{},observer:"initLayout"}},data:{value:"",layout:1,heightStyle:"",verticalClass:"",COUPON_LAYOUT:o,threshold:"",couponValidDesc:""},methods:{initData(){var{value:t}=this.data.componentData||{};t=+t;var a=(t=>{var{threshold:a}=t,e=Number(a);return 0===e?"满任意金额可用":"满"+e+"元使用"})(this.data.componentData),e=function(t){var{extendedData:a={}}=void 0===t?{}:t,{validTimeGenerateType:e}=a;if(e===v){var{absoluteValidStartTime:i,absoluteValidEndTime:r}=a;return Object(s.b)(i,"YYYY.MM.DD")+" -\n"+Object(s.b)(r,"YYYY.MM.DD")}if(e===c){var{relativeValidTimeBeginInterval:o,relativeValidTimeDuration:l}=a;return 0===o?"领券当日起"+l+"天可用":1===o?"领券次日起"+l+"天内可用":"领券"+o+"天后生效，\n有效期"+l+"天"}}(this.data.componentData);this.setYZData({value:t,threshold:a,couponValidDesc:e})},initLayout(){var{showTitle:t,showSubTitle:a,showPrice:e,showBuyButton:i,imageRatio:r,sizeType:s}=this.data.layoutConfig||{};if(1!=+s){var v="",c=o.horizontal,h=i||e;(c=+r===n?o.verticalLong:+r===l?a+t+h>1?o.verticalLong:o.verticalShort:a+t+h>1?o.verticalShort:o.horizontal)===o.verticalLong&&(v="vertical-long"),this.setYZData({verticalClass:v,layout:c})}else this.setYZData({heightStyle:"height: 200px",layout:o.verticalShort})},handleFetch(){var{activityId:t}=this.data.componentData||{};r.a.navigate({url:"/packages/user/coupon/shop/index?activityId="+t})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/recommend/components/coupon/index.js'});require("packages/async-minor/components/recommend/components/coupon/index.js");
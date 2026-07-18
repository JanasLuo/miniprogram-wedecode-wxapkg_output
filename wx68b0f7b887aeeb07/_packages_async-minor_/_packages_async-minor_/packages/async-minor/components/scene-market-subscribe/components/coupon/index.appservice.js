$gwx57_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_28 || [];
function gz$gwx57_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'couponData']],[3,'useCondition']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_28=true;
var x=['./packages/async-minor/components/scene-market-subscribe/components/coupon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_28_1()
var fOE=_v()
_(r,fOE)
if(_oz(z,0,e,s,gg)){fOE.wxVkey=1
}
fOE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/scene-market-subscribe/components/coupon/index.wxml'] = [$gwx57_XC_28, './packages/async-minor/components/scene-market-subscribe/components/coupon/index.wxml'];else __wxAppCode__['packages/async-minor/components/scene-market-subscribe/components/coupon/index.wxml'] = $gwx57_XC_28( './packages/async-minor/components/scene-market-subscribe/components/coupon/index.wxml' );
	;__wxRoute = "packages/async-minor/components/scene-market-subscribe/components/coupon/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/scene-market-subscribe/components/coupon/index.js";define("packages/async-minor/components/scene-market-subscribe/components/coupon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("ubgL",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{ubgL:function(e,t,a){a.r(t);var r=a("rqVN"),o=a("WNIS"),i=a("bdYe"),s=a.n(i);Object(r.b)({properties:{coupon:{type:Object}},data:{couponData:{},valueStyle:"",maxWidthStyle:""},methods:{getCouponWidth(e){var t=e?"max-width-samll":"max-width-normal";this.setYZData({maxWidthStyle:t})},computeFontSize(e,t){var a,{length:r}=""+e;return a=r>=10?12:r>=8?16:r>=6?20:r>=4?24:30,t?a-4:a}},observers:{coupon(e){var t,a,r,{title:i,value:u,thresholdCopywriting:l,preferentialMode:n,voucherValueGenerateType:c,status:h,smallSize:p}=e;switch(Number(n)){case o.j.NUM:c===o.a.RANDOM?r="随机金额":t=u?s()(u,100):"",a="元";break;case o.j.DISCOUNT:t=u?s()(u,10):"",a="折";break;case o.j.EXCHANGE:r="兑换商品";}var m="font-size: "+this.computeFontSize(t,p)+"px",d={value:t,unit:a,title:i,couponName:r,useCondition:l},v=0===h?"已抢完":h?"已发放":"";this.getCouponWidth(v),this.setYZData({couponData:d,valueStyle:m,smallSize:p})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/scene-market-subscribe/components/coupon/index.js'});require("packages/async-minor/components/scene-market-subscribe/components/coupon/index.js");
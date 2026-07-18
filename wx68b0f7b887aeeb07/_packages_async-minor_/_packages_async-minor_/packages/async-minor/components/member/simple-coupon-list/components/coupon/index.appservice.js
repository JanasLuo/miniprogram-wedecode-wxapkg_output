$gwx57_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_20 || [];
function gz$gwx57_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleCouponClick'])
Z([3,'coupon-wrapper'])
Z([3,'coupon-info-wrapper'])
Z([[2,'>'],[[6],[[7],[3,'coupon']],[3,'count']],[1,1]])
Z([[2,'!'],[[2,'!'],[[7],[3,'btnText']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_20=true;
var x=['./packages/async-minor/components/member/simple-coupon-list/components/coupon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_20_1()
var eZC=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var b1C=_n('view')
_rz(z,b1C,'class',2,e,s,gg)
var o2C=_v()
_(b1C,o2C)
if(_oz(z,3,e,s,gg)){o2C.wxVkey=1
}
var x3C=_v()
_(b1C,x3C)
if(_oz(z,4,e,s,gg)){x3C.wxVkey=1
}
o2C.wxXCkey=1
x3C.wxXCkey=1
_(eZC,b1C)
_(r,eZC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/member/simple-coupon-list/components/coupon/index.wxml'] = [$gwx57_XC_20, './packages/async-minor/components/member/simple-coupon-list/components/coupon/index.wxml'];else __wxAppCode__['packages/async-minor/components/member/simple-coupon-list/components/coupon/index.wxml'] = $gwx57_XC_20( './packages/async-minor/components/member/simple-coupon-list/components/coupon/index.wxml' );
	;__wxRoute = "packages/async-minor/components/member/simple-coupon-list/components/coupon/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/member/simple-coupon-list/components/coupon/index.js";define("packages/async-minor/components/member/simple-coupon-list/components/coupon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("zdEu",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{zdEu:function(e,t,r){r.r(t);var o=r("WNIS"),i=r("rqVN");Object(i.b)({properties:{coupon:{type:Object,default:{}},btnText:{type:String,default:""}},data:{isExchangeCoupon:!1},attached(){var{preferentialMode:e}=this.properties.coupon,t=e===o.j.EXCHANGE;this.setYZData({isExchangeCoupon:t})},methods:{handleCouponClick(){this.triggerEvent("clickCoupon",{coupon:this.properties.coupon})},handleBtnClick(){this.triggerEvent("clickBtn",{coupon:this.properties.coupon})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/member/simple-coupon-list/components/coupon/index.js'});require("packages/async-minor/components/member/simple-coupon-list/components/coupon/index.js");
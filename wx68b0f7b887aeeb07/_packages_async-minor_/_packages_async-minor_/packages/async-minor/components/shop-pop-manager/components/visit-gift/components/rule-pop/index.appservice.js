$gwx57_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_43 || [];
function gz$gwx57_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([3,'rules-popup'])
Z([3,'bottom'])
Z([1,true])
Z([[7],[3,'show']])
Z([3,'活动规则'])
Z([1,10002])
Z([[7],[3,'typeRule']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_43=true;
var x=['./packages/async-minor/components/shop-pop-manager/components/visit-gift/components/rule-pop/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_43_1()
var hMI=_mz(z,'a',['bind:close',0,'customClass',1,'position',1,'round',2,'show',3,'title',4,'zIndex',5],[],e,s,gg)
var oNI=_v()
_(hMI,oNI)
if(_oz(z,7,e,s,gg)){oNI.wxVkey=1
}
oNI.wxXCkey=1
_(r,hMI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/components/rule-pop/index.wxml'] = [$gwx57_XC_43, './packages/async-minor/components/shop-pop-manager/components/visit-gift/components/rule-pop/index.wxml'];else __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/components/rule-pop/index.wxml'] = $gwx57_XC_43( './packages/async-minor/components/shop-pop-manager/components/visit-gift/components/rule-pop/index.wxml' );
	;__wxRoute = "packages/async-minor/components/shop-pop-manager/components/visit-gift/components/rule-pop/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/shop-pop-manager/components/visit-gift/components/rule-pop/index.js";define("packages/async-minor/components/shop-pop-manager/components/visit-gift/components/rule-pop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("1CT9",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"1CT9":function(e,t,r){r.r(t);var a=r("rqVN"),s=getApp();Object(a.b)({properties:{show:{type:Boolean,value:!1},typeRule:{type:String,value:""},shopName:{type:String,value:"本店铺"}},data:{curShopName:""},attached(){var{shop_name:e}=s.getShopInfoSync();this.setYZData({curShopName:e})},methods:{onClose(){this.triggerEvent("toggleRules",!1)}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/shop-pop-manager/components/visit-gift/components/rule-pop/index.js'});require("packages/async-minor/components/shop-pop-manager/components/visit-gift/components/rule-pop/index.js");
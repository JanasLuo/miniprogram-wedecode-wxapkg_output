$gwx41_XC_61=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx41_XC_61 || [];
function gz$gwx41_XC_61_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_XC_61_1)return __WXML_GLOBAL__.ops_cached.$gwx41_XC_61_1
__WXML_GLOBAL__.ops_cached.$gwx41_XC_61_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onMvReport'])
Z([3,''])
Z([3,'coupon-item-open'])
Z([[7],[3,'couponStyle']])
Z([[2,'==='],[[7],[3,'couponTemp']],[1,'multi']])
Z([[2,'==='],[[7],[3,'couponTemp']],[1,'single']])
})(__WXML_GLOBAL__.ops_cached.$gwx41_XC_61_1);return __WXML_GLOBAL__.ops_cached.$gwx41_XC_61_1
}
__WXML_GLOBAL__.ops_set.$gwx41_XC_61=z;
__WXML_GLOBAL__.ops_init.$gwx41_XC_61=true;
var x=['./youxuan-sub-5/8be1.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx41_XC_61_1()
var f3Z=_mz(z,'gfdd',['noData',-1,'bind:mvReport',0,'cid',1],[],e,s,gg)
var c4Z=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var h5Z=_v()
_(c4Z,h5Z)
if(_oz(z,4,e,s,gg)){h5Z.wxVkey=1
}
var o6Z=_v()
_(c4Z,o6Z)
if(_oz(z,5,e,s,gg)){o6Z.wxVkey=1
}
h5Z.wxXCkey=1
o6Z.wxXCkey=1
_(f3Z,c4Z)
_(r,f3Z)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx41_XC_61";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx41_XC_61();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-5/8be1.wxml'] = [$gwx41_XC_61, './youxuan-sub-5/8be1.wxml'];else __wxAppCode__['youxuan-sub-5/8be1.wxml'] = $gwx41_XC_61( './youxuan-sub-5/8be1.wxml' );
	;__wxRoute = "youxuan-sub-5/8be1";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-5/8be1.js";define("youxuan-sub-5/8be1.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o=require("./_api.js").qw.getApp,e=require("./_api.js").qw.Component,t=require("./24f9.js"),n=(o().yx_req("./b8a1.js")(e),o());(0,t.defineComponent)({properties:{couponInfo:{type:Object,value:null},couponStyle:String,ruleText:String,couponTemp:{type:String,value:null},tabName:String},methods:{getLxParams:function(){var o=this.data.couponInfo||{};return{coupon_amount:o.prizeAmount||"-999",coupon_id:o.couponId||"-999",coupon_code:o.couponCode||"-999",coupon_type:o.reduceType||"-999",tab_name:this.data.tabName||"-999"}},goUseCoupon:function(){n.$lxLog.mc("b_youxuan_hdpviwxp_mc",this.getLxParams(),{cid:"c_youxuan_member"});var o=(this.data.couponInfo||{}).cStatus;this.triggerEvent("goUseCoupon",{cStatus:o})},onMvReport:function(){n.$lxLog.mv("b_youxuan_hdpviwxp_mv",this.getLxParams(),{cid:"c_youxuan_member"})}}});
},{isPage:false,isComponent:true,currentFile:'youxuan-sub-5/8be1.js'});require("youxuan-sub-5/8be1.js");
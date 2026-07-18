$gwx87_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_13 || [];
function gz$gwx87_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_13=true;
var x=['./fup-cashback/com-home-setting-modal-v3/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_13_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-home-setting-modal-v3/index.wxml'] = [$gwx87_XC_13, './fup-cashback/com-home-setting-modal-v3/index.wxml'];else __wxAppCode__['fup-cashback/com-home-setting-modal-v3/index.wxml'] = $gwx87_XC_13( './fup-cashback/com-home-setting-modal-v3/index.wxml' );
	;__wxRoute = "fup-cashback/com-home-setting-modal-v3/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-cashback/com-home-setting-modal-v3/index.js";define("fup-cashback/com-home-setting-modal-v3/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/objectSpread2"),e=require("../js-lx/index").lx;Component({properties:{rewardType:{type:String},rewardConfig:{type:Object},isSubscribe:{type:Number,value:0,observer:function(t,e){t!==e&&this.setData({status:t})}}},data:{status:0},ready:function(){this.setData({status:this.data.isSubscribe}),this.reportMv()},pageLifetimes:{show:function(){this.reportMv()},hide:function(){}},methods:{reportMv:function(){e.mv("b_fup_z3ycp1l8_mv",this.formatLx())},formatLx:function(){return{biz_id:41,promo_type:this.data.rewardConfig.tokenName}},closeModal:function(){this.triggerEvent("closeSettingModal"),e.mc("b_fup_83rva5jo_mc",this.formatLx())},switchSubscribe:function(){e.mc("b_fup_jwnyw4q9_mc",t({type:this.data.isSubscribe?2:1},this.formatLx())),this.triggerEvent("switchSubscribe",{isSubscribe:this.data.isSubscribe?0:1})}}});
},{isPage:false,isComponent:true,currentFile:'fup-cashback/com-home-setting-modal-v3/index.js'});require("fup-cashback/com-home-setting-modal-v3/index.js");
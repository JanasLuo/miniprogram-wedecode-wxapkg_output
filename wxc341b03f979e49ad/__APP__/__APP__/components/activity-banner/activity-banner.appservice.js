$gwx_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_1 || [];
function gz$gwx_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_1=true;
var x=['./components/activity-banner/activity-banner.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_1_1()
var b1C=_v()
_(r,b1C)
if(_oz(z,0,e,s,gg)){b1C.wxVkey=1
}
b1C.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/activity-banner/activity-banner.wxml'] = [$gwx_XC_1, './components/activity-banner/activity-banner.wxml'];else __wxAppCode__['components/activity-banner/activity-banner.wxml'] = $gwx_XC_1( './components/activity-banner/activity-banner.wxml' );
	;__wxRoute = "components/activity-banner/activity-banner";__wxRouteBegin = true;__wxAppCurrentFile__="components/activity-banner/activity-banner.js";define("components/activity-banner/activity-banner.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i=require("../../constants.js").URL_PREFIX,e=require("../../api/analytics.js").event;require("../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{proData:{type:Object,value:{}},show:{type:Boolean,value:!1,observer:function(i){i&&this._logClickOrView("view","b_waimai_6kbmaw6j_mv")}},hasLogin:{type:Boolean,value:!0},lxProps:{type:Object,value:{poi_id:"",spu_id:null,activity_id:null}}},methods:{handlerUrl:function(){return this.proData.jumpUrl?"/my-coupon/pages/coupons/coupons":"".concat(i,"/sub-inner/my-coupons/my-coupons")},close:function(i){this._logClickOrView("click","b_waimai_gkgzy0q7_mc"),this.triggerEvent("onCloseActivityBanner",{currentTarget:i.currentTarget})},onClickNavigator:function(){this._logClickOrView("click","b_waimai_3wlcc764_mc")},getUserInfo:function(){this._logClickOrView("click","b_waimai_h6qg6fly_mc"),this.triggerEvent("navigateToLogin",{afterLoginAction:"activityBanner",type:3})},_logClickOrView:function(i,t){var n=this.data.lxProps,o=n.poi_id,a=n.spu_id,c=n.activity_id;e({val_bid:t,event_type:i,val_lab:{poi_id:o,spu_id:a||-999,activity_id:c}})}},ready:function(){}});
},{isPage:false,isComponent:true,currentFile:'components/activity-banner/activity-banner.js'});require("components/activity-banner/activity-banner.js");
$gwx0_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_6 || [];
function gz$gwx0_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'loading']]])
Z([3,'bindPhoneSuccess'])
Z([[7],[3,'desc']])
Z([[7],[3,'logo']])
Z([[7],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_6=true;
var x=['./modules/account/pages/bindphone/bindphone.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_6_1()
var oBB=_v()
_(r,oBB)
if(_oz(z,0,e,s,gg)){oBB.wxVkey=1
var lCB=_mz(z,'comp-bind-phone',['bind:bind-phone-success',1,'desc',1,'logo',2,'title',3],[],e,s,gg)
_(oBB,lCB)
}
oBB.wxXCkey=1
oBB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/account/pages/bindphone/bindphone.wxml'] = [$gwx0_XC_6, './modules/account/pages/bindphone/bindphone.wxml'];else __wxAppCode__['modules/account/pages/bindphone/bindphone.wxml'] = $gwx0_XC_6( './modules/account/pages/bindphone/bindphone.wxml' );
	;__wxRoute = "modules/account/pages/bindphone/bindphone";__wxRouteBegin = true;__wxAppCurrentFile__="modules/account/pages/bindphone/bindphone.js";define("modules/account/pages/bindphone/bindphone.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../logic/Controller"))&&e.__esModule?e:{default:e};Page({data:{target:"/modules/car/index/index",loading:!0,title:"",desc:"完成手机号验证后，即可开启您的“腾讯车联”服务",logo:"http://3gimg.qq.com/pcmap/tx_mycar/icon/tai_logo.png"},onLoad:function(e){var a=this;t.default.checkAndUpdateUserInfo(),wx.showNavigationBarLoading(),null!=e&&e.target&&this.setData({target:decodeURIComponent(e.target)}),t.default.getCurrentCar().then((function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.logo_url,n=e.channel,o={loading:!1};"526747"===n&&(o=Object.assign(o,{title:"登录成功",desc:"完成手机号验证后，即可开启您专属的BMW智慧停车支付服务",logo:t})),a.setData(o),wx.hideNavigationBarLoading()}))},bindPhoneSuccess:function(){wx.reLaunch({url:this.data.target||"/modules/car/index/index"})},tmsAutoReport:!0,tmsReportEvents:[{name:"bindPhoneSuccess",type:"bind:bind-phone-success"}]});
},{isPage:true,isComponent:true,currentFile:'modules/account/pages/bindphone/bindphone.js'});require("modules/account/pages/bindphone/bindphone.js");
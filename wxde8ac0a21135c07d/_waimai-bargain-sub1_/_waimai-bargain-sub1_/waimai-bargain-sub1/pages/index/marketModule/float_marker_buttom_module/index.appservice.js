$gwx48_XC_181=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_181 || [];
function gz$gwx48_XC_181_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_181_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_181_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_181_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'!'],[[7],[3,'pindanData']]],[[7],[3,'moduleDataFromModuleId']]])
Z([[7],[3,'moduleDataFromModuleId']])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_181_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_181_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_181=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_181=true;
var x=['./waimai-bargain-sub1/pages/index/marketModule/float_marker_buttom_module/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_181_1()
var eJKB=_v()
_(r,eJKB)
if(_oz(z,0,e,s,gg)){eJKB.wxVkey=1
var bKKB=_n('hongbao_coupon_float')
_rz(z,bKKB,'modulesData',1,e,s,gg)
_(eJKB,bKKB)
}
eJKB.wxXCkey=1
eJKB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_181";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_181();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub1/pages/index/marketModule/float_marker_buttom_module/index.wxml'] = [$gwx48_XC_181, './waimai-bargain-sub1/pages/index/marketModule/float_marker_buttom_module/index.wxml'];else __wxAppCode__['waimai-bargain-sub1/pages/index/marketModule/float_marker_buttom_module/index.wxml'] = $gwx48_XC_181( './waimai-bargain-sub1/pages/index/marketModule/float_marker_buttom_module/index.wxml' );
	;__wxRoute = "waimai-bargain-sub1/pages/index/marketModule/float_marker_buttom_module/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub1/pages/index/marketModule/float_marker_buttom_module/index.js";define("waimai-bargain-sub1/pages/index/marketModule/float_marker_buttom_module/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../../../adapter/base/baseComponent/index.js"),t=require("../../constants.js"),r=e(require("../../guideModule/_common_behavior/moduleBehavior.js")),n=require("../../guideModule/_common_constants/index.js"),i=require("./constant.js");(0,a.baseComponent)({behaviors:[r.default],data:{module_id:t.INDEX_BARGAIN_MODULES.BARGAIN_SHARE_COUPON_FLOAT,observerDataId:i.FLOAT_MARKER_BUTTOM_DATA_NAME.FLOAT_MARKER_BUTTOM_DATA,observerDataName:"floatMarkerButtomData",backUpData:null,errorContent:"拼好饭首页-浮窗-首页初始化下方浮标资源位置数据错误",pindanData:null},lifetimes:{attached:function(){this.observerPindanData()}},methods:{observerPindanData:function(){var e=this;this.$base.observerData(n.PINDAN_INVITE_DATA_NAME.PINDAN_INVITE_DATA,(function(a){var t=a.pindanInviteData;e.setData({pindanData:t})}))}}});
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub1/pages/index/marketModule/float_marker_buttom_module/index.js'});require("waimai-bargain-sub1/pages/index/marketModule/float_marker_buttom_module/index.js");
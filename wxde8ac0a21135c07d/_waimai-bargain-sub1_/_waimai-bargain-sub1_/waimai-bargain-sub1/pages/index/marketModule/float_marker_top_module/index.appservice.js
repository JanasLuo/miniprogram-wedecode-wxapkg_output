$gwx48_XC_183=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_183 || [];
function gz$gwx48_XC_183_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_183_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_183_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_183_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'moduleDataFromModuleId']],[[7],[3,'showFloatMarkerTop']]],[[2,'!'],[[7],[3,'pindanData']]]])
Z([3,'c_waimai_4doz7gra'])
Z([3,'float-marker-top-container'])
Z([[7],[3,'moduleDataFromModuleId']])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_183_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_183_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_183=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_183=true;
var x=['./waimai-bargain-sub1/pages/index/marketModule/float_marker_top_module/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_183_1()
var cPKB=_v()
_(r,cPKB)
if(_oz(z,0,e,s,gg)){cPKB.wxVkey=1
var hQKB=_mz(z,'float-marker-top-container',['cid',1,'id',1,'moduleData',2],[],e,s,gg)
_(cPKB,hQKB)
}
cPKB.wxXCkey=1
cPKB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_183";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_183();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub1/pages/index/marketModule/float_marker_top_module/index.wxml'] = [$gwx48_XC_183, './waimai-bargain-sub1/pages/index/marketModule/float_marker_top_module/index.wxml'];else __wxAppCode__['waimai-bargain-sub1/pages/index/marketModule/float_marker_top_module/index.wxml'] = $gwx48_XC_183( './waimai-bargain-sub1/pages/index/marketModule/float_marker_top_module/index.wxml' );
	;__wxRoute = "waimai-bargain-sub1/pages/index/marketModule/float_marker_top_module/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub1/pages/index/marketModule/float_marker_top_module/index.js";define("waimai-bargain-sub1/pages/index/marketModule/float_marker_top_module/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../../adapter/base/baseComponent/index.js"),t=require("../../constants.js"),o=a(require("../../guideModule/_common_behavior/moduleBehavior.js")),r=require("../../guideModule/_common_constants/index.js"),n=require("../../utils/getActivityDataFromModule.js"),s=require("../../utils/getRocksModuleData.js"),i=require("./constants.js");(0,e.baseComponent)({behaviors:[o.default],data:{module_id:t.INDEX_BARGAIN_MODULES.BARGAIN_HOME_TOP_FLOAT,observerDataId:i.FLOAT_MARKER_TOP_DATA_NAME.FLOAT_MARKER_TOP_DATA,observerDataName:"floatMarkerTopData",backUpData:null,errorContent:"拼好饭首页-浮窗-首页初始化浮标资源为数据错误",pindanData:null,showFloatMarkerTop:!1},lifetimes:{attached:function(){this.observerPindanData()}},methods:{observerPindanData:function(){var a=this;this.$base.observerData(r.PINDAN_INVITE_DATA_NAME.PINDAN_INVITE_DATA,(function(e){var t=e.pindanInviteData;a.setData({pindanData:t})}))},otherMethod:function(a){var e=(0,s.getDataFromModuleId)(a,t.INDEX_BARGAIN_MODULES.NEWUSER_PRIVILEGE,null),o=(0,n.getActivityDataFromModule)(e,"pinhaofan-xinrenhongbao"),r=(0,n.getActivityDataFromModule)(e,t.BARGAIN_POPUP_TYPE.NEW_USER_RIGHTS),i=o&&o.json_data&&1===o.json_data.status;r&&r.jsonData&&1===r.jsonData.status&&(i=!0),this.setData({showFloatMarkerTop:!i})}}});
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub1/pages/index/marketModule/float_marker_top_module/index.js'});require("waimai-bargain-sub1/pages/index/marketModule/float_marker_top_module/index.js");
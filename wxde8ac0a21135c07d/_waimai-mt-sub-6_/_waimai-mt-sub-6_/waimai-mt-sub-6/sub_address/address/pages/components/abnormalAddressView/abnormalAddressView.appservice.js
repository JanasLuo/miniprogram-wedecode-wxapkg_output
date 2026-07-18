$gwx71_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx71_XC_29 || [];
function gz$gwx71_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx71_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx71_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx71_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'abnormal-icon'])
Z([3,'../../img/jingtanhao.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx71_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx71_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx71_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx71_XC_29=true;
var x=['./waimai-mt-sub-6/sub_address/address/pages/components/abnormalAddressView/abnormalAddressView.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx71_XC_29_1()
var aNM=_mz(z,'image',['class',0,'src',1],[],e,s,gg)
_(r,aNM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx71_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx71_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-6/sub_address/address/pages/components/abnormalAddressView/abnormalAddressView.wxml'] = [$gwx71_XC_29, './waimai-mt-sub-6/sub_address/address/pages/components/abnormalAddressView/abnormalAddressView.wxml'];else __wxAppCode__['waimai-mt-sub-6/sub_address/address/pages/components/abnormalAddressView/abnormalAddressView.wxml'] = $gwx71_XC_29( './waimai-mt-sub-6/sub_address/address/pages/components/abnormalAddressView/abnormalAddressView.wxml' );
	;__wxRoute = "waimai-mt-sub-6/sub_address/address/pages/components/abnormalAddressView/abnormalAddressView";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-6/sub_address/address/pages/components/abnormalAddressView/abnormalAddressView.js";define("waimai-mt-sub-6/sub_address/address/pages/components/abnormalAddressView/abnormalAddressView.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("../../utils/lxCore.js"),e=require("../../utils/util.js"),t=require("../../store/store.js");(0,require("../../../../../../waimai-mt/mt-app-adaptor.js").Component)({properties:{extraStr:{type:String,value:""}},data:{labels:[]},attached:function(){var a=this.parseExtraStr();if(this.setData({labels:a}),t.store.mapModel&&t.store.mapModel.abnormalInfo){var o=t.store.mapModel.abnormalInfo,i=o.errorCheckCode,s=o.isApiText,l=void 0!==s&&s,p=-1;p=t.store.mapModel.abnormalInfo.hasOwnProperty("abnormalType")?t.store.mapModel.abnormalInfo.abnormalType:(0,e.getAbNormalReportCode)(+i),l&&(p=4);var m=-1===p?{}:{abnormal_type:p};r.lxCore.moduleView("b_waimai_8ysmg4mh_mv",m)}},methods:{parseExtraStr:function(){for(var r=this.properties.extraStr.replace(/<\/highlight>/g,"<highlight>").split("<highlight>")||[],e=!1,t=[],a=0;a<r.length;++a){var o={text:r[a],isHighlight:e};t.push(o),e=!e}return t}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt-sub-6/sub_address/address/pages/components/abnormalAddressView/abnormalAddressView.js'});require("waimai-mt-sub-6/sub_address/address/pages/components/abnormalAddressView/abnormalAddressView.js");
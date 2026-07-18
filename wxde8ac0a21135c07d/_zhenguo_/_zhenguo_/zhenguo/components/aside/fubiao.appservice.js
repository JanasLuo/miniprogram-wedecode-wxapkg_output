$gwx29_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_1 || [];
function gz$gwx29_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'_targetUrl']],[[7],[3,'imageUrl']]])
Z([3,'onContainerTap'])
Z([3,'fubiao'])
Z([[7],[3,'targetUrl']])
Z([[7],[3,'openType']])
Z([[7],[3,'_targetUrl']])
Z([3,'widthFix'])
Z([[7],[3,'imageUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_1=true;
var x=['./zhenguo/components/aside/fubiao.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_1_1()
var oR=_v()
_(r,oR)
if(_oz(z,0,e,s,gg)){oR.wxVkey=1
var fS=_mz(z,'navigator',['bindtap',1,'class',1,'data-url',2,'openType',3,'url',4],[],e,s,gg)
var cT=_mz(z,'image',['mode',6,'src',1],[],e,s,gg)
_(fS,cT)
_(oR,fS)
}
oR.wxXCkey=1
oR.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo/components/aside/fubiao.wxml'] = [$gwx29_XC_1, './zhenguo/components/aside/fubiao.wxml'];else __wxAppCode__['zhenguo/components/aside/fubiao.wxml'] = $gwx29_XC_1( './zhenguo/components/aside/fubiao.wxml' );
	;__wxRoute = "zhenguo/components/aside/fubiao";__wxRouteBegin = true;__wxAppCurrentFile__="zhenguo/components/aside/fubiao.js";define("zhenguo/components/aside/fubiao.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../npm/@zhenguo/cbt-enhancement/injections/component.js").Component,t=require("../../npm/apis/ad.js"),r=i(require("../../npm/core/utils.js")),a=i(require("../../npm/helpers/get-app/index.js"));function i(e){return e&&e.__esModule?e:{default:e}}var s=r.default.cachify((function(e){return(0,t.getResSlotByKey)({resSlotKey:e})})),n={index:"res_slot_key_62",product:"res_slot_key_60",products:"res_slot_key_110"};e({properties:{imageUrl:{type:String},targetUrl:{type:String,observer:"_refreshTargetUrl"},openType:{type:String,value:"navigate"},page:{type:String,value:"index"}},attached:function(){var e=this,t=(0,a.default)(),r=n[this.properties.page];r&&(s(r).then((function(r){var a=r&&r.planResults&&r.planResults[0];a&&(e._refreshTargetUrl(a.url),e.setData({imageUrl:a.materialJson&&a.materialJson.imageUrl,ad:a}),e.data.imageUrl&&e.data._targetUrl&&t.stats.moduleView("b_tw93090k",{custom:{ad_delivery_id:a.adDeliveryId}}))})),this.properties.targetUrl&&this._refreshTargetUrl())},methods:{onContainerTap:function(){(0,a.default)().stats.moduleClick("b_cjgpgx6q",{custom:{ad_delivery_id:this.data.ad.adDeliveryId,module_name:this.data.ad.adSlotName||""}})},_refreshTargetUrl:function(e){var t=(0,a.default)(),r=(e=e||this.properties.targetUrl).indexOf("?")>-1,i=/^https?:/.test(e);i&&(e+=(r?"&":"?")+"phx_wake_up_type=xiaochengxu&phx_wake_up_source=fubiao");var s=i?t.phxNavigator.getUrl("web",{},{openUrl:e}):e;this.setData({_targetUrl:s})}}});
},{isPage:false,isComponent:true,currentFile:'zhenguo/components/aside/fubiao.js'});require("zhenguo/components/aside/fubiao.js");
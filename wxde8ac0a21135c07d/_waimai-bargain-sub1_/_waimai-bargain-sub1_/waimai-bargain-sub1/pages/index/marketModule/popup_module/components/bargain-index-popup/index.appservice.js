$gwx48_XC_184=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_184 || [];
function gz$gwx48_XC_184_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_184_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_184_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_184_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'reloadPageWithoutPopup'])
Z([3,'entrance_tejiabanshouyedanchuang_et_code'])
Z([[9],[[9],[[8],'pageName',[1,'index']],[[8],'indexFromYaoxin',[[7],[3,'fromYaoxin']]]],[[8],'indexInviteCode',[[7],[3,'inviteCode']]]])
Z([[7],[3,'modulesData']])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_184_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_184_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_184=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_184=true;
var x=['./waimai-bargain-sub1/pages/index/marketModule/popup_module/components/bargain-index-popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_184_1()
var cSKB=_mz(z,'market-area',['bind:reloadPageWithoutPopup',0,'entryId',1,'extraData',1,'originalData',2],[],e,s,gg)
_(r,cSKB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_184";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_184();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub1/pages/index/marketModule/popup_module/components/bargain-index-popup/index.wxml'] = [$gwx48_XC_184, './waimai-bargain-sub1/pages/index/marketModule/popup_module/components/bargain-index-popup/index.wxml'];else __wxAppCode__['waimai-bargain-sub1/pages/index/marketModule/popup_module/components/bargain-index-popup/index.wxml'] = $gwx48_XC_184( './waimai-bargain-sub1/pages/index/marketModule/popup_module/components/bargain-index-popup/index.wxml' );
	;__wxRoute = "waimai-bargain-sub1/pages/index/marketModule/popup_module/components/bargain-index-popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub1/pages/index/marketModule/popup_module/components/bargain-index-popup/index.js";define("waimai-bargain-sub1/pages/index/marketModule/popup_module/components/bargain-index-popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../../../adapter/base/baseComponent/index.js"),a=e(require("../../../../../../adapter/globalData/getAppPHF.js")),i=require("../../../../constants.js"),o=require("../../../../utils/checkFromYaoxin.js");(0,t.baseComponent)({properties:{modulesData:{type:Object,value:null}},data:{fromYaoxin:!1,inviteCode:""},lifetimes:{attached:function(){this.observerPageOptions()}},methods:{observerPageOptions:function(){var e=this;this.$base.observerData(i.INDEX_PAGE_DATA_OBSERVER.OPTIONS,(function(t){var a=t.options,i=(0,o.checkFromYaoxin)(a),r=(null==a?void 0:a.inviteCode)||"";e.setData({fromYaoxin:i,inviteCode:r})}))},reloadPageWithoutPopup:function(){this.$base.fire(i.INDEX_PAGE_EVENT.REFRESH_WITHOUT_POPUP,i.INDEX_PAGE_SCOPE),(0,a.default)().eventBus.fire("indexPageReload",{isReload:!0})}}});
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub1/pages/index/marketModule/popup_module/components/bargain-index-popup/index.js'});require("waimai-bargain-sub1/pages/index/marketModule/popup_module/components/bargain-index-popup/index.js");
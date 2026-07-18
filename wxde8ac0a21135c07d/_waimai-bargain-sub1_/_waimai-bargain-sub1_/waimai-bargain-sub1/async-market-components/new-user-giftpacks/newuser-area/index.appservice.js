$gwx48_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_3 || [];
function gz$gwx48_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isNewArea']])
Z([[7],[3,'bannerData']])
Z([3,'reloadPage'])
Z([3,'bargain-newuser-area'])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_3=true;
var x=['./waimai-bargain-sub1/async-market-components/new-user-giftpacks/newuser-area/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_3_1()
var cOB=_v()
_(r,cOB)
if(_oz(z,0,e,s,gg)){cOB.wxVkey=1
var oPB=_mz(z,'newuser-area-banner',['bannerData',1,'bind:reloadPage',1,'id',2],[],e,s,gg)
_(cOB,oPB)
}
cOB.wxXCkey=1
cOB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub1/async-market-components/new-user-giftpacks/newuser-area/index.wxml'] = [$gwx48_XC_3, './waimai-bargain-sub1/async-market-components/new-user-giftpacks/newuser-area/index.wxml'];else __wxAppCode__['waimai-bargain-sub1/async-market-components/new-user-giftpacks/newuser-area/index.wxml'] = $gwx48_XC_3( './waimai-bargain-sub1/async-market-components/new-user-giftpacks/newuser-area/index.wxml' );
	;__wxRoute = "waimai-bargain-sub1/async-market-components/new-user-giftpacks/newuser-area/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub1/async-market-components/new-user-giftpacks/newuser-area/index.js";define("waimai-bargain-sub1/async-market-components/new-user-giftpacks/newuser-area/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/defineProperty"),n=require("../../../../@babel/runtime/helpers/objectSpread2");require("../../../utils/waimai-version.js"),require("../../../adapter/lx/index.js");Component({properties:{modulesData:{type:Object,value:null,observer:function(e){var n=this.getJsonData(e);if(n){var a=n.bannerInfo,r=n.lowPriceInfo;this.setData({bannerInfo:a,lowPriceInfo:r,showBanner:!!a,showLowPriceInfo:!!r})}else this.setData({showBanner:!1,showLowPriceInfo:!1})}}},data:{bannerInfo:null,lowPriceInfo:null,showBanner:!1,showLowPriceInfo:!1,isNewArea:!1,bannerData:null,packetData:null},methods:{getJsonData:function(e){var n=e.module_list.find((function(e){return"pinhaofan-xinrenzhuanqu"===e.activityUniqueId}));if(!n||!n.jsonData)return null;var a=n.jsonData,r=n.moduleName,t=n.bundleName,i=a.dataList,o=a.newZhuanqu;try{var u=(null==i?void 0:i[0])||{};if(null!=u&&u.singleBenefitType)return u.data=JSON.parse(u.data),this.setData({packetData:u}),null}catch(e){}return o?(this.setData({isNewArea:o,bundleName:t,moduleName:r,bannerData:a}),null):{bannerInfo:null,lowPriceInfo:null}},getProductSpuId:function(a){if(!a)return null;var r=a.data,t=[];try{t=JSON.parse(r).recalledProductList}catch(e){}return t.reduce((function(a,r,t){return n(n({},a),{},e({},t+1,r.spuInfo.id.toString()))}),{})},reloadPage:function(){this.triggerEvent("reloadPage")}}});
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub1/async-market-components/new-user-giftpacks/newuser-area/index.js'});require("waimai-bargain-sub1/async-market-components/new-user-giftpacks/newuser-area/index.js");
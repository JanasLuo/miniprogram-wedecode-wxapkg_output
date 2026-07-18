$gwx78_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx78_XC_46 || [];
function gz$gwx78_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx78_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx78_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx78_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx78_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx78_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx78_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx78_XC_46=true;
var x=['./ticket/components/native-com/sideFloatAd/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx78_XC_46_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx78_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx78_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticket/components/native-com/sideFloatAd/index.wxml'] = [$gwx78_XC_46, './ticket/components/native-com/sideFloatAd/index.wxml'];else __wxAppCode__['ticket/components/native-com/sideFloatAd/index.wxml'] = $gwx78_XC_46( './ticket/components/native-com/sideFloatAd/index.wxml' );
	;__wxRoute = "ticket/components/native-com/sideFloatAd/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticket/components/native-com/sideFloatAd/index.js";define("ticket/components/native-com/sideFloatAd/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=r(require("../../../common/WXAPI")),e=r(require("../../../common/fetch/request")),o=require("../../../common/tool/img-filter");function r(t){return t&&t.__esModule?t:{default:t}}var i=r(require("../../../controller/index")).default.getInstance();Component({properties:{sideFloatAdVisible:{type:Boolean,value:!1},dataInfo:{type:Object,value:null},sourceKey:{type:String,value:""}},observers:{dataInfo:function(){this.start()}},data:{imgUrl:"",to:"",md:-999,resourceId:-999},methods:{jump:function(){this.data.to&&(t.default.navigateTo(this.data.to),this.triggerEvent("mgeSideFloatAdClick",{boothresource_id:this.data.md,booth_id:this.data.resourceId}))},start:function(){var t=this.data.dataInfo||{},e=t.imgUrl,r=void 0===e?[]:e,i=t.redirectUrl,a=void 0===i?"":i,d=t.md,s=void 0===d?-999:d,u=t.resourceId,c=void 0===u?-999:u;this.setData({imgUrl:(0,o.fitImg)(r[0]),to:a,md:s,resourceId:c}),this.triggerEvent("mgeSideFloatAdPv",{boothresource_id:this.data.md,booth_id:this.data.resourceId})},fetchActivityStatus:function(t){var o=this;void 0===t&&(t={}),e.default.get("activityPopup",t).then((function(e){if(e&&0===e.code&&e.data&&t.sourceKey&&e.data[t.sourceKey]&&e.data[t.sourceKey][0]){var r=e.data[t.sourceKey][0]||{};o.setData({imgUrl:r.imgUrl?r.imgUrl[0]:"",to:r.redirectUrl||"",md:r.md||-999,resourceId:r.resourceId||-999}),o.triggerEvent("mgeSideFloatAdPv",{boothresource_id:o.data.md,booth_id:o.data.resourceId})}})).catch((function(){}))}},ready:function(){if(!this.data.dataInfo){var t=this.data.sourceKey,e=i.get("$city").id,o=i.get("source"),r=i.get("$user").token||"",a=i.get("uuid")||"";this.fetchActivityStatus({sourceKey:t,token:r,source:o,selectedCityId:e,uuid:a,version:"10.6.4"})}}});
},{isPage:false,isComponent:true,currentFile:'ticket/components/native-com/sideFloatAd/index.js'});require("ticket/components/native-com/sideFloatAd/index.js");
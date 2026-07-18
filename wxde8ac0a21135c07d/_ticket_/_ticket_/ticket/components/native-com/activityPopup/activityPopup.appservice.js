$gwx78_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx78_XC_15 || [];
function gz$gwx78_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx78_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx78_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx78_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([3,'onEnter'])
Z([[7],[3,'imgUrl']])
Z([[7],[3,'show']])
Z([[7],[3,'to']])
})(__WXML_GLOBAL__.ops_cached.$gwx78_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx78_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx78_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx78_XC_15=true;
var x=['./ticket/components/native-com/activityPopup/activityPopup.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx78_XC_15_1()
var hCE=_mz(z,'component-popup',['bind:onClose',0,'bind:onEnter',1,'imgUrl',1,'show',2,'to',3],[],e,s,gg)
_(r,hCE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx78_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx78_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticket/components/native-com/activityPopup/activityPopup.wxml'] = [$gwx78_XC_15, './ticket/components/native-com/activityPopup/activityPopup.wxml'];else __wxAppCode__['ticket/components/native-com/activityPopup/activityPopup.wxml'] = $gwx78_XC_15( './ticket/components/native-com/activityPopup/activityPopup.wxml' );
	;__wxRoute = "ticket/components/native-com/activityPopup/activityPopup";__wxRouteBegin = true;__wxAppCurrentFile__="ticket/components/native-com/activityPopup/activityPopup.js";define("ticket/components/native-com/activityPopup/activityPopup.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=i(require("./activityPopupService")),t=i(require("../../../controller/index")),o=i(require("./mge"));function i(e){return e&&e.__esModule?e:{default:e}}var n=t.default.getInstance();Component({properties:{sourceKey:String,pageSource:String},data:{show:!1,imgUrl:"",to:"",storageName:"",info:{}},methods:{showPopup:function(){var e=this;setTimeout((function(){e.setData({show:!0},(function(){"red_envelope_index_popup"===e.data.sourceKey?o.default.pvIndexActivityPopup({page_source:e.data.pageSource,boothresource_id:e.data.info.md||-999,booth_id:e.data.info.resourceId||-999}):"red_envelope_poi_popup"===e.data.sourceKey&&o.default.pvPoiActivityPopup({page_source:e.data.pageSource,boothresource_id:e.data.info.md||-999,booth_id:e.data.info.resourceId||-999})})),e.triggerEvent("hidden",!0)}),1e3)},onEnter:function(){var e=this;this.setData({show:!1},(function(){"red_envelope_index_popup"===e.data.sourceKey?o.default.clickIndexActivityPopup(e,{page_source:e.data.pageSource,boothresource_id:e.data.info.md||-999,booth_id:e.data.info.resourceId||-999}):"red_envelope_poi_popup"===e.data.sourceKey&&o.default.clickPoiActivityPopup({page_source:e.data.pageSource,boothresource_id:e.data.info.md||-999,booth_id:e.data.info.resourceId||-999})}))},onClose:function(){this.setData({show:!1})},getActivityInfo:function(t){var o=this;void 0===t&&(t={}),e.default.getActivityInfo(t).then((function(e){var t=e.imgUrl,i=e.to,n=e.info;t&&i?(o.setData({imgUrl:t,to:i,info:n}),o.showPopup()):o.triggerEvent("hidden",!1)})).catch((function(e){console.error("getActivityStatus",e),o.triggerEvent("hidden",!1)}))}},ready:function(){var t=this;n.silentLogin().then((function(){var o=t.data.sourceKey,i=n.get("$city").id,r=n.get("source"),a=n.get("$user")||{},u=a.token,d=a.openId,c=n.get("uuid")||"";e.default.getActivityPopupStatus({openId:d}).then((function(e){e?t.getActivityInfo({sourceKey:o,token:u,source:r,selectedCityId:i,uuid:c,version:"10.6.4"}):t.triggerEvent("hidden",!1)})).catch((function(e){t.triggerEvent("hidden",!1),console.error("getActivityPopupStatus",e)}))})).catch((function(){t.triggerEvent("hidden",!1)}))}});
},{isPage:false,isComponent:true,currentFile:'ticket/components/native-com/activityPopup/activityPopup.js'});require("ticket/components/native-com/activityPopup/activityPopup.js");
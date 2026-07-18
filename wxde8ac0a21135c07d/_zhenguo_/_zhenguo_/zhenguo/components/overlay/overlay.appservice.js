$gwx29_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_10 || [];
function gz$gwx29_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'showFlag']],[[7],[3,'imageUrl']]])
Z([3,'overlay-container'])
Z([3,'bindTapImage'])
Z([[7],[3,'targetUrl']])
Z([[7],[3,'_targetUrl']])
Z([3,'notifySinglePageMode'])
Z([3,'image-btn'])
Z([3,'submit'])
Z([[7],[3,'openType']])
Z([3,'overlay-image'])
Z([3,'aspectFit'])
Z([[7],[3,'imageUrl']])
Z([[7],[3,'showClose']])
Z([3,'bindTapClose'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_10=true;
var x=['./zhenguo/components/overlay/overlay.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_10_1()
var o0B=_v()
_(r,o0B)
if(_oz(z,0,e,s,gg)){o0B.wxVkey=1
var xAC=_n('view')
_rz(z,xAC,'class',1,e,s,gg)
var fCC=_mz(z,'form',['reportSubmit',-1,'bindsubmit',2,'data-origin-url',1,'data-url',2],[],e,s,gg)
var cDC=_mz(z,'button',['bindtap',5,'class',1,'formType',2,'openType',3],[],e,s,gg)
var hEC=_mz(z,'image',['class',9,'mode',1,'src',2],[],e,s,gg)
_(cDC,hEC)
_(fCC,cDC)
_(xAC,fCC)
var oBC=_v()
_(xAC,oBC)
if(_oz(z,12,e,s,gg)){oBC.wxVkey=1
var oFC=_n('report-form')
_rz(z,oFC,'bindtap',13,e,s,gg)
_(oBC,oFC)
}
oBC.wxXCkey=1
oBC.wxXCkey=3
_(o0B,xAC)
}
o0B.wxXCkey=1
o0B.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo/components/overlay/overlay.wxml'] = [$gwx29_XC_10, './zhenguo/components/overlay/overlay.wxml'];else __wxAppCode__['zhenguo/components/overlay/overlay.wxml'] = $gwx29_XC_10( './zhenguo/components/overlay/overlay.wxml' );
	;__wxRoute = "zhenguo/components/overlay/overlay";__wxRouteBegin = true;__wxAppCurrentFile__="zhenguo/components/overlay/overlay.js";define("zhenguo/components/overlay/overlay.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../npm/@zhenguo/cbt-enhancement/injections/component.js").Component,a=require("../../npm/@mtfe/weapp-privacy-api/index.js").default,i=require("../../npm/apis/ad.js"),s=require("../../npm/core/wxnan.js"),r=require("../../npm/apis/wx.js"),o=require("../../npm/core/utils.js"),d=(e=require("../../npm/helpers/get-app/index.js"))&&e.__esModule?e:{default:e},n=require("../../npm/helpers/notify-compatibility.js");var l=(0,d.default)();t({data:{showFlag:!1,showClose:!0,openType:""},properties:{showKey:{type:"String",value:"__POPUP_INFO__"},metaId:{type:String,value:""},adSlotId:{type:Number,value:-1},adSlotData:{type:Object},formIdSource:{type:Number,value:99},imageUrl:{type:String},targetUrl:{type:String,observer:"_refreshTargetUrl"},statPrefix:{type:String,value:""},pageName:{type:String,value:""},setKey:{type:String,value:""}},ready:function(){var e=this;this.data.adSlotData?this.showByAds([this.data.adSlotData]):(0,i.getPopupSet)({setKey:this.data.setKey}).then((function(t){return e.showByAds(t)}))},methods:{onVisible:function(e){this.triggerEvent("visible",{isVisible:e})},showByAds:function(e){var t=e&&e[0];if(t){this._refreshTargetUrl(t.url);var a=t.id,i=t,r=t.materialJson&&t.materialJson.imageUrl,o=!1,d=this.data.showKey;do{if(i){var n=i.maxShowCount,p=i.intervalSeconds,h=(0,s.getStorageSafely)(d);if(h&&Array.isArray(h)&&h.length>0){var u=h.find((function(e){return e.actId===a}));if(!u){(o=n>0)&&(0,s.setStorageSafely)(d,[].concat(h,[{actId:a,lastPopTime:Date.now(),totalPopTimes:1}]));break}var m=h.findIndex((function(e){return e.actId===a})),y=u.lastPopTime,g=u.totalPopTimes;(o=Date.now()-y>1e3*p&&g<n)&&(h[m]={actId:a,lastPopTime:Date.now(),totalPopTimes:g+1},(0,s.setStorageSafely)(d,h))}else(o=n>0)&&(0,s.setStorageSafely)(d,[{actId:a,lastPopTime:Date.now(),totalPopTimes:1}])}}while(0);this.onVisible(o),this.setData({showFlag:o,imageUrl:r,showClose:i&&i.closeable,adDeliveryId:t.adDeliveryId||"",adSlotName:t.adSlotName||""}),o&&r&&l.stats.moduleView(this.data.statPrefix?this.data.statPrefix+"曝光运营弹窗":"b_eo45fw8q",{custom:{ad_delivery_id:t.adDeliveryId,module_name:this.data.adSlotName||this.data.statPrefix}})}},bindTapClose:function(e){this.setData({showFlag:!1}),e&&l.stats.moduleClick(this.data.statPrefix?this.data.statPrefix+"点击关闭运营弹窗":"b_9gudfevy",{custom:{ad_delivery_id:this.data.adDeliveryId||"",module_name:this.data.adSlotName||this.data.statPrefix||""}})},bindTapImage:function(e){this.bindTapClose(),""===this.data.openType&&a.navigateTo({url:e.target.dataset.url}),this.triggerEvent("pickup"),this.data.pageName&&l.stats.fakeTag(this.data.pageName,"ad_delivery_id",this.data.adDeliveryId);var t=(0,s.getStorageSafely)("minsu-city")||{};l.stats.moduleClick(this.data.statPrefix?this.data.statPrefix+"点击运营弹窗":"b_tmq3gx3z",{custom:{city_name:t.cnm||t.nm||"",ad_delivery_id:this.data.adDeliveryId||"",module_name:this.data.adSlotName||this.data.statPrefix||""}}),(0,r.addFormId)(e.detail.formId,this.data.formIdSource).then((function(){console.log("上报成功！")})).catch((function(){console.warn("上报失败！")}))},_refreshTargetUrl:function(e){e=e||this.properties.targetUrl;var t=(0,o.parseUrl)(e).query;if(t.openType)this.setData({openType:t.openType});else{var a=e.indexOf("?")>-1,i=/^https?:/.test(e);i&&(e+=(a?"&":"?")+"phx_wake_up_type=xiaochengxu&phx_wake_up_source=product_overlay");var s=i?l.phxNavigator.getUrl("web",{},{openUrl:e}):e;this.setData({_targetUrl:s})}},notifySinglePageMode:n.notifySinglePageMode}});
},{isPage:false,isComponent:true,currentFile:'zhenguo/components/overlay/overlay.js'});require("zhenguo/components/overlay/overlay.js");
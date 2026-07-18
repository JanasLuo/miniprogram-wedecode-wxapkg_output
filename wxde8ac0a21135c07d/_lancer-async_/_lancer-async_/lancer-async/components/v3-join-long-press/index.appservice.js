$gwx14_XC_72=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_72 || [];
function gz$gwx14_XC_72_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_72_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_72_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_72_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'previewQrcode'])
Z([3,'container'])
Z([3,'背景图片'])
Z([3,'image'])
Z([3,'widthFix'])
Z([[7],[3,'bgImageWithQrcode']])
Z([3,'imageError'])
Z([3,'qrcode'])
Z([[7],[3,'qrCodeUrl']])
Z(z[6])
Z([[7],[3,'decorationQRCodeUrl']])
Z([3,'display:none;'])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_72_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_72_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_72=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_72=true;
var x=['./lancer-async/components/v3-join-long-press/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_72_1()
var lCW=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var aDW=_mz(z,'image',['alt',2,'class',1,'mode',2,'src',3],[],e,s,gg)
_(lCW,aDW)
var tEW=_mz(z,'image',['binderror',6,'class',1,'src',2],[],e,s,gg)
_(lCW,tEW)
_(r,lCW)
var eFW=_mz(z,'image',['binderror',9,'src',1,'style',2],[],e,s,gg)
_(r,eFW)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_72";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_72();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/v3-join-long-press/index.wxml'] = [$gwx14_XC_72, './lancer-async/components/v3-join-long-press/index.wxml'];else __wxAppCode__['lancer-async/components/v3-join-long-press/index.wxml'] = $gwx14_XC_72( './lancer-async/components/v3-join-long-press/index.wxml' );
	;__wxRoute = "lancer-async/components/v3-join-long-press/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/v3-join-long-press/index.js";define("lancer-async/components/v3-join-long-press/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0}),n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js"),a=require("../../utils/utils.js").msgReport,i=getApp();Component({properties:{lancer:Object,corpId:String,orgId:String,dimensionType:String,backupCityId:String,cityLinks:String,bgImageWithQrcode:String,bgForUpperWX8:String,useMockCity:Boolean,mockCity:String},data:{qrCodeUrl:"https://p0.meituan.net/travelcube/6e29b25f8a58c28387fb2e4fb9c32ec067235.png"},attached:function(){var r=this;return t(e().mark((function t(){var n,a,i,o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=r.data.bgForUpperWX8,r.setData({bgStyle:n}),e.next=4,r.getCityId();case 4:try{r.links=JSON.parse(r.data.cityLinks)}catch(e){console.log("====>>>> json parse error",e),r.links={}}return e.next=7,r.getQrcode();case 7:a=e.sent,i=a.qrCodeUrl,o=a.decorationQRCodeUrl,r.setData({qrCodeUrl:i,decorationQRCodeUrl:o}),console.log("================",i,o);case 12:case"end":return e.stop()}}),t)})))()},methods:{getCityId:function(){var e=this,t=this.data.backupCityId||"0";return new Promise((function(r){e.cityId?r(e.cityId):i.getLocation().then((function(a){var i=a.latitude,o=a.longitude;i&&o?n.request({url:"https://i.meituan.com/evolve/postition/getidbycoordinate",data:{longitude:o,latitude:i},success:function(n){var a=n.data,i=(a.code,a.data),o=i&&i[0]?i[0]:t;e.cityId=o,r(o)},fail:function(){r(t)}}):r(t)})).catch((function(){r(t)}))}))},getQrcode:function(){var r=this;return t(e().mark((function t(){var a,i,o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,r.getCityId();case 2:return a=e.sent,i=r.data.backupCityId||"0",o=r.links[""+a]?a:i,r.data.useMockCity&&(o=r.data.mockCity),e.abrupt("return",n.request({url:"https://web.meituan.com/api/corp/liveCodeTag",data:{corpId:r.data.corpId,orgId:+r.data.orgId,dimensionType:+r.data.dimensionType,dimensionCode:o}}).then((function(e){var t=(e||{}).data||{},r=t.code,n=t.data;return 0===r&&n?n:{}})).catch((function(){return{}})));case 7:case"end":return e.stop()}}),t)})))()},previewQrcode:function(){var e=this.data,t=e.decorationQRCodeUrl,n=e.qrCodeUrl,a=t||n;a&&r.previewImage({_mt:{sceneToken:"pt-65ea0d87e57cce6d"},urls:[a]})},imageError:function(){var e=this.data.qrCodeUrl;a({sec_category:"进群二维码图片加载失败",content:e})}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/v3-join-long-press/index.js'});require("lancer-async/components/v3-join-long-press/index.js");
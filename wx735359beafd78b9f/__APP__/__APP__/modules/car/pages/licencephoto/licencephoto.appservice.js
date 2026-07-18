$gwx_XC_66=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_66 || [];
function gz$gwx_XC_66_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_66_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_66_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_66_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([3,'wrap'])
Z([[7],[3,'imageUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_66_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_66_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_66=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_66=true;
var x=['./modules/car/pages/licencephoto/licencephoto.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_66_1()
var e6Y=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var b7Y=_v()
_(e6Y,b7Y)
if(_oz(z,2,e,s,gg)){b7Y.wxVkey=1
}
b7Y.wxXCkey=1
_(r,e6Y)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_66";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_66();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/car/pages/licencephoto/licencephoto.wxml'] = [$gwx_XC_66, './modules/car/pages/licencephoto/licencephoto.wxml'];else __wxAppCode__['modules/car/pages/licencephoto/licencephoto.wxml'] = $gwx_XC_66( './modules/car/pages/licencephoto/licencephoto.wxml' );
	;__wxRoute = "modules/car/pages/licencephoto/licencephoto";__wxRouteBegin = true;__wxAppCurrentFile__="modules/car/pages/licencephoto/licencephoto.js";define("modules/car/pages/licencephoto/licencephoto.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=r(require("../../../../@babel/runtime/regenerator")),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=r(require("../../logic/Controller"));function r(e){return e&&e.__esModule?e:{default:e}}Page({data:{imageUrl:"",imageKey:""},onLoadOptions:{},onLoad:function(e){this.onLoadOptions=e},onShow:function(){var n=this;return t(e.default.mark((function t(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.getCarLicence();case 2:case"end":return e.stop()}}),t)})))()},getCarLicence:function(){var r=this;return t(e.default.mark((function t(){var a,o,c,i,u,s,f,d,p,l,v;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=r.onLoadOptions.wecarId,o={wecarId:void 0===a?"":a,evidenceType:5},e.next=4,n.default.getCarLicence(o);case 4:c=e.sent,i=c.evidenceList,s=(u=void 0===i?[]:i)?u[0]:{},d=(f=s||{}).imageKey,p=void 0===d?"":d,l=f.imageUrl,v=void 0===l?"":l,r.setData({imageKey:p,imageUrl:v});case 10:case"end":return e.stop()}}),t)})))()},getAuthSetting:function(){return t(e.default.mark((function t(){var n,r;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,new Promise((function(e){wx.getSetting({withSubscriptions:!0,success:function(t){var n=t.authSetting;return e(n["scope.writePhotosAlbum"])}})}));case 2:return n=e.sent,r=2,void 0===n&&(r=0),n&&(r=1),e.abrupt("return",r);case 7:case"end":return e.stop()}}),t)})))()},authorizeSavePhoto:function(){return t(e.default.mark((function t(){var n;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,new Promise((function(e){wx.authorize({scope:"scope.writePhotosAlbum",success:function(t){var n=t.errMsg;return e(void 0===n?"":n)},fail:function(t){var n=t.errMsg;return e(void 0===n?"":n)}})}));case 2:return n=e.sent,e.abrupt("return","authorize:ok"===n);case 4:case"end":return e.stop()}}),t)})))()},onLicenceSaveTap:function(){var n=this;return t(e.default.mark((function t(){var r;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.getAuthSetting();case 2:if(0!==(r=e.sent)){e.next=11;break}return e.next=6,n.authorizeSavePhoto();case 6:if(!e.sent){e.next=10;break}return e.next=10,n.saveImageToPhotos();case 10:return e.abrupt("return");case 11:if(1!==r){e.next=15;break}return e.next=15,n.saveImageToPhotos();case 15:2===r&&wx.showModal({title:"提示",content:"您需要从设置中重新开启授权",showCancel:!0,cancelText:"取消",confirmText:"去开启",success:function(e){return e.confirm&&wx.openSetting()}});case 16:case"end":return e.stop()}}),t)})))()},saveImageToPhotos:function(){var n=this;return t(e.default.mark((function t(){var r,a;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:r=n.data.imageUrl,a=void 0===r?"":r,wx.downloadFile({url:a,success:function(e){var t=e.statusCode,n=void 0===t?200:t,r=e.tempFilePath,a=void 0===r?"":r;200===n&&a&&wx.saveImageToPhotosAlbum({filePath:a,success:function(){wx.showToast({title:"已保存到系统相册"})}})}});case 2:case"end":return e.stop()}}),t)})))()},onLicenceDeleteTap:function(){var r,a=this.data.imageKey,o=void 0===a?"":a,c=this.onLoadOptions.wecarId,i={wecarId:void 0===c?"":c,evidenceType:5,imageKey:o,imageStatus:2};wx.showModal({title:"提示",content:"确认删除行驶证照片？",success:(r=t(e.default.mark((function t(r){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r.confirm){e.next=3;break}return e.abrupt("return");case 3:return e.prev=3,e.next=6,n.default.setCarLicence(i);case 6:wx.showToast({title:"删除成功"}),wx.navigateBack(),e.next=13;break;case 10:e.prev=10,e.t0=e.catch(3),wx.showToast({icon:"none",title:"删除失败，请稍后重试"});case 13:case"end":return e.stop()}}),t,null,[[3,10]])}))),function(e){return r.apply(this,arguments)})})},previewImg:function(){var e=this.data.imageUrl;wx.previewImage({urls:[e]})},tmsAutoReport:!0,tmsReportEvents:[{name:"previewImg",type:"catch:tap"},{name:"onLicenceSaveTap",type:"catch:tap"},{name:"onLicenceDeleteTap",type:"catch:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/car/pages/licencephoto/licencephoto.js'});require("modules/car/pages/licencephoto/licencephoto.js");